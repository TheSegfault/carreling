export interface Project {
  id: string;
  cat: string;
  title: string;
  location: string;
  desc: string;
  meta: {
    Surface: string;
    Durée: string;
    Matière: string;
    Finition: string;
  };
  beforeImg: string;
  afterImg: string;
}

export const CATEGORIES = ["Tous", "Salle de bain", "Cuisine", "Sol intérieur", "Terrasse", "Mosaïque"];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    cat: "Salle de bain",
    title: "Douche italienne, calcaire travertin",
    location: "Sion · 2025",
    desc: "Démolition de la baignoire d'origine, création d'une douche à l'italienne avec receveur à la chape, faïence travertin grand format et joints epoxy gris perle.",
    meta: { Surface: "12 m²", Durée: "9 jours", Matière: "Travertin 60×120", Finition: "Mat naturel" },
    beforeImg: "/images/projects/p1-before.svg",
    afterImg: "/images/projects/p1-after.svg",
  },
  {
    id: "p2",
    cat: "Cuisine",
    title: "Crédence sur mesure, terrazzo terre",
    location: "Sierre · 2024",
    desc: "Crédence en terrazzo aux tons chauds posée sur toute la longueur, raccord soigné autour de la hotte et des prises encastrées.",
    meta: { Surface: "4.5 m²", Durée: "3 jours", Matière: "Terrazzo 80×80", Finition: "Adouci" },
    beforeImg: "/images/projects/p2-before.svg",
    afterImg: "/images/projects/p2-after.svg",
  },
  {
    id: "p3",
    cat: "Sol intérieur",
    title: "Grand format pierre noire, séjour & cuisine",
    location: "Verbier · 2025",
    desc: "Sol unifié sur 78 m² en grès cérame pierre de Bourgogne noire, format 120×120 cm. Préparation complète du support et chape allégée.",
    meta: { Surface: "78 m²", Durée: "14 jours", Matière: "Grès 120×120", Finition: "Brossé" },
    beforeImg: "/images/projects/p3-before.svg",
    afterImg: "/images/projects/p3-after.svg",
  },
  {
    id: "p4",
    cat: "Terrasse",
    title: "Terrasse sur plots, dalles grand format",
    location: "Crans-Montana · 2024",
    desc: "Dalles 60×60 sur plots réglables, gestion des pentes pour évacuation, encadrement bois pour transition avec la pelouse.",
    meta: { Surface: "42 m²", Durée: "6 jours", Matière: "Grès antigel", Finition: "Structurée" },
    beforeImg: "/images/projects/p4-before.svg",
    afterImg: "/images/projects/p4-after.svg",
  },
  {
    id: "p5",
    cat: "Mosaïque",
    title: "Mosaïque géométrique, hall d'entrée",
    location: "Martigny · 2024",
    desc: "Composition décorative inspirée des sols anciens valaisans, mélange de carreaux émaillés et de tesselles en grès cérame.",
    meta: { Surface: "9 m²", Durée: "5 jours", Matière: "Mosaïque mixte", Finition: "Émaillée" },
    beforeImg: "/images/projects/p5-before.svg",
    afterImg: "/images/projects/p5-after.svg",
  },
];
