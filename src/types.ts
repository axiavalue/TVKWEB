// Strict Type Definitions for S.M.P Suresh TVK portfolio application core functionality

export interface TimelineEvent {
  id: string;
  year?: string;
  category: 'Public Life' | 'Party Events' | 'Welfare Initiatives';
  title: string;
  description: string;
  iconType?: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ActivityAgendaItem {
  id: string;
  title: string;
  desc: string;
  iconName: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  iconName: string;
}

export interface GalleryPhoto {
  id: string;
  category: 'All' | 'Events' | 'Community' | 'Welfare' | 'Infrastructure';
  title: string;
  imageUrl: string;
}

export interface PetitionFormData {
  fullName: string;
  phoneNumber: string;
  email: string;
  area: string;
  title: string;
  description: string;
  mediaFiles: File[];
}

export interface MembershipFormData {
  fullName: string;
  phoneNumber: string;
  email: string;
  district: string;
  taluk: string;
  wardNumber: string;
  voterId: string;
  qualification: string;
  reason: string;
}

export interface ContactFormData {
  fullName: string;
  phoneNumber: string;
  email: string;
  message: string;
}

export type PageRoute = '/' | '/biography' | '/services' | '/petition' | '/contact' | '/admin' | '/Admin' | '/Admine';

export interface NavItem {
  name: string;
  path: PageRoute;
}
