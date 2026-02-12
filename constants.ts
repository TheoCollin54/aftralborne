
import { Training, TrainingCategory, EventItem, AppData, NewsItem } from './types';

export const TRAININGS: Training[] = [
  {
    id: '1',
    title: 'FIMO Marchandises',
    category: TrainingCategory.TRANSPORT,
    duration: '140 heures',
    description: 'Formation Initiale Minimale Obligatoire pour le transport de marchandises.',
    level: 'Sans diplôme'
  },
  {
    id: '2',
    title: 'Titre Professionnel Conducteur Routier (Porteur)',
    category: TrainingCategory.TRANSPORT,
    duration: '399 heures',
    description: 'Devenir conducteur routier sur véhicules de plus de 3.5 tonnes.',
    level: 'Niveau 3 (CAP/BEP)'
  },
  {
    id: '3',
    title: 'CACES R489 - Catégories 1, 3, 5',
    category: TrainingCategory.LOGISTICS,
    duration: '35 heures',
    description: 'Conduite de chariots automoteurs de manutention à conducteur porté.',
    level: 'Certificat'
  },
  {
    id: '4',
    title: 'Agent Magasinier',
    category: TrainingCategory.LOGISTICS,
    duration: '455 heures',
    description: 'Maîtriser les opérations de réception, stockage et expédition.',
    level: 'Niveau 3'
  },
  {
    id: '5',
    title: 'Exploitant en Transport Routier de Marchandises',
    category: TrainingCategory.MANAGEMENT,
    duration: '6 mois',
    description: 'Gérer une flotte de véhicules et organiser les tournées.',
    level: 'Niveau 5 (Bac+2)'
  },
  {
    id: '6',
    title: 'Sauveteur Secouriste du Travail (SST)',
    category: TrainingCategory.SAFETY,
    duration: '14 heures',
    description: 'Apprendre les gestes de premiers secours en milieu professionnel.',
    level: 'Certificat'
  },
  {
    id: '7',
    title: 'FCO Marchandises',
    category: TrainingCategory.TRANSPORT,
    duration: '35 heures',
    description: 'Formation Continue Obligatoire pour le renouvellement des compétences.',
    level: 'Renouvellement'
  },
  {
    id: '8',
    title: 'Manager de la Chaîne Logistique',
    category: TrainingCategory.MANAGEMENT,
    duration: '2 ans',
    description: 'Piloter la stratégie globale Supply Chain de l\'entreprise.',
    level: 'Niveau 7 (Bac+5)'
  }
];

export const EVENTS: EventItem[] = [
  {
    id: 'e1',
    title: 'Journée Portes Ouvertes (JPO)',
    date: '2026-10-15',
    time: '09:00 - 17:00',
    location: 'Centre AFTRAL Paris-Nord',
    type: 'JPO'
  },
  {
    id: 'e2',
    title: 'Job Dating Logistique',
    date: '2026-10-22',
    time: '14:00 - 18:00',
    location: 'Espace Partenaires',
    type: 'JobDating'
  },
  {
    id: 'e3',
    title: 'Atelier "Réussir son Alternance"',
    date: '2026-11-02',
    time: '10:00 - 12:00',
    location: 'Salle de conférence B',
    type: 'Workshop'
  }
];

export const NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'Nouveau simulateur de conduite !',
    content: 'AFTRAL investit pour votre réussite. Un simulateur dernière génération de type "Full Motion" arrive dans notre centre pour une immersion totale dans la conduite de poids lourds.',
    imageUrl: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=800&auto=format&fit=crop',
    startDate: '2026-03-01',
    endDate: '2026-04-15'
  },
  {
    id: 'n2',
    title: 'Forum de recrutement Printemps 2026',
    content: 'Plus de 50 entreprises partenaires seront présentes pour recruter nos futurs alternants en transport et logistique. Préparez vos CV !',
    imageUrl: 'https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?q=80&w=800&auto=format&fit=crop',
    startDate: '2026-03-15',
    endDate: '2026-03-20'
  },
  {
    id: 'n3',
    title: 'Ouverture du Bachelor Logistique',
    content: 'Dès la rentrée prochaine, AFTRAL propose un nouveau cursus Bac+3 spécialisé dans le pilotage de la supply chain internationale. Les inscriptions sont ouvertes.',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
    startDate: '2026-02-26',
    endDate: '2026-06-30'
  }
];

export const INITIAL_DATA: AppData = {
  trainings: TRAININGS,
  events: EVENTS,
  news: NEWS,
  pin: '0000',
  mapImageUrl: 'https://picsum.photos/seed/aftral-campus-plan/800/1000',
  landmarkPosition: { x: 50, y: 50 },
  openingHours: [
    { day: 'Lundi', time: '08:00 - 18:00', isClosed: false },
    { day: 'Mardi', time: '08:00 - 18:00', isClosed: false },
    { day: 'Mercredi', time: '08:00 - 18:00', isClosed: false },
    { day: 'Jeudi', time: '08:00 - 18:00', isClosed: false },
    { day: 'Vendredi', time: '08:00 - 18:00', isClosed: false },
    { day: 'Samedi', time: '09:00 - 12:00', isClosed: false },
    { day: 'Dimanche', time: 'Fermé', isClosed: true },
  ],
  hoursNote: "Les salles de formation ouvrent 30 minutes avant le début des cours. La cafétéria est accessible de 11h30 à 14h00.",
  contacts: [
    { id: 'c1', type: 'phone', label: "Appeler l'accueil", value: '01 23 45 67 89' },
    { id: 'c2', type: 'email', label: 'Envoyer un email', value: 'accueil@aftral.fr' },
    { id: 'c3', type: 'web', label: 'Espace Candidat', value: 'candidat.aftral.fr' },
  ],
  services: [
    { id: 's1', iconType: 'wifi', title: 'WiFi Gratuit', description: "Réseau 'AFTRAL-GUEST'. Demandez le code à l'accueil." },
    { id: 's2', iconType: 'coffee', title: 'Restauration', description: "Plateaux repas, snacks et distributeurs de boissons au Hall B." },
    { id: 's3', iconType: 'accessibility', title: 'Accessibilité', description: "Toutes nos salles et sanitaires sont accessibles aux PMR." },
    { id: 's4', iconType: 'car', title: 'Parking', description: "Parking sécurisé pour voitures et vélos (entrée sud)." },
  ],
  accessLines: [
    { id: 'l1', line: 'Ligne 42', stop: 'Arrêt "Centre AFTRAL"' },
    { id: 'l2', line: 'RER B', stop: 'Gare "Aulnay-sous-Bois"' },
  ],
  roadAccessText: "Sortie A1 / A104 direction \"Zone Industrielle\". Suivre le fléchage \"Pôle Formation Transport\".",
  wifiInfo: {
    ssid: 'AFTRAL_GUEST',
    password: 'Formation2024!',
    enabled: true
  }
};

export const APP_COLORS = {
  primary: '#003366',
  secondary: '#FF3B30',
  accent: '#FF9900',
  light: '#F8FAFC',
  dark: '#0F172A'
};
