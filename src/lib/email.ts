// ============================================================
// Emails transactionnels — confirmation & rappel de réservation
// Fournisseur : Resend (https://resend.com) — clé côté serveur.
// Best-effort : un échec d'envoi ne bloque jamais la réservation.
// ============================================================

import { formatMAD, formatDate, formatDateShort } from "@/lib/format";
import type { PublicReservation } from "@/lib/types";

const SITE_NAME = "AHMED-RED-CARS";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ahmed-red-cars.ma";
const FROM =
  process.env.RESEND_FROM ||
  `AHMED-RED-CARS <no-reply@ahmed-red-cars.ma>`;

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

/** Envoi d'un email via Resend. Best-effort. Retourne true si envoyé. */
export async function sendTransactionalEmail(opts: EmailOptions): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log(`[email] NON CONFIGURÉ (RESEND_API_KEY manquant) → ${opts.subject} (à: ${opts.to})`);
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        from: FROM,
        to: [opts.to],
        subject: opts.subject,
        html: opts.html,
        text: opts.text,
        ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
      }),
    });
    if (!res.ok) {
      console.error(`[email] échec ${res.status}`, await res.text());
      return false;
    }
    return true;
  } catch (e) {
    console.error(`[email] erreur`, e);
    return false;
  }
}

/** Construit une ligne de texte propre depuis un objet réservation. */
function reservationText(res: PublicReservation): string {
  const v = res.vehicle;
  const client = res.client;
  const vehicleLabel = v ? `${v.brand} ${v.model}` : "Véhicule";
  const name = client ? `${client.firstName} ${client.lastName}` : "";
  return [
    `Référence : ${res.reference}`,
    `Véhicule : ${vehicleLabel}`,
    `Période : du ${formatDate(res.startDate)} au ${formatDate(res.endDate)} (${res.days} jour${res.days > 1 ? "s" : ""})`,
    res.pickupLocation ? `Prise en charge : ${res.pickupLocation}` : "",
    res.dropoffLocation ? `Restitution : ${res.dropoffLocation}` : "",
    "",
    `Sous-total HT : ${formatMAD(res.subtotalHT)}`,
    `Options HT : ${formatMAD(res.subtotalHT ? res.subtotalHT - (res.dailyPriceHT * res.days) : 0)}`,
    `TVA : ${formatMAD(res.tvaAmount)}`,
    `Total TTC : ${formatMAD(res.totalTTC)}`,
    `Caution : ${formatMAD(res.depositAmount)}`,
    "",
    name ? `Client : ${name}` : "",
    `Téléphone : ${client?.phone ?? "—"}`,
  ]
    .filter(Boolean)
    .join("\n");
}

