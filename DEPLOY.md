# 🚀 Déploiement du site public AHMED-RED-CARS sur Vercel

Ce guide explique, pas-à-pas, comment mettre en ligne le **site public** et le connecter à
**votre base Supabase existante** (la même que votre application de gestion).

> **Architecture** : Vercel héberge le Next.js (pages + routes API). Le site se connecte
> **directement au Postgres Supabase** via `pg`. L'application de gestion et le site sont deux
> projets Next.js distincts mais partagent la **même base** → source de vérité unique.
> Aucune base dupliquée, aucun booking système recréé.

---

## 0. Prérequis

- Un compte **Vercel** (celui qui héberge déjà votre app) ✅
- Un projet **Supabase** avec la base de données (celui de votre app) ✅
- Accès au **SQL Editor** de votre projet Supabase (Dashboard → SQL Editor)
- Les **credentials Supabase** : `Settings → Database` → *Connection string*
  - Par défaut vous avez deux chaînes : une **Transaction pooler (port 6543)** et une **Session pooler / Direct (port 5432)**.
  - **Pour le site, utilisez la chaîne `pooler` (port 6543)** — c'est celle qu'il faut pour un hébergeur "serverless" comme Vercel.

---

## 1. Supabase — exécuter le SQL additif (une seule fois)

> Tout est **additif** : aucune table existante n'est modifiée. Votre app reste intacte.

Ouvrez **Supabase → SQL Editor**, collez et exécutez :

```sql
-- 1) Lieux de prise en charge / restitution (colonnes dédiées, optionnelles)
ALTER TABLE "Reservation" ADD COLUMN IF NOT EXISTS "pickupLocation" TEXT;
ALTER TABLE "Reservation" ADD COLUMN IF NOT EXISTS "dropoffLocation" TEXT;

-- 2) Description véhicule (lue en priorité par le site)
ALTER TABLE "Vehicle" ADD COLUMN IF NOT EXISTS description TEXT;

-- 3) Notifications (le site y écrit ; à lire dans un feed admin)
CREATE TABLE IF NOT EXISTS "Notification" (
  id            TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  type          TEXT NOT NULL DEFAULT 'reservation_new',
  title         TEXT NOT NULL,
  message       TEXT NOT NULL,
  "reservationId" TEXT,
  reference     TEXT,
  "vehicleLabel" TEXT,
  status        TEXT NOT NULL DEFAULT 'unread',
  meta          TEXT,
  "createdAt"   TIMESTAMP NOT NULL DEFAULT now(),
  "readAt"      TIMESTAMP
);

-- 4) (Recommandé) Index pour la vérification de disponibilité
CREATE INDEX IF NOT EXISTS "idx_reservation_vehicle_dates"
  ON "Reservation" ("vehicleId", "startDate", "endDate");
```

> ⚠️ Le site fonctionne **même sans ce SQL** (les lieux sont encodés dans le JSON `options`,
> l'anti-double-réservation utilise l'index existant). Ce SQL **améliore** la cohérence et la
> latence, mais n'est pas bloquant.

---

## 2. Importer le site dans Vercel

### Option A — Via Git (recommandé, mises à jour automatiques)

Le site vit sur la branche **`site-public`** du dépôt :
`https://github.com/oldtechnologic-code/astounding-marigold-5bbed4`

1. **Vercel → Add New → Project**
2. **Import** le dépôt `astounding-marigold-5bbed4`
3. Si le dépôt affiche plusieurs branches, sélectionnez la branche **`site-public`**
   (la branche par défaut `main` est votre **app de gestion** — ne la sélectionnez pas).
4. **Root Directory** : laissez `/` (le site est à la racine de cette branche).
5. **Framework Preset** : **Next.js**
6. **Node.js Version** : choisissez `20.x` (Next.js 15 la recommande).
7. **Build Command** : `next build` (déjà défini) — **ne pas** utiliser `next start`.
8. **Environment Variables** : voir l'étape suivante.
9. **Deploy**.

### Option B — Via Vercel CLI (depuis le ZIP / dossier local)

```bash
# Dans un terminal, à la racine du dossier du site (après avoir extrait le ZIP ou cloné)
npm install
npx vercel login
npx vercel            # configure et crée le projet
npx vercel --prod     # déploie en production
```

> Sur Vercel, le déploiement est **automatique** : il exécute `next build` puis génère les
> fonctions serverless. Votre `.next` local n'est **pas** utilisé (il est gitignoré).

---

## 3. Variables d'environnement (Vercel → Settings → Environment Variables)

