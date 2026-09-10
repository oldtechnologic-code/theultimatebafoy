// ============================================================
// Dictionnaire de traductions FR / AR (bascule instantanée)
// Langues : fr (par défaut), ar (RTL)
// ============================================================

export type Locale = "fr" | "ar";

export interface Dictionary {
  nav: {
    home: string;
    fleet: string;
    services: string;
    about: string;
    contact: string;
    book: string;
    tagline: string;
  };
  vehicleStatus: {
    available: string;
    rented: string;
    maintenance: string;
    reserved: string;
    out: string;
  };
  common: {
    discoverFleet: string;
    bookNow: string;
    seeDetails: string;
    reserve: string;
    back: string;
    allRights: string;
    locationPremium: string;
    perDay: string;
    from: string;
    jul: string;
    mad: string;
    readMore: string;
    home: string;
    cgv: string;
    privacy: string;
    company: string;
    categories: string[];
    a11yMenu: string;
    a11yWhatsapp: string;
    a11yLangue: string;
    whatsappMsg: string;
    fleetPreviewTitle: string;
    fleetPreviewDesc: string;
    noVehicle: string;
  };
  hero: {
    badge: string;
    title1: string;
    title2: string;
    title3: string;
    title4: string;
    subtitle: string;
  };
  stats: {
    vehicles: string;
    categories: string;
    tva: string;
    support: string;
  };
  advantages: {
    eyebrow: string;
    title: string;
    desc: string;
    items: { title: string; desc: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    desc: string;
    items: { title: string; desc: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    desc: string;
    steps: { title: string; desc: string }[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    desc: string;
    items: { name: string; role: string; quote: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    desc: string;
    items: { q: string; a: string }[];
  };
  finalCta: {
    eyebrow: string;
    title: string;
    desc: string;
    cta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    desc: string;
    sectionTitle: string;
    message: string;
    coordinates: string;
    address: string;
    phone: string;
    email: string;
    hours: string;
    deliveryTitle: string;
    deliveryDesc: string;
    zones: string[];
    whatsappQr: string;
    whatsappScan: string;
    mapTitle: string;
    openInMaps: string;
    send: string;
    form: {
      name: string;
      email: string;
      phone: string;
      subject: string;
      message: string;
      send: string;
      sending: string;
      sent: string;
      sentDesc: string;
      error: string;
      namePh: string;
      emailPh: string;
      phonePh: string;
      subjectPh: string;
      messagePh: string;
    };
  };
  about: {
    eyebrow: string;
    title: string;
    desc: string;
    sectionEyebrow: string;
    sectionTitle: string;
    sectionDesc: string;
    values: { title: string; desc: string }[];
    stepsEyebrow: string;
    stepsTitle: string;
    steps: { title: string; desc: string }[];
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    desc: string;
    processEyebrow: string;
    processTitle: string;
  };
  faqPage: {
    eyebrow: string;
    title: string;
    desc: string;
  };
  conditions: {
    eyebrow: string;
    title: string;
    desc: string;
    updated: string;
    sections: { title: string; body: string }[];
  };
  privacy: {
    eyebrow: string;
    title: string;
    desc: string;
    updated: string;
    sections: { title: string; body: string }[];
  };
  fleet: {
    eyebrow: string;
    title: string;
    desc: string;
    filters: string;
    reset: string;
    category: string;
    all: string;
    transmission: string;
    allTrans: string;
    manual: string;
    automatic: string;
    fuel: string;
    allFuel: string;
    seats: string;
    allSeats: string;
    maxPrice: string;
    sort: string;
    defaultSort: string;
    priceAsc: string;
    priceDesc: string;
    newest: string;
    oldest: string;
    results: string;
    noResult: string;
    noResultDesc: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    subt: string;
    period: string;
    startDate: string;
    endDate: string;
    startTime: string;
    endTime: string;
    pickup: string;
    dropoff: string;
    options: string;
    optional: string;
    yourInfo: string;
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    cin: string;
    passport: string;
    license: string;
    licenseCountry: string;
    nationality: string;
    city: string;
    address: string;
    message: string;
    messagePh: string;
    cinPh: string;
    passportPh: string;
    licensePh: string;
    cityPh: string;
    addressPh: string;
    confirm: string;
    sending: string;
    unavailable: string;
    unavailableMsg: string;
    checkAvail: string;
    duration: string;
    vehicleHT: string;
    optionsHT: string;
    tva: string;
    totalTTC: string;
    deposit: string;
    selecting: string;
    bookBtn: string;
    errorDates: string;
    vehicle: string;
    depart: string;
    retour: string;
    startHour: string;
    endHour: string;
    returnDate: string;
    pickupLocations: string[];
    optionLabels: Record<string, string>;
    day: string;
    days: string;
    estimatedDeposit: string;
    returned: string;
  };
  vehicleDetail: {
    vehicleOf: string;
    about: string;
    equip: string;
    equipList: string[];
    terms: string;
    termsList: string[];
    bookThis: string;
    tarif: string;
    perDayHT: string;
    days3to6: string;
    days7: string;
    fuel: string;
    transmission: string;
    seats: string;
    doors: string;
    year: string;
    mileage: string;
  };
  confirmation: {
    title: string;
    lead: string;
    reference: string;
    summary: string;
    depart: string;
    retour: string;
    pickup: string;
    dropoff: string;
    duration: string;
    totalTTC: string;
    vehicle: string;
    tva: string;
    optionsHT: string;
    totalHT: string;
    question: string;
    detailsUnavailable: string;
    viewFleet: string;
    backHome: string;
  };
  signature: {
    title: string;
    lead: string;
    contractTitle: string;
    signHere: string;
    signBtn: string;
    signing: string;
    signed: string;
    signedDesc: string;
    error: string;
    invalid: string;
    reference: string;
    vehicle: string;
    period: string;
    total: string;
    deposit: string;
    termsTitle: string;
    termsText: string;
    back: string;
  };
}

export const fr: Dictionary = {
  nav: {
    home: "Accueil",
    fleet: "Nos véhicules",
    services: "Services",
    about: "À propos",
    contact: "Contact",
    book: "Réserver",
    tagline: "Location premium · Maroc",
  },
  vehicleStatus: { available: "Disponible", rented: "En location", maintenance: "En maintenance", reserved: "Réservé", out: "Hors service" },
  common: {
    discoverFleet: "Découvrir la flotte",
    bookNow: "Réserver",
    seeDetails: "Voir détails",
    reserve: "Réserver",
    back: "Retour",
    allRights: "Tous droits réservés.",
    locationPremium: "Location premium · Maroc",
    perDay: "/ jour HT",
    from: "À partir de",
    jul: "/j",
    mad: "MAD",
    readMore: "En savoir plus",
    home: "Accueil",
    cgv: "CGV",
    privacy: "Confidentialité",
    company: "Entreprise",
    categories: ["Citadines", "Berlines", "SUV", "Premium", "Utilitaires"],
    a11yMenu: "Menu",
    a11yWhatsapp: "Nous contacter sur WhatsApp",
    a11yLangue: "Langue",
    whatsappMsg: "Bonjour AHMED-RED-CARS, je souhaite des informations sur une location de voiture.",
    fleetPreviewTitle: "Notre flotte à la une",
    fleetPreviewDesc: "Une sélection de nos véhicules les plus demandés.",
    noVehicle: "Aucun véhicule disponible pour le moment.",
  },
  hero: {
    badge: "Agence de location premium · Maroc",
    title1: "Louez votre voiture avec ",
    title2: "élégance",
    title3: " et ",
    title4: "sérénité",
    subtitle:
      "Découvrez notre flotte récente et réservez en ligne votre véhicule idéal. Tarifs transparents, TVA 20% incluse et un service haut de gamme à Casablanca, Rabat et partout au Maroc.",
  },
  stats: {
    vehicles: "Véhicules récents",
    categories: "Catégories de véhicules",
    tva: "TVA incluse",
    support: "Support client",
  },
  advantages: {
    eyebrow: "Pourquoi nous choisir",
    title: "Une expérience de location haut de gamme",
    desc: "Nous mettons l'accent sur la transparence, la qualité et la simplicité pour que votre location soit une expérience sans stress.",
    items: [
      { title: "Tarifs transparents", desc: "Aucun frais caché. TVA 20% incluse, options claires, caution détaillée." },
      { title: "Flotte premium entretenue", desc: "Véhicules récents, contrôlés et méticuleusement entretenus avant chaque location." },
      { title: "Réservation en ligne simple", desc: "Réservez en quelques minutes, disponibilité vérifiée en temps réel." },
      { title: "Caution & documents clairs", desc: "Contrats conformes, état des lieux électronique et gestion sans mauvaise surprise." },
      { title: "Support client réactif", desc: "Une équipe joignable pour toute question, avant, pendant et après la location." },
      { title: "Prise en charge flexible", desc: "Récupération et restitution dans nos agences ou livraison sur demande." },
    ],
  },
  services: {
    eyebrow: "Nos services",
    title: "Tout pour votre mobilité",
    desc: "Des services pensés pour les particuliers comme pour les professionnels, partout au Maroc.",
    items: [
      { title: "Location à la journée", desc: "Louez pour la durée dont vous avez besoin, avec tarifs dégressifs dès 3 jours." },
      { title: "Longue durée", desc: "Formules avantageuses pour les locations de 7 jours et plus, idéales pour les professionnels." },
      { title: "Livraison aéroport & hôtel", desc: "Votre véhicule vous attend à l'aéroport ou à votre hôtel. Prise en charge sans stress." },
      { title: "Véhicules récents et entretenus", desc: "Une flotte moderne, contrôlée et entretenue pour votre sécurité et votre confort." },
      { title: "Options & accessoires", desc: "Siège bébé, GPS, conducteur additionnel, coffre de toit et autres options disponibles." },
      { title: "Assistance & support", desc: "Un support réactif et une assistance routière pour vous accompagner tout au long de la location." },
    ],
  },
  process: {
    eyebrow: "Comment ça marche",
    title: "Réservation en 4 étapes",
    desc: "Réservez votre véhicule en quelques minutes, directement en ligne.",
    steps: [
      { title: "Choisissez votre véhicule", desc: "Parcourez notre flotte et filtrez par catégorie, carburant, transmission ou prix." },
      { title: "Sélectionnez vos dates", desc: "Indiquez vos dates et heures de départ et de retour, ainsi que vos lieux de prise en charge." },
      { title: "Renseignez vos informations", desc: "Complétez vos coordonnées et vos documents (CIN, permis, contact)." },
      { title: "Confirmez et récupérez", desc: "Votre demande est enregistrée et confirmée. Récupérez clés en main." },
    ],
  },
  testimonials: {
    eyebrow: "Témoignages",
    title: "Ils nous ont fait confiance",
    desc: "La satisfaction de nos clients est notre meilleure publicité.",
    items: [
      { name: "Youssef El Amrani", role: "Professionnel · Casablanca", quote: "Service impeccable, véhicule récent et propre, et une prise en charge rapide. La réservation en ligne a été très simple. Je recommande vivement." },
      { name: "Sophie Dubois", role: "Touriste · France", quote: "Location sans souci au Maroc. Le personnel est accueillant, les tarifs transparents et le contrat clair. La Dacia Logan était parfaite pour nos trajets." },
      { name: "Karim Berrada", role: "Entrepreneur · Rabat", quote: "Je loue régulièrement des SUV pour mes déplacements professionnels. Le suivi et la disponibilité sont excellents, un vrai service premium." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions fréquentes",
    desc: "Les réponses aux questions les plus courantes.",
    items: [
      { q: "Quels documents sont nécessaires pour louer un véhicule ?", a: "Pour les Marocains : CIN + permis de conduire en cours de validité. Pour les étrangers : passeport + permis international (ou permis français/étranger valide). Un dépôt de garantie (caution) est demandé selon la catégorie du véhicule." },
      { q: "Quel âge minimum pour louer un véhicule ?", a: "L'âge minimum est de 21 ans, avec un permis de conduire détenu depuis au moins 1 an. Pour les catégories Premium et SUV, une expérience de conduite de 2 ans peut être demandée." },
      { q: "Quels sont les frais et la TVA ?", a: "Nos tarifs sont affichés HT avec TVA marocaine de 20%. Les options (siège bébé, GPS, conducteur additionnel) sont facturées à part. Aucun frais caché." },
      { q: "Puis-je annuler ou modifier ma réservation ?", a: "Oui. L'annulation est gratuite jusqu'à 24h avant le début de la location. Au-delà, des frais peuvent s'appliquer. Contactez-nous pour toute modification." },
      { q: "Le kilométrage est-il limité ?", a: "Le kilométrage est généralement illimité sur nos formules. Pour certaines catégories, un forfait km/jour peut être défini selon le contrat. Consultez les conditions de votre véhicule." },
      { q: "Proposez-vous la livraison du véhicule ?", a: "Oui, nous proposons la livraison à l'aéroport, à votre hôtel ou à votre domicile à Casablanca, Rabat et les grandes villes, selon disponibilité." },
    ],
  },
  finalCta: {
    eyebrow: "Prêt à prendre la route ?",
    title: "Réservez dès maintenant votre véhicule idéal",
    desc: "Choisissez parmi notre flotte récente et profitez d'un tarif transparent avec TVA 20% incluse.",
    cta: "Voir la flotte & réserver",
  },
  contact: {
    eyebrow: "Contact",
    title: "Nos coordonnées",
    desc: "Une question, une demande spéciale ou une réservation en cours ? Notre équipe vous répond rapidement.",
    sectionTitle: "Envoyez-nous un message",
    message: "Nous répondons généralement sous quelques heures pendant nos horaires d'ouverture.",
    coordinates: "Nos coordonnées",
    address: "Adresse",
    phone: "Téléphone",
    email: "Email",
    hours: "Horaires",
    deliveryTitle: "Livraison & prise en charge",
    deliveryDesc: "Nous livrons votre véhicule à l'aéroport, à votre hôtel ou à votre domicile à Casablanca, Rabat et dans les grandes villes, selon disponibilité.",
    zones: ["Aéroport Mohammed V", "Aéroport Rabat-Salé", "Centre-ville Casablanca", "Centre-ville Rabat", "Gare Casa-Voyageurs", "Gare de Rabat"],
    whatsappQr: "WhatsApp",
    whatsappScan: "Scannez le code pour discuter avec nous sur WhatsApp, ou appelez-nous directement.",
    mapTitle: "Où nous trouver",
    openInMaps: "Ouvrir dans Google Maps",
    send: "Envoyer un message",
    form: {
      name: "Nom complet *",
      email: "Email *",
      phone: "Téléphone",
      subject: "Sujet",
      message: "Message *",
      send: "Envoyer le message",
      sending: "Envoi…",
      sent: "Message envoyé !",
      sentDesc: "Merci {name}. Nous vous répondrons rapidement.",
      error: "Erreur lors de l'envoi. Réessayez.",
      namePh: "Votre nom",
      emailPh: "vous@email.com",
      phonePh: "+212 6…",
      subjectPh: "Objet de votre message",
      messagePh: "Décrivez votre demande…",
    },
  },
  about: {
    eyebrow: "À propos",
    title: "Votre partenaire de mobilité au Maroc",
    desc: "AHMED-RED-CARS vous accompagne avec une flotte récente et un service premium, à Casablanca, Rabat et partout au Maroc.",
    sectionEyebrow: "Qui sommes-nous",
    sectionTitle: "Une agence orientée excellence",
    sectionDesc: "Nous avons construit une agence de location automobile sur des valeurs simples : la transparence, la qualité et l'attention portée au client.",
    values: [
      { title: "Notre mission", desc: "Offrir une expérience de location simple, transparente et haut de gamme à chaque client, particuliers comme professionnels." },
      { title: "Notre vision", desc: "Devenir l'agence de location de référence au Maroc, alliant qualité du service et véhicules modernes." },
      { title: "Notre engagement", desc: "Transparence des tarifs, véhicules contrôlés et entretenus, et un support client réactif." },
    ],
    stepsEyebrow: "Nos engagements",
    stepsTitle: "Pourquoi nous choisir",
    steps: [
      { title: "Des clients d'abord", desc: "Une équipe à l'écoute qui met un point d'honneur à la satisfaction de chaque client." },
      { title: "Une flotte moderne", desc: "Des véhicules récents, révisés et préparés pour votre sécurité et votre confort." },
      { title: "Fiabilité & confiance", desc: "Des contrats clairs, une gestion rigoureuse et une conformité fiscale (TVA 20%)." },
    ],
  },
  servicesPage: {
    eyebrow: "Services",
    title: "Des services pensés pour vous",
    desc: "À la journée comme en longue durée, avec livraison à l'aéroport ou à votre hôtel, nous adaptons la location à vos besoins.",
    processEyebrow: "Processus",
    processTitle: "Comment réserver",
  },
  faqPage: {
    eyebrow: "FAQ",
    title: "Questions fréquentes",
    desc: "Tout ce qu'il faut savoir avant de louer votre véhicule.",
  },
  conditions: {
    eyebrow: "Conditions générales",
    title: "CGV — Location de véhicules",
    desc: "Les conditions applicables à toute location auprès d'AHMED-RED-CARS.",
    updated: "Dernière mise à jour : septembre 2026.",
    sections: [
      { title: "1. Objet", body: "Les présentes conditions générales régissent la location de véhicules par AHMED-RED-CARS. Toute réservation implique l'acceptation pleine et entière de ces conditions." },
      { title: "2. Réservation", body: "La réservation est confirmée après validation de la demande et vérification de la disponibilité du véhicule. Des frais ou un acompte peuvent être demandés selon la période et la catégorie." },
      { title: "3. Documents requis", body: "Le locataire doit présenter un permis de conduire en cours de validité détenu depuis au moins 1 an, ainsi qu'une pièce d'identité (CIN pour les Marocains, passeport pour les étrangers)." },
      { title: "4. Âge minimum", body: "L'âge minimum pour louer est de 21 ans. Pour certaines catégories (Premium, SUV), une expérience de conduite de 2 ans peut être exigée." },
      { title: "5. Caution", body: "Une caution (dépôt de garantie) est exigée à la prise du véhicule et restituée au retour, sous réserve de l'état du véhicule et du respect des conditions." },
      { title: "6. Kilométrage & carburant", body: "Le kilométrage peut être illimité ou limité selon le contrat. Le véhicule est remis avec un niveau de carburant relevé et doit être restitué dans les mêmes conditions." },
      { title: "7. Assurance", body: "Tous nos véhicules sont assurés. Les franchises et exclusions sont précisées au contrat. Le locataire reste responsable des frais non couverts." },
      { title: "8. Annulation", body: "L'annulation est gratuite jusqu'à 24h avant le début de la location. Au-delà, des frais peuvent s'appliquer selon la catégorie et la période." },
      { title: "9. Responsabilité", body: "Le locataire est responsable de tout dommage, perte ou vol du véhicule pendant la période de location. Les infractions au code de la route restent à sa charge." },
      { title: "10. Droit applicable", body: "Les présentes conditions sont soumises au droit marocain. Tout litige relève des tribunaux compétents du Royaume du Maroc." },
    ],
  },
  privacy: {
    eyebrow: "Confidentialité",
    title: "Politique de confidentialité",
    desc: "La protection de vos données personnelles est une priorité.",
    updated: "Dernière mise à jour : septembre 2026.",
    sections: [
      { title: "1. Collecte des données", body: "Nous collectons les données nécessaires à la gestion de votre réservation : identité, coordonnées, informations de permis et de pièce d'identité." },
      { title: "2. Utilisation des données", body: "Vos données sont utilisées uniquement pour traiter votre location, gérer les réservations, vous contacter et respecter nos obligations légales et fiscales." },
      { title: "3. Partage des données", body: "Vos données ne sont pas vendues. Elles peuvent être partagées avec des partenaires strictement nécessaires (assurance, régie de transport) pour le service demandé." },
      { title: "4. Sécurité", body: "Nous mettons en place des mesures techniques et organisationnelles adaptées pour protéger vos données contre tout accès non autorisé." },
      { title: "5. Durée de conservation", body: "Vos données sont conservées pendant la durée nécessaire au service et conformément aux obligations légales marocaines." },
      { title: "6. Vos droits", body: "Conformément à la réglementation applicable, vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Contactez-nous pour exercer ces droits." },
      { title: "7. Cookies", body: "Ce site peut utiliser des cookies techniques pour son bon fonctionnement. Aucune donnée sensible n'est stockée dans les cookies." },
    ],
  },
  fleet: {
    eyebrow: "La flotte",
    title: "Nos véhicules",
    desc: "Choisissez le véhicule adapté à vos besoins. Tarifs transparents avec TVA 20% incluse.",
    filters: "Filtres",
    reset: "Réinitialiser",
    category: "Catégorie",
    all: "Toutes",
    transmission: "Transmission",
    allTrans: "Toutes",
    manual: "Manuelle",
    automatic: "Automatique",
    fuel: "Carburant",
    allFuel: "Tous",
    seats: "Places (min)",
    allSeats: "Toutes",
    maxPrice: "Prix max / jour",
    sort: "Trier",
    defaultSort: "Ordre par défaut",
    priceAsc: "Prix croissant",
    priceDesc: "Prix décroissant",
    newest: "Plus récents",
    oldest: "Plus anciens",
    results: "véhicule(s)",
    noResult: "Aucun véhicule ne correspond à vos critères",
    noResultDesc: "Essayez d'ajuster vos filtres.",
  },
  booking: {
    eyebrow: "Réservation en ligne",
    title: "Réservez votre véhicule",
    subt: "Période de location",
    period: "Période de location",
    startDate: "Date de départ",
    endDate: "Date de retour",
    startTime: "Heure de départ",
    endTime: "Heure de retour",
    pickup: "Lieu de prise en charge",
    dropoff: "Lieu de restitution",
    options: "Options",
    optional: "Facultatif",
    yourInfo: "Vos informations",
    firstName: "Prénom *",
    lastName: "Nom *",
    phone: "Téléphone *",
    email: "Email",
    cin: "CIN",
    passport: "Passeport",
    license: "N° permis",
    licenseCountry: "Pays du permis",
    nationality: "Nationalité",
    city: "Ville",
    address: "Adresse",
    message: "Message (optionnel)",
    messagePh: "Précisions, demandes particulières…",
    cinPh: "N° CIN (Maroc)",
    passportPh: "N° passeport (étranger)",
    licensePh: "N° de permis",
    cityPh: "Casablanca",
    addressPh: "Rue, n°…",
    confirm: "Confirmer la réservation",
    sending: "Envoi de la demande…",
    unavailable: "Non disponible",
    unavailableMsg: "Ce véhicule est déjà réservé sur cette période.",
    checkAvail: "Vérification de la disponibilité…",
    duration: "Durée",
    vehicleHT: "Véhicule HT",
    optionsHT: "Options HT",
    tva: "TVA 20%",
    totalTTC: "Total TTC",
    deposit: "Caution estimée",
    selecting: "Sélectionnez vos options",
    bookBtn: "Réserver",
    errorDates: "La date de retour doit être après la date de départ.",
    vehicle: "Véhicule",
    depart: "Départ",
    retour: "Retour",
    startHour: "Heure départ",
    endHour: "Heure retour",
    returnDate: "Retour",
    pickupLocations: [
      "Aéroport Mohammed V — Casablanca",
      "Aéroport de Rabat-Salé",
      "Centre-ville de Casablanca",
      "Centre-ville de Rabat",
      "Gare Casa-Voyageurs",
      "Gare de Rabat",
    ],
    optionLabels: {
      gps: "GPS / navigation",
      baby_seat: "Siège bébé",
      additional_driver: "Conducteur additionnel",
      unlimited_km: "Kilométrage illimité",
      full_insurance: "Assurance tous risques",
      airport_pickup: "Prise en charge aéroport",
      roof_box: "Coffre de toit",
    },
    day: "jour",
    days: "jours",
    estimatedDeposit: "Caution estimée",
    returned: "(rendue au retour)",
  },
  vehicleDetail: {
    vehicleOf: "Détail du véhicule",
    about: "À propos de ce véhicule",
    equip: "Équipements & confort",
    equipList: ["Climatisation", "Airbags", "ABS", "Bluetooth", "Régulateur de vitesse", "Direction assistée"],
    terms: "Conditions de location",
    termsList: [
      "CIN ou passeport + permis de conduire valide",
      "Âge minimum 21 ans, permis détenu depuis 1 an",
      "Caution estimée (rendue au retour)",
      "Kilométrage selon formule (souvent illimité)",
      "TVA 20% incluse sur le total",
    ],
    bookThis: "Réserver ce véhicule",
    tarif: "Tarif à partir de",
    perDayHT: "/ jour HT · TVA 20%",
    days3to6: "3 à 6 jours",
    days7: "7 jours +",
    fuel: "Carburant",
    transmission: "Transmission",
    seats: "Places",
    doors: "Portes",
    year: "Année",
    mileage: "Kilométrage",
  },
  confirmation: {
    title: "Demande enregistrée !",
    lead: "Votre demande de réservation a bien été transmise à notre équipe. Nous vous contacterons rapidement pour la confirmer. Conservez cette référence :",
    reference: "Référence",
    summary: "Récapitulatif",
    depart: "Départ",
    retour: "Retour",
    pickup: "Prise en charge",
    dropoff: "Restitution",
    duration: "Durée",
    totalTTC: "Total TTC",
    vehicle: "Véhicule",
    tva: "TVA 20%",
    optionsHT: "Options (HT)",
    totalHT: "Total HT",
    question: "Pour toute question, contactez-nous au",
    detailsUnavailable: "Détails indisponibles. Si cette demande vient d'être créée, rafraîchissez la page.",
    viewFleet: "Voir la flotte",
    backHome: "Retour à l'accueil",
  },
  signature: {
    title: "Signature du contrat",
    lead: "Consultez le résumé de votre location puis signez électroniquement le contrat. Aucun compte ni application n'est nécessaire.",
    contractTitle: "Contrat de location",
    signHere: "✍️ Signez ici avec le doigt, un stylet ou la souris",
    signBtn: "Signer le contrat",
    signing: "Enregistrement…",
    signed: "Contrat signé ✓",
    signedDesc: "Merci ! Votre signature a bien été enregistrée. Vous pouvez fermer cette page.",
    error: "Une erreur est survenue. Réessayez.",
    invalid: "Ce lien de signature est invalide ou a expiré.",
    reference: "Référence",
    vehicle: "Véhicule",
    period: "Période",
    total: "Total TTC",
    deposit: "Caution",
    termsTitle: "Conditions de location",
    termsText: "En signant, le locataire reconnaît avoir pris possession du véhicule en bon état, s'engage à le restituer à la date convenue et accepte les conditions générales de location d'AHMED-RED-CARS, régies par le droit marocain.",
    back: "Retour",
  },
};

export const ar: Dictionary = {
  nav: { home: "الرئيسية", fleet: "أسطولنا", services: "خدماتنا", about: "من نحن", contact: "اتصل بنا", book: "احجز", tagline: "تأجير فاخر · المغرب" },
  vehicleStatus: { available: "متاحة", rented: "قيد التأجير", maintenance: "قيد الصيانة", reserved: "محجوزة", out: "خارج الخدمة" },
  common: {
    discoverFleet: "اكتشف الأسطول",
    bookNow: "احجز",
    seeDetails: "عرض التفاصيل",
    reserve: "احجز",
    back: "رجوع",
    allRights: "جميع الحقوق محفوظة.",
    locationPremium: "تأجير فاخر · المغرب",
    perDay: "/ يوم (بدون ضريبة)",
    from: "ابتداءً من",
    jul: "/ي",
    mad: "درهم",
    readMore: "اقرأ المزيد",
    home: "الرئيسية",
    cgv: "الشروط العامة",
    privacy: "سياسة الخصوصية",
    company: "الشركة",
    categories: ["سيارات المدينة", "سيدان", "SUV", "فاخرة", "نفعية"],
    a11yMenu: "القائمة",
    a11yWhatsapp: "تواصل معنا عبر واتساب",
    a11yLangue: "اللغة",
    whatsappMsg: "مرحبًا AHMED-RED-CARS، أود الحصول على معلومات حول استئجار سيارة.",
    fleetPreviewTitle: "أسطولنا المميز",
    fleetPreviewDesc: "تشكيلة من أكثر سياراتنا طلبًا.",
    noVehicle: "لا توجد سيارة متاحة حاليًا.",
  },
  hero: {
    badge: "وكالة تأجير فاخرة · المغرب",
    title1: "استأجر سيارتك بـ ",
    title2: "أناقة",
    title3: " و",
    title4: "راحة بال",
    subtitle: "اكتشف أسطولنا الحديث واحجز سيارتك المثالية عبر الإنترنت. أسعار شفافة، الضريبة 20% مشمولة، وخدمة راقية في الدار البيضاء والرباط وجميع أنحاء المغرب.",
  },
  stats: { vehicles: "سيارات حديثة", categories: "فئات السيارات", tva: "الضريبة مشمولة", support: "دعم العملاء" },
  advantages: {
    eyebrow: "لماذا تختارنا",
    title: "تجربة تأجير راقية",
    desc: "نضع الشفافية والجودة والبساطة في صميم خدمتنا لتكون تجربة تأجيرك خالية من التوتر.",
    items: [
      { title: "أسعار شفافة", desc: "بدون رسوم خفية. الضريبة 20% مشمولة، خيارات واضحة، وضمان مفصّل." },
      { title: "أسطول فاخر ومُصان", desc: "سيارات حديثة، مفحوصة ومصانة بعناية قبل كل تأجير." },
      { title: "حجز إلكتروني بسيط", desc: "احجز في دقائق مع التحقق من التوفر في الوقت الفعلي." },
      { title: "ضمان ووثائق واضحة", desc: "عقود مطابقة، محضر تسليم إلكتروني، وبدون مفاجآت." },
      { title: "دعم عملاء سريع", desc: "فريق متاح للإجابة على استفساراتك قبل وأثناء وبعد التأجير." },
      { title: "استلام مرن", desc: "استلام وإعادة في وكالاتنا أو توصيل عند الطلب." },
    ],
  },
  services: {
    eyebrow: "خدماتنا",
    title: "كل شيء لتنقلك",
    desc: "خدمات مصممة للأفراد والمهنيين في جميع أنحاء المغرب.",
    items: [
      { title: "تأجير يومي", desc: "استأجر للمدة التي تحتاجها مع أسعار تنازلية ابتداءً من 3 أيام." },
      { title: "مدة طويلة", desc: "عروض مزايا للتأجير لـ 7 أيام أو أكثر، مثالية للمهنيين." },
      { title: "التوصيل إلى المطار والفندق", desc: "سيارتك في انتظارك في المطار أو الفندق. استلام بدون توتر." },
      { title: "سيارات حديثة ومُصانة", desc: "أسطول عصري، مفحوص ومُصان لأجل سلامتك وراحتك." },
      { title: "خيارات وإكسسوارات", desc: "مقعد أطفال، GPS، سائق إضافي، صندوق سقف وخيارات أخرى." },
      { title: "مساعدة ودعم", desc: "دعم سريع ومساعدة على الطريق لمرافقتك طوال فترة التأجير." },
    ],
  },
  process: {
    eyebrow: "كيف تعمل الخدمة",
    title: "الحجز في 4 خطوات",
    desc: "احجز سيارتك في دقائق، مباشرة عبر الإنترنت.",
    steps: [
      { title: "اختر سيارتك", desc: "تصفح أسطولنا وصفِّ حسب الفئة أو الوقود أو ناقل الحركة أو السعر." },
      { title: "حدد التواريخ", desc: "أدخل تواريخ وأوقات الانطلاق والعودة، وأماكن الاستلام." },
      { title: "أدخل معلوماتك", desc: "املأ بياناتك ووثائقك (البطاقة الوطنية، رخصة السياقة، الاتصال)." },
      { title: "أكّد واستلم", desc: "يتم تسجيل طلبك وتأكيده. استلم سيارتك بالمفاتيح." },
    ],
  },
  testimonials: {
    eyebrow: "آراء العملاء",
    title: "لقد وثقوا بنا",
    desc: "رضا عملائنا هو أفضل إعلان لنا.",
    items: [
      { name: "يوسف العمراني", role: "مهني · الدار البيضاء", quote: "خدمة ممتازة، سيارة حديثة ونظيفة، واستلام سريع. الحجز عبر الإنترنت كان سهلًا جدًا. أنصح بها بشدة." },
      { name: "صوفي دوبوا", role: "سياحة · فرنسا", quote: "تأجير بدون عناء في المغرب. فريق مرحّب، أسعار شفافة وعقد واضح." },
      { name: "كريم برادة", role: "مقاول · الرباط", quote: "أستأجر سيارات SUV بانتظام لتنقلاتي المهنية. المتابعة والتوفر ممتازان، خدمة راقية حقًا." },
    ],
  },
  faq: {
    eyebrow: "الأسئلة الشائعة",
    title: "أسئلة متكررة",
    desc: "إجابات على الأسئلة الأكثر شيوعًا.",
    items: [
      { q: "ما الوثائق اللازمة لاستئجار سيارة؟", a: "للمغاربة: البطاقة الوطنية + رخصة سياقة سارية. للأجانب: جواز السفر + رخصة دولية (أو رخصة فرنسية/أجنبية صالحة). يُطلب ضمان حسب فئة السيارة." },
      { q: "ما هو الحد الأدنى لسن الاستئجار؟", a: "الحد الأدنى 21 سنة مع رخصة سياقة منذ سنة على الأقل. للفئتين الفاخرة وSUV قد يُطلب خبرة سنتين." },
      { q: "ما هي الرسوم والضريبة؟", a: "أسعارنا بدون ضريبة مع ضريبة مغربية 20%. الخيارات (مقعد أطفال، GPS، سائق إضافي) تُحسَب منفصلة. بدون رسوم خفية." },
      { q: "هل يمكنني إلغاء أو تعديل الحجز؟", a: "نعم. الإلغاء مجاني حتى 24 ساعة قبل بدء التأجير. بعد ذلك قد تُطبق رسوم. اتصل بنا لأي تعديل." },
      { q: "هل الأميال محدودة؟", a: "عادةً غير محدودة في عروضنا. لبعض الفئات قد يُحدد حد يومي حسب العقد." },
      { q: "هل تقدمون توصيل السيارة؟", a: "نعم، نوفر التوصيل إلى المطار أو الفندق أو المنزل في الدار البيضاء والرباط والمدن الكبرى حسب التوفر." },
    ],
  },
  finalCta: {
    eyebrow: "مستعد للانطلاق؟",
    title: "احجز الآن سيارتك المثالية",
    desc: "اختر من أسطولنا الحديث واستفد من سعر شفاف مع ضريبة 20% مشمولة.",
    cta: "عرض الأسطول والحجز",
  },
  contact: {
    eyebrow: "اتصل بنا",
    title: "لنتحدث عن تأجيرك",
    desc: "سؤال، طلب خاص أو حجز جارٍ؟ فريقنا يرد عليك بسرعة.",
    sectionTitle: "أرسل لنا رسالة",
    message: "نرد عادةً خلال ساعات قليلة في أوقات العمل.",
    coordinates: "معلومات الاتصال",
    address: "العنوان",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    hours: "أوقات العمل",
    deliveryTitle: "التوصيل والاستلام",
    deliveryDesc: "نوصل سيارتك إلى المطار أو الفندق أو المنزل في الدار البيضاء والرباط والمدن الكبرى حسب التوفر.",
    zones: ["مطار محمد الخامس", "مطار الرباط-سلا", "وسط الدار البيضاء", "وسط الرباط", "محطة القطار كازا-فواياجور", "محطة الرباط"],
    whatsappQr: "واتساب",
    whatsappScan: "امسح الرمز للدردشة معنا عبر واتساب، أو اتصل بنا مباشرة.",
    mapTitle: "أين تجدنا",
    openInMaps: "افتح في خرائط جوجل",
    send: "أرسل رسالة",
    form: {
      name: "الاسم الكامل *",
      email: "البريد الإلكتروني *",
      phone: "الهاتف",
      subject: "الموضوع",
      message: "الرسالة *",
      send: "إرسال الرسالة",
      sending: "جارٍ الإرسال…",
      sent: "تم إرسال الرسالة!",
      sentDesc: "شكرًا {name}. سنرد عليك قريبًا.",
      error: "خطأ أثناء الإرسال. أعد المحاولة.",
      namePh: "اسمك",
      emailPh: "you@email.com",
      phonePh: "+212 6…",
      subjectPh: "موضوع رسالتك",
      messagePh: "صف طلبك…",
    },
  },
  about: {
    eyebrow: "من نحن",
    title: "شريكك في التنقل بالمغرب",
    desc: "ترافقكم AHMED-RED-CARS بأسطول حديث وخدمة راقية في الدار البيضاء والرباط وكل أنحاء المغرب.",
    sectionEyebrow: "من نحن",
    sectionTitle: "وكالة تهدف إلى التميّز",
    sectionDesc: "بنينا وكالة كراء السيارات على قيم بسيطة: الشفافية، الجودة، والاهتمام بالعميل.",
    values: [
      { title: "مهمتنا", desc: "تقديم تجربة كراء بسيطة وشفافة وراقية لكل عميل، أفرادًا ومهنيين." },
      { title: "رؤيتنا", desc: "أن نصبح وكالة كراء السيارات المرجعية في المغرب، بجودة الخدمة ومركبات حديثة." },
      { title: "التزامنا", desc: "شفافية الأسعار، مركبات مفحوصة وصيانتها، ودعم عملاء سريع الاستجابة." },
    ],
    stepsEyebrow: "التزاماتنا",
    stepsTitle: "لماذا تختارنا",
    steps: [
      { title: "العملاء أولًا", desc: "فريق يستمع ويهتم برضا كل عميل." },
      { title: "أسطول حديث", desc: "مركبات حديثة ومفحوصة وجاهزة لأمانكم وراحتكم." },
      { title: "الموثوقية والثقة", desc: "عقود واضحة، إدارة صارمة، والتزام ضريبي (ضريبة 20%)." },
    ],
  },
  servicesPage: {
    eyebrow: "الخدمات",
    title: "خدمات مصمّمة من أجلك",
    desc: "بالنسبة اليومية أو الطويلة، مع التوصيل إلى المطار أو الفندق، نكيّف الكراء مع احتياجاتك.",
    processEyebrow: "المراحل",
    processTitle: "كيف تحجز",
  },
  faqPage: {
    eyebrow: "الأسئلة الشائعة",
    title: "أسئلة متكررة",
    desc: "كل ما تحتاج معرفته قبل كراء سيارتك.",
  },
  conditions: {
    eyebrow: "الشروط العامة",
    title: "الشروط العامة — كراء السيارات",
    desc: "الشروط المطبّقة على أي كراء لدى AHMED-RED-CARS.",
    updated: "آخر تحديث: شتنبر 2026.",
    sections: [
      { title: "1. الموضوع", body: "تحكم هذه الشروط العامة كراء السيارات لدى AHMED-RED-CARS. كل حجز يستلزم القبول الكامل بهذه الشروط." },
      { title: "2. الحجز", body: "يُؤكَّد الحجز بعد التحقق من الطلب وتوافر السيارة. قد تُطلب رسوم أو عربون حسب الفترة والفئة." },
      { title: "3. الوثائق المطلوبة", body: "يجب على المستأجر تقديم رخصة سياقة سارية منذ سنة على الأقل، ووثيقة هوية (البطاقة الوطنية للمغاربة، جواز السفر للأجانب)." },
      { title: "4. الحد الأدنى للسن", body: "الحد الأدنى لسن الكراء هو 21 سنة. لبعض الفئات (الفاخرة، SUV) قد يُطلب خبرة سياقة سنتين." },
      { title: "5. الضمان", body: "يُطلب ضمان (عربون) عند استلام السيارة ويُعاد عند الإرجاع، رهينة بحالة السيارة واحترام الشروط." },
      { title: "6. الأميال والوقود", body: "قد تكون الأميال غير محدودة أو محدودة حسب العقد. تُسلَّم السيارة بمستوى وقود مسجّل ويجب إرجاعها بنفس الحالة." },
      { title: "7. التأمين", body: "كل مركباتنا مؤمّنة. تُحَدَّد التحملات والاستثناءات في العقد. يبقى المستأجر مسؤولًا عن التكاليف غير المغطاة." },
      { title: "8. الإلغاء", body: "الإلغاء مجاني حتى 24 ساعة قبل بدء الكراء. بعد ذلك قد تُطبق رسوم حسب الفئة والفترة." },
      { title: "9. المسؤولية", body: "المستأجر مسؤول عن أي ضرر أو فقدان أو سرقة للسيارة خلال فترة الكراء. المخالفات المرورية تبقى على عاتقه." },
      { title: "10. القانون المطبّق", body: "تخضع هذه الشروط للقانون المغربي. وأي نزاع يُعرض على المحاكم المختصة بالمملكة المغربية." },
    ],
  },
  privacy: {
    eyebrow: "الخصوصية",
    title: "سياسة الخصوصية",
    desc: "حماية بياناتك الشخصية أولوية.",
    updated: "آخر تحديث: شتنبر 2026.",
    sections: [
      { title: "1. جمع البيانات", body: "نجمع البيانات اللازمة لإدارة حجزك: الهوية، بيانات الاتصال، معلومات رخصة السياقة ووثيقة الهوية." },
      { title: "2. استخدام البيانات", body: "تُستعمل بياناتك فقط لمعالجة كرائك، وإدارة الحجوزات، والتواصل معك، واحترام التزاماتنا القانونية والضريبية." },
      { title: "3. مشاركة البيانات", body: "لا تُباع بياناتك. قد تُشارك مع شركاء ضروريين (التأمين، وكالة النقل) من أجل الخدمة المطلوبة." },
      { title: "4. الأمان", body: "نطبّق تدابير تقنية وتنظيمية ملائمة لحماية بياناتك من أي وصول غير مصرح به." },
      { title: "5. مدة الاحتفاظ", body: "تُحفَظ بياناتك خلال المدة اللازمة للخدمة ووفقًا للالتزامات القانونية المغربية." },
      { title: "6. حقوقك", body: "وفقًا للتنظيم المعمول به، لديك حق الوصول وتصحيح وحذف بياناتك. اتصل بنا لممارسة هذه الحقوق." },
      { title: "7. ملفات تعريف الارتباط", body: "قد يستخدم هذا الموقع ملفات تعريف ارتباط تقنية لكي يعمل. لا تُخزَّن أي بيانات حساسة فيها." },
    ],
  },
  fleet: {
    eyebrow: "الأسطول",
    title: "سياراتنا",
    desc: "اختر السيارة المناسبة لاحتياجاتك. أسعار شفافة مع ضريبة 20% مشمولة.",
    filters: "التصفية",
    reset: "إعادة تعيين",
    category: "الفئة",
    all: "الكل",
    transmission: "ناقل الحركة",
    allTrans: "الكل",
    manual: "يدوي",
    automatic: "أوتوماتيكي",
    fuel: "الوقود",
    allFuel: "الكل",
    seats: "المقاعد (الأقل)",
    allSeats: "الكل",
    maxPrice: "السعر الأقصى/اليوم",
    sort: "ترتيب",
    defaultSort: "الترتيب الافتراضي",
    priceAsc: "السعر تصاعديًا",
    priceDesc: "السعر تنازليًا",
    newest: "الأحدث",
    oldest: "الأقدم",
    results: "سيارة",
    noResult: "لا توجد سيارة تطابق معاييرك",
    noResultDesc: "حاول تعديل التصفية.",
  },
  booking: {
    eyebrow: "الحجز عبر الإنترنت",
    title: "احجز سيارتك",
    subt: "فترة التأجير",
    period: "فترة التأجير",
    startDate: "تاريخ الانطلاق",
    endDate: "تاريخ العودة",
    startTime: "وقت الانطلاق",
    endTime: "وقت العودة",
    pickup: "مكان الاستلام",
    dropoff: "مكان الإعادة",
    options: "الخيارات",
    optional: "اختياري",
    yourInfo: "معلوماتك",
    firstName: "الاسم *",
    lastName: "النسب *",
    phone: "الهاتف *",
    email: "البريد الإلكتروني",
    cin: "البطاقة الوطنية",
    passport: "جواز السفر",
    license: "رقم الرخصة",
    licenseCountry: "بلد الرخصة",
    nationality: "الجنسية",
    city: "المدينة",
    address: "العنوان",
    message: "رسالة (اختياري)",
    messagePh: "تفاصيل أو طلبات خاصة…",
    cinPh: "رقم البطاقة الوطنية (المغرب)",
    passportPh: "رقم جواز السفر (أجنبي)",
    licensePh: "رقم رخصة السياقة",
    cityPh: "الدار البيضاء",
    addressPh: "الشارع، رقم…",
    confirm: "تأكيد الحجز",
    sending: "جارٍ إرسال الطلب…",
    unavailable: "غير متاح",
    unavailableMsg: "هذه السيارة محجوزة في هذه الفترة.",
    checkAvail: "جارٍ التحقق من التوفر…",
    duration: "المدة",
    vehicleHT: "السيارة (بدون ضريبة)",
    optionsHT: "الخيارات (بدون ضريبة)",
    tva: "الضريبة 20%",
    totalTTC: "المجموع شاملاً الضريبة",
    deposit: "الضمان التقديري",
    selecting: "اختر خياراتك",
    bookBtn: "احجز",
    errorDates: "يجب أن يكون تاريخ العودة بعد تاريخ الانطلاق.",
    vehicle: "المركبة",
    depart: "الانطلاق",
    retour: "العودة",
    startHour: "وقت الانطلاق",
    endHour: "وقت العودة",
    returnDate: "العودة",
    pickupLocations: [
      "مطار محمد الخامس — الدار البيضاء",
      "مطار الرباط-سلا",
      "وسط الدار البيضاء",
      "وسط الرباط",
      "محطة القطار كازا-فواياجور",
      "محطة القطار الرباط",
    ],
    optionLabels: {
      gps: "GPS / ملاحة",
      baby_seat: "مقعد أطفال",
      additional_driver: "سائق إضافي",
      unlimited_km: "أميال غير محدودة",
      full_insurance: "تأمين شامل",
      airport_pickup: "استلام من المطار",
      roof_box: "صندوق سقف",
    },
    day: "يوم",
    days: "أيام",
    estimatedDeposit: "الضمان التقديري",
    returned: "(يُعاد عند الإرجاع)",
  },
  vehicleDetail: {
    vehicleOf: "تفاصيل السيارة",
    about: "عن هذه السيارة",
    equip: "التجهيزات والراحة",
    equipList: ["تكييف", "وسائد هوائية", "نظام ABS", "بلوتوث", "مثبت سرعة", "مقود مساعد"],
    terms: "شروط التأجير",
    termsList: [
      "بطاقة وطنية أو جواز سفر + رخصة سياقة صالحة",
      "الحد الأدنى 21 سنة ورخصة منذ سنة",
      "ضمان تقديري (يُعاد عند الإرجاع)",
      "أميال حسب الصيغة (غالبًا غير محدودة)",
      "الضريبة 20% مشمولة في المجموع",
    ],
    bookThis: "احجز هذه السيارة",
    tarif: "السعر ابتداءً من",
    perDayHT: "/ يوم (بدون ضريبة) · ضريبة 20%",
    days3to6: "3 إلى 6 أيام",
    days7: "7 أيام فأكثر",
    fuel: "الوقود",
    transmission: "ناقل الحركة",
    seats: "المقاعد",
    doors: "الأبواب",
    year: "السنة",
    mileage: "الأميال",
  },
  confirmation: {
    title: "تم تسجيل طلبك!",
    lead: "تم إرسال طلب الحجز إلى فريقنا. سنتواصل معك قريبًا لتأكيده. احتفظ بهذا المرجع:",
    reference: "المرجع",
    summary: "الملخص",
    depart: "الانطلاق",
    retour: "العودة",
    pickup: "الاستلام",
    dropoff: "الإعادة",
    duration: "المدة",
    totalTTC: "المجموع شاملاً الضريبة",
    vehicle: "المركبة",
    tva: "الضريبة 20%",
    optionsHT: "الخيارات (بدون ضريبة)",
    totalHT: "المجموع (بدون ضريبة)",
    question: "لأي استفسار، اتصل بنا على",
    detailsUnavailable: "التفاصيل غير متوفرة. إذا أُنشئ هذا الطلب للتو، فحدّث الصفحة.",
    viewFleet: "عرض الأسطول",
    backHome: "العودة إلى الرئيسية",
  },
  signature: {
    title: "توقيع العقد",
    lead: "اطّلع على ملخص كرائك ثم وقّع العقد إلكترونيًا. لا حاجة لأي حساب أو تطبيق.",
    contractTitle: "عقد الكراء",
    signHere: "✍️ وقّع هنا بالإصبع أو القلم أو الفأرة",
    signBtn: "توقيع العقد",
    signing: "جارٍ الحفظ…",
    signed: "تم توقيع العقد ✓",
    signedDesc: "شكرًا! تم تسجيل توقيعك. يمكنك الآن إغلاق هذه الصفحة.",
    error: "حدث خطأ. أعد المحاولة.",
    invalid: "رابط التوقيع هذا غير صالح أو انتهت صلاحيته.",
    reference: "المرجع",
    vehicle: "السيارة",
    period: "الفترة",
    total: "المجموع شامل الضريبة",
    deposit: "الضمان",
    termsTitle: "شروط الكراء",
    termsText: "بتوقيعه، يقرّ المستأجر بأنه تسلّم السيارة في حالة جيدة، ويلتزم بإرجاعها في الموعد المحدد، ويقبل الشروط العامة لكراء AHMED-RED-CARS الخاضعة للقانون المغربي.",
    back: "رجوع",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fr, ar };
