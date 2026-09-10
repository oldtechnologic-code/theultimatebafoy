# AHMED-RED-CARS — Site public Premium

Site web public, **Premium** et **Production-Ready**, pour l'agence de location de voitures
**AHMED-RED-CARS**. Il sert de **portail client** connecté à la base Supabase existante de
l'application de gestion — **sans rien modifier** à celle-ci.

> 100% custom UI/UX (pas de template). Next.js 15 (App Router), React 19, Tailwind CSS v4,
> `pg` (node-postgres) vers PostgreSQL/Supabase. Mobile-first, SEO local Maroc, animations douces.
>
> 🎨 **Thème** : design system « **Red Neon + Black** » (luxe sport) — fonds noirs profonds,
> accents rouge néon, logo ARC, badges et boutons lumineux. Toutes les couleurs sont centralisées
> dans `src/app/globals.css` (tokens Tailwind `@theme`).

---

## Ce que fait le site

| Page | Contenu |
|---|---|
| `/` | Hero premium, moteur de réservation rapide, véhicules populaires, avantages, services, process, témoignages, FAQ, contact, CTA final |
| `/vehicules` | Flotte + filtres réels (catégorie, transmission, carburant, places, prix, tri) |
| `/vehicules/[slug]` | Détail véhicule : galerie, specs, tarifs dégressifs, conditions, CTA réserver, JSON-LD |
| `/reservation/[slug]` | Formulaire multi-étapes (dates/heures, lieux, options, infos client) + tarif live + dispo |
| `/reservation/confirme/[ref]` | Confirmation + récapitulatif |
| `/a-propos`, `/services`, `/faq`, `/contact` | Pages de contenu |
| `/conditions`, `/confidentialite` | CGV & confidentialité |
| `/sitemap.xml`, `/robots.txt` | SEO |

---

## Architecture (source de données unique)

```
Client (navigateur)
   │
   ▼
Next.js (site public + API routes publiques)      ← server components + client pour formulaires
   │  pg (serveur uniquement, jamais côté client)
   ▼
Supabase PostgreSQL  (MÊME base que l'application de gestion)
   ▲
   │
Application de gestion existante  (INCHANGÉE — reste la source principale)
```

- **Lectures publiques** (flotte, détail, hero) : Server Components / SSR qui lisent la base
  via `pg`. SEO optimisé.
- **Écriture (réservation)** : route publique `/api/public/reservations` avec validation Zod,
  vérification de disponibilité réelle, calcul tarifaire (logique existante), création client +
  réservation (statut `pending`).
