
export type ViewType = 'home' | 'catalog' | 'apprenticeship' | 'agenda' | 'info' | 'admin' | 'wifi' | 'news';

export enum TrainingCategory {
  TRANSPORT = 'Transport Routier',
  LOGISTICS = 'Logistique',
  DRIVING = 'Conduite & Levage',
  SAFETY = 'Sécurité',
  MANAGEMENT = 'Management'
}

export interface Training {
  id: string;
  title: string;
  category: TrainingCategory;
  duration: string;
  description: string;
  level: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string; // ISO format YYYY-MM-DD
  time: string;
  location: string;
  type: 'JPO' | 'JobDating' | 'Workshop';
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  startDate: string; // ISO format YYYY-MM-DD
  endDate: string;   // ISO format YYYY-MM-DD
}

export interface LandmarkPosition {
  x: number;
  y: number;
}

export interface OpeningHour {
  day: string;
  time: string;
  isClosed: boolean;
}

export interface ContactInfo {
  id: string;
  type: 'phone' | 'email' | 'web';
  label: string;
  value: string;
}

export interface ServiceInfo {
  id: string;
  iconType: 'wifi' | 'coffee' | 'accessibility' | 'car';
  title: string;
  description: string;
}

export interface AccessLine {
  id: string;
  line: string;
  stop: string;
}

export interface WifiInfo {
  ssid: string;
  password: string;
  enabled: boolean;
}

export interface AppData {
  trainings: Training[];
  events: EventItem[];
  news: NewsItem[];
  pin: string;
  mapImageUrl: string;
  landmarkPosition: LandmarkPosition;
  openingHours: OpeningHour[];
  hoursNote: string;
  contacts: ContactInfo[];
  services: ServiceInfo[];
  accessLines: AccessLine[];
  roadAccessText: string;
  wifiInfo: WifiInfo;
}
