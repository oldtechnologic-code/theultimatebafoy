# Intégration Site ↔ Application de gestion — état & actions

Ce document liste précisément les **liaisons** entre le site public AHMED-RED-CARS et votre
application de gestion (même base Supabase), ce qui est **cohérent**, et ce qui reste à faire
**côté application** (je n'y touche jamais).

---

## ✅ Déjà cohérent (le site lit/écrit dans la même base)

| Lien | Comment |
|---|---|
| **Véhicules** | `Vehicle` + `VehicleCategory` via `pg` (Server Components) |
| **Catégories & prix dégressifs** | `VehicleCategory.basePriceDay / price3to6Days / price7plusDays` |
| **TVA 20%** | Calculée côté site (`tvaRate=0.2`) comme dans l'app |
| **Clients** | Créés/associés via `Client` (par CIN/téléphone) |
| **Réservations** | `Reservation` créée avec statut `pending`, référence, prix, TVA, caution |
| **Anti-double-réservation** | Même logique de chevauchement (`pending/confirmed/active`) que l'app |
| **Disponibilité** | Basée sur les réservations **+** le statut réel du véhicule (`maintenance`/`out_of_service`) |
| **Traçabilité** | Écrit dans `AuditLog` → visible dans le module Audit de l'app |
| **Coordonnées** | Navbar/Footer/Contact/WhatsApp lisent `AgencySettings` |
| **Descriptions** | Colonne `description` si présente, sinon générées |
| **Options tarifées** | Catalogue `VehicleOption` (prix HT/j). Calcul `optionsHT` + `totalHT` ; la colonne `Reservation.subtotalHT` stocke `totalHT` (location + options) et les détails sont encodés dans `options` (JSON) |

---

## ⚠️ Points traités côté SITE (déjà corrigés dans le code)

1. **Lieux de prise en charge / restitution** : votre table `Reservation` n'a pas de colonnes
   dédiées. Le site les encode dans le champ **`options` (JSON)** :
   ```json
   {
     "ids": ["gps", "additional_driver"],
     "options": [
       { "id": "gps", "label": "GPS / navigation", "pricePerDayHT": 40, "days": 5, "totalHT": 200 },
       { "id": "additional_driver", "label": "Conducteur additionnel", "pricePerDayHT": 50, "days": 5, "totalHT": 250 }
     ],
     "optionsHT": 450,
     "pickupLocation": "...",
     "dropoffLocation": "...",
     "licenseNumber": "...",
     "licenseCountry": "...",
     "nationality": "...",
     "source": "website"
   }
   ```
   → L'app reste **inchangée** et peut lire `options` (déjà affiché dans les vues). Les champs
   `ids` / `options` / `optionsHT` sont **additifs** (rétrocompatibles).

2. **Disponibilité** : un véhicule en `maintenance` / `out_of_service` n'est **plus réservable**.

3. **Blacklist** : un client inscrit dans la liste noire ne peut pas réserver (HTTP 403).

4. **Coordonnées centralisées** : le site lit `AgencySettings` (votre source de vérité).

---

## 🟡 À faire côté APPLICATION (je n'y touche pas — données)

### 1. Affecter les vraies catégories véhicules
Actuellement **tous** vos véhicules sont dans une seule catégorie (export). Affectez des catégories
réalistes (Économique, Citadine, Berline, SUV, Premium, Utilitaire) dans votre UI admin
→ cela aligne filtres, prix et rendu public sur la réalité.

### 2. Migrer les images vers Supabase Storage + CDN
Les images sont en **base64** dans `imageUrl` (très lourdes). Le site les **vide** si > 300 Ko
(perf). Migrez vers des **URLs** (bucket public + CDN) et mettez les URLs dans `imageUrl`.

### 3. (Optionnel) Gérer les descriptions via votre UI
Ajoutez la colonne `description` (SQL ci-dessous) et un champ d'édition dans votre admin.
Le site l'utilisera en priorité.

### 4. (Optionnel) Notification dans l'app
Le site écrit dans `Notification` (table qui n'existe pas encore, SQL ci-dessous). Pour que
l'app l'affiche, ajoutez un petit feed/badge qui lit `Notification` (statut `unread`). Sans cela,
la traçabilité reste assurée par `AuditLog`.

---

## 🧾 SQL additif (à exécuter dans Supabase SQL Editor)

Tout est **additif** : aucune table existante n'est modifiée.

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

> Si vous ajoutez les colonnes `pickupLocation`/`dropoffLocation`, le site les **écrit directement**
> (détection automatique en production) en plus du JSON `options` (rétrocompatible).

---

## 💳 Paiement en ligne — architecture (planifiée, à brancher)

Le site est **prêt architecturalement** à encaisser des acomptes, mais **aucun paiement réel n'est
branché** (aucun secret, aucun provider n'est codé). Ce qui est déjà en place et cohérent avec l'app :

- `Reservation.paymentStatus` (déjà utilisé : `unpaid` / `paid` / `refunded`) → source de vérité du paiement.
- `Reservation.depositAmount` + `totalTTC` → montants à encaisser (acompte ou total).
- Le site crée toujours la réservation en **`pending` / `unpaid`** puis notifie l'agence (email/WhatsApp via `notifyNewReservation`).

**Architecture cible (à implémenter plus tard, côté site) :**

1. Après création de la réservation, générer un **lien de paiement** (`/paiement/[reference]`) géré par
   un provider agréé au Maroc (ex. CMI / Paymee / Stripe selon votre convention).
2. Le provider notifie un **webhook** (`/api/webhooks/paiement`) qui **valide la signature** et met à jour
   `Reservation.paymentStatus` (et `Invoice` si vous émettez des factures).
3. Ne **confirmer** la réservation (statut `confirmed`) qu'après paiement **ou** après validation manuelle
   de l'agence (curseur configurable).
4. Garder l'**anti-double-réservation** actuel (le verrou reste tant que la réservation est `pending`).

> Aucun provider n'est branché aujourd'hui (pas de clé, pas de faux paiement). L'application reste
> l'unique lieu de validation du paiement tant que cette architecture n'est pas activée.

---

## 🔐 Sécurité & secrets

- Aucun secret dans le repo. `.env` gitignoré.
- Le site utilise `pg` **uniquement côté serveur**.
- Validation Zod + rate-limiting sur les API publiques.
