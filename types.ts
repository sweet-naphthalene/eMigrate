import { LucideIcon } from 'lucide-react';

export enum Page {
  HOME = 'HOME',
  STUDENT_CONSULTANCY = 'STUDENT_CONSULTANCY',
  VISIT_VISA = 'VISIT_VISA',
  AIR_TICKETS = 'AIR_TICKETS',
  ROAD_TICKETS = 'ROAD_TICKETS',
  PACKAGES = 'PACKAGES',
  ABOUT = 'ABOUT',
  CONTACT = 'CONTACT',
}

export interface NavItem {
  label: string;
  page: Page;
}

export interface CountryInfo {
  id: string;
  name: string;
  image: string;
  description: string;
  universities?: string[];
  requirements?: string[];
  cost?: string;
  visaType: 'Student' | 'Visit';
}

export interface TravelPackage {
  id: string;
  title: string;
  price: string;
  duration: string;
  image: string;
  features: string[];
  type: 'Honeymoon' | 'Holiday' | 'Adventure' | 'Family';
}

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  image: string;
}

export interface VisaRequirementResult {
  documents: string[];
  eligibility: string[];
  processingTime: string;
  notes: string;
}
