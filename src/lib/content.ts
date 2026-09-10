import type { LucideIcon } from "lucide-react";
import {
  ShieldCheck,
  BadgeCheck,
  Clock3,
  Euro,
  MapPin,
  Wrench,
  CarFront,
  PhoneCall,
  Route,
  FileText,
  Wallet,
} from "lucide-react";

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Youssef El Amrani",
    role: "Professionnel · Casablanca",
    quote:
      "Service impeccable, véhicule récent et propre, et une prise en charge rapide. La réservation en ligne a été très simple. Je recommande vivement.",
    rating: 5,
  },
  {
    name: "Sophie Dubois",
    role: "Touriste · France",
    quote:
      "Location sans souci au Maroc. Le personnel est accueillant, les tarifs transparents et le contrat clair. La Dacia Logan était parfaite pour nos trajets.",
    rating: 5,
  },
  {
    name: "Karim Berrada",
    role: "Entrepreneur · Rabat",
    quote:
      "Je loue régulièrement des SUV pour mes déplacements professionnels. Le suivi et la disponibilité sont excellents, un vrai service premium.",
    rating: 5,
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const faqItems: FaqItem[] = [
  {
    q: "Quels documents sont nécessaires pour louer un véhicule ?",
    a: "Pour les Marocains : CIN + permis de conduire en cours de validité. Pour les étrangers : passeport + permis international (ou permis français/étranger valide). Un dépôt de garantie (caution) est demandé selon la catégorie du véhicule.",
  },
  {
    q: "Quel âge minimum pour louer un véhicule ?",
    a: "L'âge minimum est de 21 ans, avec un permis de conduire détenu depuis au moins 1 an. Pour les catégories Premium et SUV, une expérience de conduite de 2 ans peut être demandée.",
  },
  {
    q: "Quels sont les frais et la TVA ?",
    a: "Nos tarifs sont affichés HT avec TVA marocaine de 20%. Les options (siège bébé, GPS, conducteur additionnel) sont facturées à part. Aucun frais caché.",
  },
  {
    q: "Puis-je annuler ou modifier ma réservation ?",
    a: "Oui. L'annulation est gratuite jusqu'à 24h avant le début de la location. Au-delà, des frais peuvent s'appliquer. Contactez-nous pour toute modification.",
  },
  {
    q: "Le kilométrage est-il limité ?",
    a: "Le kilométrage est généralement illimité sur nos formules. Pour certaines catégories, un forfait km/jour peut être défini selon le contrat. Consultez les conditions de votre véhicule.",
  },
  {
    q: "Proposez-vous la livraison du véhicule ?",
    a: "Oui, nous proposons la livraison à l'aéroport, à votre hôtel ou à votre domicile à Casablanca, Rabat et les grandes villes, selon disponibilité.",
  },
];

export interface ServiceItem {
  title: string;
  desc: string;
  icon: LucideIcon;
}

export const services: ServiceItem[] = [
  { title: "Location à la journée", desc: "Louez pour la durée dont vous avez besoin, avec tarifs dégressifs dès 3 jours.", icon: Clock3 },
  { title: "Longue durée", desc: "Formules avantageuses pour les locations de 7 jours et plus, idéales pour les professionnels.", icon: Route },
  { title: "Livraison aéroport & hôtel", desc: "Votre véhicule vous attend à l'aéroport ou à votre hôtel. Prise en charge sans stress.", icon: MapPin },
  { title: "Véhicules récents et entretenus", desc: "Une flotte moderne, contrôlée et entretenue pour votre sécurité et votre confort.", icon: Wrench },
  { title: "Options & accessoires", desc: "Siège bébé, GPS, conducteur additionnel, coffre de toit et autres options disponibles.", icon: CarFront },
  { title: "Assistance & support", desc: "Un support réactif et une assistance routière pour vous accompagner tout au long de la location.", icon: PhoneCall },
];

export interface AdvantageItem {
  title: string;
  desc: string;
  icon: LucideIcon;
}

export const advantages: AdvantageItem[] = [
  { title: "Tarifs transparents", desc: "Aucun frais caché. TVA 20% incluse, options claires, caution détaillée.", icon: Euro },
  { title: "Flotte premium entretenue", desc: "Véhicules récents, contrôlés et méticuleusement entretenus avant chaque location.", icon: ShieldCheck },
  { title: "Réservation en ligne simple", desc: "Réservez en quelques minutes, disponibilité vérifiée en temps réel.", icon: BadgeCheck },
  { title: "Caution & documents clairs", desc: "Contrats conformes, état des lieux électronique et gestion sans mauvaise surprise.", icon: FileText },
  { title: "Support client réactif", desc: "Une équipe joignable pour toute question, avant, pendant et après la location.", icon: Wallet },
  { title: "Prise en charge flexible", desc: "Récupération et restitution dans nos agences ou livraison sur demande.", icon: MapPin },
];

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export const bookingProcess: ProcessStep[] = [
  { step: "01", title: "Choisissez votre véhicule", desc: "Parcourez notre flotte et filtrez par catégorie, carburant, transmission ou prix." },
  { step: "02", title: "Sélectionnez vos dates", desc: "Indiquez vos dates et heures de départ et de retour, ainsi que vos lieux de prise en charge." },
  { step: "03", title: "Renseignez vos informations", desc: "Complétez vos coordonnées et vos documents (CIN, permis, contact)." },
  { step: "04", title: "Confirmez et récupérez", desc: "Votre demande est enregistrée et confirmée. Récupérez clés en main." },
];

export const pickupLocations = [
  "Aéroport Mohammed V — Casablanca",
  "Aéroport de Rabat-Salé",
  "Centre-ville de Casablanca",
  "Centre-ville de Rabat",
  "Gare Casa-Voyageurs",
  "Gare de Rabat",
];

// =========== Options tarifées (catalogue) ===========
export interface VehicleOption {
  id: string;
  label: string;
  pricePerDayHT: number; // MAD HT / jour
  description?: string;
}

export const vehicleOptions: VehicleOption[] = [
  { id: "gps", label: "GPS / navigation", pricePerDayHT: 40, description: "Système de navigation intégré" },
  { id: "baby_seat", label: "Siège bébé", pricePerDayHT: 30, description: "Siège bébé sécurisé homologué" },
  { id: "additional_driver", label: "Conducteur additionnel", pricePerDayHT: 50, description: "Un second conducteur autorisé" },
  { id: "unlimited_km", label: "Kilométrage illimité", pricePerDayHT: 60, description: "Aucune limite de kilométrage" },
  { id: "full_insurance", label: "Assurance tous risques", pricePerDayHT: 120, description: "Franchise réduite, couverture étendue" },
  { id: "airport_pickup", label: "Prise en charge aéroport", pricePerDayHT: 25, description: "Récupération du véhicule à l'aéroport" },
  { id: "roof_box", label: "Coffre de toit", pricePerDayHT: 45, description: "Espace de chargement additionnel" },
];