- La réservation apparaît dans l'application de gestion (même base). L'admin la gère depuis
  l'app existante = **synchronisation** automatique (statuts partagés : `pending → confirmed →
  active → completed | cancelled`).

---

## Connexion à la base (Vercel / production)

Le site utilise les **mêmes identifiants Supabase** que l'application de gestion. Vous devez
renseigner ces variables d'environnement sur Vercel (Project settings → Environment Variables) :

| Variable | Usage |
|---|---|
| `DATABASE_URL` | Pooler Supabase (port 6543) — requêtes |
| `DIRECT_URL` | Connexion directe (port 5432) — migrations |
| `NEXT_PUBLIC_SITE_URL` | URL de production |
| `NEXT_PUBLIC_WHATSAPP` / `NEXT_PUBLIC_CONTACT_EMAIL` / `NEXT_PUBLIC_CONTACT_PHONE` | Coordonnées publiques |

### Notifications (optionnel — à brancher avec vos clés)

Le site écrit **dans l'application** (table `Notification`) et prépare les canaux externes.
Aucune clé n'est requise pour que le site fonctionne. Pour activer l'envoi réel :

| Variable | Canal | Service |
|---|---|---|
| `RESEND_API_KEY` | Email | Resend |
| `RESEND_FROM` | Email | Expéditeur (ex: `AHMED-RED-CARS <no-reply@…>`) |
| `AGENCY_NOTIFY_EMAIL` | Email | Adresse de réception des notifications |
| `WHATSAPP_TOKEN` | WhatsApp | WhatsApp Cloud API |
| `WHATSAPP_PHONE_NUMBER_ID` | WhatsApp | Numéro WhatsApp business |
| `WHATSAPP_TO` | WhatsApp | Numéro de réception |

San filière SMS/Push prête (adaptateurs `sms` / `push` à relier à Twilio/FCM).

Aucun secret n'est dans le repo. Le fichier `.env` local est gitignoré.

### Ajouter la table `Notification` (additive, optionnelle mais recommandée)

Pour les notifications « dans l'application », le site écrit dans une table `Notification`.
Cette table **n'existe pas** dans votre base actuelle. Elle est **additive** (aucune table
existante modifiée). Pour la créer, exécutez dans le SQL Editor Supabase :

```sql
CREATE TABLE IF NOT EXISTS "Notification" (
  id            TEXT PRIMARY KEY,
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
```

> Sans cette table, le site fonctionne quand même : les réservations se créent dans `Reservation`
> (table existante) et la traçabilité est assurée par `AuditLog` (table existante). L'écriture de
> notification est alors ignorée silencieusement.

### Ajouter un champ `description` aux véhicules (additif, optionnel)

Pour que les descriptions soient **gérées via l'API / votre application** (au lieu de générées
automatiquement), ajoutez une colonne `description` sur la table `Vehicle` :

```sql
ALTER TABLE "Vehicle" ADD COLUMN IF NOT EXISTS description TEXT;
```

Le site lit alors cette colonne en priorité (`repo.ts` détecte automatiquement sa présence) ; à
défaut il génère une description à partir des données réelles du véhicule.

---

## Couche de données & « repli »

`src/lib/repo.ts` interroge la base réelle. Si la base est **injoignable** (préview hors-ligne,
sandbox), il bascule sur des **données de repli** issues des **enregistrements réels exportés** de
votre base (`db/export/*.json`) — ce ne sont pas des données inventées. En production avec la base
joignable, le site lit la **vraie** base.

### ⚠️ Données réelles — points à corriger dans votre application
Pour un rendu public optimal, nous recommandons (côté **application de gestion**, non touchée ici) :
1. **Images** : actuellement stockées en **base64** dans `imageUrl` (très lourdes). Migrez vers un
   stockage objet (Supabase Storage / CDN) et stockez les **URLs**.
2. **Catégories** : tous les véhicules sont actuellement dans une seule catégorie. Affectez des
   catégories réalistes (Économique / Citadine / Berline / SUV / Premium / Utilitaire).
3. **Descriptions véhicules** : le champ `description` n'existe pas. Ajoutez-le (additif) ou
   utilisez les descriptions générées automatiquement.

---

## Développement

```bash
npm install
cp .env.example .env   # remplissez vos identifiants Supabase
npm run dev            # http://localhost:3000
```

## Déploiement (Vercel)

1. Poussez ce dossier dans un dépôt GitHub **séparé** (il n'est PAS dans le repo de l'app).
2. Vercel → New Project → importez ce dépôt.
3. Framework : Next.js. Ajoutez les variables d'environnement ci-dessus.
4. Deploy. Domain + HTTPS activés.

---

## Sécurité

- `pg` est utilisé **uniquement côté serveur** (server components & API routes). Jamais dans le
  bundle client.
- Validation **Zod** côté serveur sur toutes les entrées publiques.
- **Anti-double-réservation** : logique de chevauchement sur les statuts
  `pending/confirmed/active` (identique à l'app), vérifiée avant insertion.
- Aucun secret côté client. `.env` gitignoré.
- RLS Supabase : si vous l'activez, prévoyez des politiques de lecture pour les tables publiques
  et de protection sur `Reservation`/`Client` (écrites par la couche serveur).

---

## Tests effectués

- Création d'une réservation ✓
- Vérification de disponibilité ✓
- **Double réservation bloquée (HTTP 409)** ✓
- Confirmation & récapitulatif ✓
- Pages toutes en HTTP 200 (mobile/desktop responsive) ✓
- SEO : metadata dynamiques, canonical, Open Graph, sitemap.xml, robots.txt, JSON-LD ✓
