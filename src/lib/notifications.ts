import { q } from "./db";

/**
 * Architecture de notifications — prête pour brancher Email / WhatsApp / Push / SMS.
 * - Écrit dans la table `Notification` (in-app) : best-effort.
 * - Envoie vers des canaux externes via adaptateurs, activés par variables d'environnement.
 * Aucun secret côté client. Toutes les clés restent côté serveur.
 */

type Channel = "inapp" | "email" | "whatsapp" | "sms" | "push";

interface NotificationPayload {
  type: string;
  title: string;
  message: string;
  reservationId?: string;
  reference?: string;
  vehicleLabel?: string;
}

/** Écrit une notification in-app (table Notification). Best-effort. */
export async function createNotification(payload: NotificationPayload): Promise<void> {
  try {
    await q(
      `INSERT INTO "Notification" (type, title, message, "reservationId", reference, "vehicleLabel", status)
       VALUES ($1, $2, $3, $4, $5, $6, 'unread')`,
      [
        payload.type,
        payload.title,
        payload.message,
        payload.reservationId ?? null,
        payload.reference ?? null,
        payload.vehicleLabel ?? null,
      ]
    );
  } catch {
    // Table absente (base non migrée) → silencieux. AuditLog assure la traçabilité.
  }
}

/** Envoi d'un email via Resend (https://resend.com) si RESEND_API_KEY est défini. */
async function sendEmail(payload: NotificationPayload): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM || "AHMED-RED-CARS <no-reply@ahmed-red-cars.ma>";
  const to = process.env.AGENCY_NOTIFY_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  if (!key || !to) {
    console.log(`[notify:email] NON CONFIGURÉ — à brancher via RESEND_API_KEY / AGENCY_NOTIFY_EMAIL. → ${payload.title}`);
    return;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ from, to: [to], subject: payload.title, text: payload.message }),
    });
    if (!res.ok) console.error("[notify:email] échec", res.status, await res.text());
  } catch (e) {
    console.error("[notify:email] erreur", e);
  }
}

/** Envoi d'un message WhatsApp via WhatsApp Cloud API si WHATSAPP_TOKEN est défini. */
async function sendWhatsApp(payload: NotificationPayload): Promise<void> {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const to = process.env.WHATSAPP_TO;
  if (!token || !phoneId || !to) {
    console.log(`[notify:whatsapp] NON CONFIGURÉ — via WHATSAPP_TOKEN / WHATSAPP_PHONE_NUMBER_ID / WHATSAPP_TO. → ${payload.title}`);
    return;
  }
  try {
    const res = await fetch(`https://graph.facebook.com/v20.0/${phoneId}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ messaging_product: "whatsapp", to, type: "text", text: { body: payload.message } }),
    });
    if (!res.ok) console.error("[notify:whatsapp] échec", res.status, await res.text());
  } catch (e) {
    console.error("[notify:whatsapp] erreur", e);
  }
}

/** Point d'entrée unifié pour un canal externe. */
export async function notifyExternal(channel: Channel, payload: NotificationPayload): Promise<void> {
  if (channel === "email") await sendEmail(payload);
  else if (channel === "whatsapp") await sendWhatsApp(payload);
  else console.log(`[notify:${channel}] adaptateur à brancher (SMS/Push). → ${payload.title}`);
}

/** Notifie l'agence d'une nouvelle réservation (in-app + email/WhatsApp si configurés). */
export async function notifyNewReservation(payload: NotificationPayload): Promise<void> {
  await createNotification(payload);
  await notifyExternal("email", payload);
  await notifyExternal("whatsapp", payload);
}