Créez les variables suivantes dans le projet Vercel **du site** (pas dans celui de l'app).

### Connexion à la base (obligatoire)

| Nom | Valeur | Note |
|---|---|---|
| `DATABASE_URL` | `postgresql://postgres.[PROJECT_REF]:[DB_PASSWORD]@aws-0-eu-west-2.pooler.supabase.com:6543/postgres` | **Choisir la chaîne `pooler` (port 6543)**. Marquer **Sensitive**. |
| `DIRECT_URL` | idem mais port `5432` | Optionnel (repli). Utilisé si `DATABASE_URL` absent. |
| `DATABASE_SSL` | *(ne rien mettre / vide)* | Si votre hébergeur bloque TLS, mettre `"false"` (déconseillé en prod). |

> Formez ces chaînes depuis **Supabase → Settings → Database → Connection string**.
> Remplacez `[PROJECT_REF]` (pour vous : `caseffbkykymigbtepjc`) et `[DB_PASSWORD]` par votre mot de passe.
> Ne gardez **jamais** le mot de passe dans votre repo GitHub.

### Variables publiques (recommandé)

| Nom | Valeur |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://votre-domaine.ma` |
| `NEXT_PUBLIC_SITE_NAME` | `AHMED-RED-CARS` |
| `NEXT_PUBLIC_WHATSAPP` | `+2126XXXXXXXX` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `contact@votre-domaine.ma` |
| `NEXT_PUBLIC_CONTACT_PHONE` | `+2125XXXXXXXX` |
| `NEXT_PUBLIC_ADDRESS` | `12 Bd Mohammed V, Casablanca` |
| `NEXT_PUBLIC_LOCATION` | `Casablanca, Maroc` |

> En production, les coordonnées affichées (navbar, footer, contact, WhatsApp) sont
> prioritaires depuis la table **`AgencySettings`** de votre base. Les `NEXT_PUBLIC_*`
> servent de repli. Si la table est bien remplie, le site affichera les bonnes coordonnées.

---

## 4. Région (optionnel mais recommandé)

Votre base Supabase est en **`eu-west-2` (Londres)**. Vercel déploie par défaut en `us-east-1`,
ce qui ajoute ~50–100 ms de latence.

Pour réduire la latence : **Vercel → votre projet site → Settings → Functions → Region**,
choisissez une région européenne proche (ex. **`lhr1`** Londres ou **`fra1`** Francfort).

---

## 5. Vérifications après déploiement

Le plus important : **confirmer que le site lit bien la vraie base, pas le seed de repli.**

1. **Testez la disponibilité** (remplacez par un vrai `vehicleId` de votre base) :
   ```bash
   curl "https://votre-domaine.ma/api/public/availability?vehicleId=REAL_UUID&startDate=2026-09-20T09:00:00.000Z&endDate=2026-09-25T09:00:00.000Z"
   ```
   - Si l'`available` et les `vehicleId` sont des **vrais UUID** (pas `seed-vehicle-*`)
     → la base est connectée. ✅
   - Si vous voyez `seed-vehicle-*` → la base n'est **pas** joignable depuis Vercel
     (voir Dépannage).

2. **Parcourez les pages** : `/`, `/vehicules`, `/a-propos`, `/services`, `/faq`, `/contact`,
   `/conditions`, `/confidentialite`, `/sitemap.xml`.

3. **Faites une réservation de test** : `/vehicules/[slug]` → réservez → vérifiez la page de
   confirmation et que la réservation apparaît dans votre app (module réservations).

4. **Testez l'anti-double-réservation** : réservez deux fois la même période → la 2ᵉ doit renvoyer
   `409`.

---

## 6. Brancher les notifications (optionnel)

Actuellement le site journalise « NON CONFIGURÉ » pour l'email/WhatsApp. Pour les activer,
ajoutez ces variables Vercel **dans le projet site** :

| Nom | Rôle |
|---|---|
| `RESEND_API_KEY` | Clé API **Resend** (email) |
| `RESEND_FROM` | Expéditeur, ex. `AHMED-RED-CARS <no-reply@votre-domaine.ma>` (optionnel) |
| `AGENCY_NOTIFY_EMAIL` | Email de l'agence recevant les notifications |
| `WHATSAPP_TOKEN` | Token de l'API WhatsApp Business |
| `WHATSAPP_PHONE_NUMBER_ID` | ID du numéro de téléphone WhatsApp |
| `WHATSAPP_TO` | Numéro recevant les notifications WhatsApp |

> Sans ces clés, la réservation **fonctionne** (c'est enregistré en base + `AuditLog`), seul le
> canal de notification externe est inactif. La notification **in-app** (table `Notification`)
> est toujours tentée.

### Emails transactionnels (confirmation client + rappel)

En plus de la notification **agence**, le site envoie deux emails au **client** :

1. **Confirmation de réservation** — déclenchée immédiatement après la création d'une
   réservation (`POST /api/public/reservations`). HTML aux couleurs de la marque : référence,
   véhicule, dates, lieux, détail prix (HT / TVA / TTC / caution).
2. **Rappel avant location** — via la route `GET /api/cron/reminders`, qui envoie un rappel
   aux réservations dont le début est dans les 48 h.

Tous deux sont **best-effort** : un échec d'envoi ne bloque jamais la réservation.

| Variable | Rôle |
|---|---|
| `RESEND_API_KEY` | Clé API **Resend** — sans elle, les emails sont **journalisés** mais non envoyés |
| `RESEND_FROM` | Expéditeur, ex. `AHMED-RED-CARS <no-reply@votre-domaine.ma>` (optionnel) |
| `CRON_SECRET` | Secret protégeant `/api/cron/reminders` (transmis via `?secret=`) |

Le `vercel.json` fourni planifie le cron toutes les jours à 08h00. En Vercel, `$CRON_SECRET`
est injecté dans la variable `CRON_SECRET` de l'environnement (aucune valeur en dur).

---

## 7. Paiement en ligne (optionnel — architecture prête, non branchée)

Le site ne branche **aucun provider** de paiement. L'architecture cible est documentée dans
`INTEGRATION.md` : génération d'un lien de paiement → webhook signé → mise à jour de
`Reservation.paymentStatus` → confirmation. **Aucune clé, aucun faux paiement** ; tant que ce
n'est pas activé, **votre app reste le lieu unique de validation** du paiement.

---

## 8. Mise à jour du site (après un changement)

- **Si vous avez importé via Git (Option A)** : poussez sur la branche `site-public`, et Vercel
  redéploie automatiquement.
- **Via CLI (Option B)** : `npx vercel --prod`.
- Les pages **accueil & flotte** se rafraîchissent **toutes les 60 secondes** (ISR) : un nouveau
  véhicule ou un changement de prix dans votre app apparaît **sans redéploiement**.

---

## 9. 🔐 Sécurité & secrets

- **Aucun secret dans GitHub.** Le `.env` est gitignoré (le fichier `.env` de votre projet de
  gestion reste dans son repo — il n'est pas touché).
- Les secrets vivent dans **Vercel Environment Variables** (marquez `DATABASE_URL` comme
  *Sensitive* pour qu'elle soit masquée dans les logs).
- Le client `pg` n'est utilisé que **côté serveur** (jamais dans le navigateur).
- Validation **Zod** + **rate-limiting** sur toutes les API publiques.

---

## 10. Dépannage

| Symptôme | Cause probable | Solution |
|---|---|---|
| Le site affiche `seed-vehicle-*` | La base n'est pas joignable depuis Vercel | Vérifiez `DATABASE_URL` (utilisez le **pooler 6543**, pas le 5432 direct qui est souvent IPv6-only). Vérifiez que les **Environment Variables** sont bien définies **avant** le build. |
| `Connection terminated unexpectedly` | Mot de passe/port/SSL incorrect | Reprenez la chaîne exacte depuis **Supabase → Settings → Database → Connection string → pooler**. Testez avec `psql "..."` depuis votre machine. |
| Erreurs de connexions multiples / pool saturé | Vercel ouvre une connexion par invocation | Utilisez le **pooler 6543** (PgBouncer). Le code est déjà limité à `max: 5`. |
| Le lien « Télécharger le site » (footer) renvoie 404 | Le `public/ahmed-red-cars-website.zip` est **gitignoré** (pas déployé) | C'est un lien de dév. Soit **virez ce lien du footer** pour la prod, soit ajoutez le ZIP dans `public/` **en le commitant** (le retirer du `.gitignore`). |
| Les images ne s'affichent pas | Images en base64 > 300 Ko | Le site les vide par sécurité (perf). Migrez vers **Supabase Storage + CDN** et mettez des URLs dans `imageUrl`. |
| Build qui échoue côté Vercel | `pg` bundlé ou variable manquante | `next.config.mjs` contient déjà `serverExternalPackages: ["pg"]`. Ajoutez bien `DATABASE_URL` dans les env **de build** de Vercel. |

---

## 11. Récapitulatif des livrables

- **Code** : branches `site-public` du dépôt (`https://github.com/oldtechnologic-code/astounding-marigold-5bbed4/tree/site-public`).
- **ZIP source** : `ahmed-red-cars-website.zip` (vie de dév, pour consultation).
- **Guide d'intégration** : `INTEGRATION.md` (lettre de liaison avec votre app).
- **Ce guide** : `DEPLOY.md`.

> ✅ Votre **app de gestion existante** et votre **repo `main`** ne sont **jamais modifiés**.