/** Encapsule le contenu dans le gabarit HTML noir/rouge de la marque. */
function layout(title: string, body: string): string {
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#060608;color:#f4f4f6;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#060608;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#0d0d11;border:1px solid rgba(255,42,54,0.25);border-radius:20px;overflow:hidden;">
          <!-- Entête -->
          <tr>
            <td style="padding:28px 32px;background:linear-gradient(135deg,#0a0a0d,#15151b);text-align:center;border-bottom:2px solid #ff2a36;">
              <div style="font-size:22px;font-weight:800;letter-spacing:0.3px;color:#ffffff;">${SITE_NAME}</div>
              <div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#ff2a36;margin-top:4px;">Location de voitures au Maroc</div>
            </td>
          </tr>
          <!-- Corps -->
          <tr>
            <td style="padding:36px 32px;">
              ${body}
            </td>
          </tr>
          <!-- Pied -->
          <tr>
            <td style="padding:24px 32px;text-align:center;font-size:12px;color:#9a9aa2;border-top:1px solid rgba(255,42,54,0.15);">
              <a href="${SITE_URL}" style="color:#ff4d57;text-decoration:none;">${SITE_URL}</a>
              <br /><br />
              ${SITE_NAME} · Casablanca, Rabat &amp; Maroc · <span dir="ltr">+212 661 412759</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/** Email de confirmation de réservation envoyé au CLIENT. */
export async function sendReservationConfirmation(res: PublicReservation): Promise<boolean> {
  const client = res.client;
  const to = client?.email;
  if (!to) {
    console.log(`[email] Confirmation ${res.reference} : pas d'email client, envoi ignoré.`);
    return false;
  }

  const v = res.vehicle;
  const vehicleLabel = v ? `${v.brand} ${v.model}` : "Votre véhicule";
  const name = client ? `${client.firstName} ${client.lastName}` : "Client";

  const subject = `Confirmation ${res.reference} — ${SITE_NAME}`;
  const text = [
    `Bonjour ${name},`,
    ``,
    `Votre demande de réservation ${res.reference} a bien été enregistrée. Nous vous contactons rapidement pour la confirmer.`,
    ``,
    reservationText(res),
  ].join("\n");

  const html = layout(subject, `
    <h1 style="margin:0 0 18px;font-size:22px;color:#ffffff;">Bonjour ${name}, 👋</h1>
    <p style="margin:0 0 24px;color:#c8c8cf;line-height:1.6;">
      Votre demande de réservation <strong style="color:#ff4d57;">${res.reference}</strong> a bien été enregistrée.
      Nous vous contactons très vite pour la confirmer.
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#15151b;border:1px solid rgba(255,42,54,0.2);border-radius:12px;padding:0;">
      ${row("Véhicule", `<strong style="color:#fff;">${vehicleLabel}</strong>`)}
      ${row("Période", `${formatDate(res.startDate)} → ${formatDate(res.endDate)} (${res.days} j)`)}
      ${res.pickupLocation ? row("Prise en charge", res.pickupLocation) : ""}
      ${res.dropoffLocation ? row("Restitution", res.dropoffLocation) : ""}
    </table>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;background:#0a0a0d;border:1px solid rgba(255,42,54,0.2);border-radius:12px;">
      ${row("Sous-total HT", formatMAD(res.subtotalHT))}
      ${row("TVA", formatMAD(res.tvaAmount))}
      ${stripe()}
      ${row("Total TTC", `<strong style="color:#ff4d57;font-size:16px;">${formatMAD(res.totalTTC)}</strong>`)}
      ${row("Caution", formatMAD(res.depositAmount))}
    </table>

    <p style="margin:28px 0 0;color:#c8c8cf;line-height:1.6;">
      Une question ? Répondez à cet email ou contactez-nous au
      <span dir="ltr"><strong style="color:#ff4d57;">+212 661 412759</strong></span>.
    </p>
    <p style="margin:16px 0 0;font-size:13px;color:#9a9aa2;">
      Retrouvez le détail de votre réservation sur ${SITE_URL}.
    </p>
  `);

  return sendTransactionalEmail({ to, subject, html, text });
}

function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:12px 18px;border-bottom:1px solid rgba(255,42,54,0.08);color:#9a9aa2;font-size:13px;white-space:nowrap;">${label}</td>
    <td style="padding:12px 18px;border-bottom:1px solid rgba(255,42,54,0.08);color:#e8e8ee;font-size:14px;text-align:right;">${value}</td>
  </tr>`;
}
function stripe(): string {
  return `<tr><td colspan="2" style="height:10px;padding:0;background:linear-gradient(90deg,transparent,rgba(255,42,54,0.3),transparent);"></td></tr>`;
}

/** Email de rappel avant le début de la location, envoyé au CLIENT. */
export async function sendReservationReminder(res: PublicReservation): Promise<boolean> {
  const client = res.client;
  const to = client?.email;
  if (!to) return false;
  const v = res.vehicle;
  const vehicleLabel = v ? `${v.brand} ${v.model}` : "votre véhicule";
  const name = client ? `${client.firstName} ${client.lastName}` : "Client";

  const subject = `Rappel — Votre location ${vehicleLabel} le ${formatDateShort(res.startDate)}`;
  const text = [
    `Bonjour ${name},`,
    ``,
    `Votre location ${vehicleLabel} commence le ${formatDate(res.startDate)}.`,
    ``,
    reservationText(res),
  ].join("\n");

  const html = layout(subject, `
    <h1 style="margin:0 0 18px;font-size:22px;color:#ffffff;">Bonjour ${name},</h1>
    <p style="margin:0 0 24px;color:#c8c8cf;line-height:1.6;">
      Petite piqûre de rappel : votre location <strong style="color:#ff4d57;">${vehicleLabel}</strong>
      commence le <strong style="color:#fff;">${formatDate(res.startDate)}</strong>.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#15151b;border:1px solid rgba(255,42,54,0.2);border-radius:12px;">
      ${row("Référence", res.reference)}
      ${row("Véhicule", vehicleLabel)}
      ${row("Début", formatDate(res.startDate))}
      ${row("Fin", formatDate(res.endDate))}
      ${res.pickupLocation ? row("Prise en charge", res.pickupLocation) : ""}
    </table>
    <p style="margin:28px 0 0;color:#c8c8cf;line-height:1.6;">
      Prenez le temps de vérifier les documents requis (permis, pièce d'identité) avant votre venue.
      Une question ? <span dir="ltr"><strong style="color:#ff4d57;">+212 661 412759</strong></span>.
    </p>
  `);

  return sendTransactionalEmail({ to, subject, html, text });
}

/**
 * Email envoyé au CLIENT avec le lien sécurisé de signature du contrat.
 * @param res      réservation
 * @param link     URL publique de signature (générée via signatureUrl)
 */
export async function sendContractSigningLink(res: PublicReservation, link: string): Promise<boolean> {
  const client = res.client;
  const to = client?.email;
  if (!to) {
    console.log(`[email] Signature ${res.reference} : pas d'email client, envoi ignoré.`);
    return false;
  }
  const v = res.vehicle;
  const vehicleLabel = v ? `${v.brand} ${v.model}` : "votre véhicule";
  const name = client ? `${client.firstName} ${client.lastName}` : "Client";

  const subject = `Signez votre contrat de location ${res.reference}`;
  const text = [
    `Bonjour ${name},`,
    ``,
    `Votre contrat de location ${vehicleLabel} (référence ${res.reference}) est prêt.`,
    `Cliquez sur le lien ci-dessous pour le consulter et le signer électroniquement :`,
    ``,
    link,
    ``,
    `Période : du ${formatDate(res.startDate)} au ${formatDate(res.endDate)} (${res.days} jour${res.days > 1 ? "s" : ""}).`,
    `Total TTC : ${formatMAD(res.totalTTC)}.`,
  ].join("\n");

  const html = layout(subject, `
    <h1 style="margin:0 0 18px;font-size:22px;color:#ffffff;">Bonjour ${name},</h1>
    <p style="margin:0 0 20px;color:#c8c8cf;line-height:1.6;">
      Votre contrat de location <strong style="color:#ff4d57;">${vehicleLabel}</strong>
      (référence <strong>${res.reference}</strong>) est prêt à être signé.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#15151b;border:1px solid rgba(255,42,54,0.2);border-radius:12px;">
      ${row("Véhicule", `<strong style="color:#fff;">${vehicleLabel}</strong>`)}
      ${row("Période", `${formatDate(res.startDate)} → ${formatDate(res.endDate)} (${res.days} j)`)}
      ${row("Total TTC", formatMAD(res.totalTTC))}
      ${res.pickupLocation ? row("Prise en charge", res.pickupLocation) : ""}
    </table>
    <p style="margin:26px 0 0;color:#c8c8cf;line-height:1.6;">
      Vous pouvez signer directement depuis votre téléphone, sans compte ni application.
    </p>
    <p style="margin:22px 0 0;">
      <a href="${link}" style="display:inline-block;padding:14px 28px;background:linear-gradient(135deg,#ff2a36,#c8121e);color:#ffffff;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;">
        ✍️ Signer le contrat
      </a>
    </p>
    <p style="margin:20px 0 0;font-size:12px;color:#9a9aa2;">
      Ce lien est personnel et sécurisé. Si vous n'êtes pas à l'origine de cette demande, ignorez cet email.
    </p>
  `);

  return sendTransactionalEmail({ to, subject, html, text });
}

/** Vérifie si l'email transactionnel est configuré (utile pour logs / health). */
export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}
