export interface WorkItem {
  id: string;
  title: string;
  creator: string;
  views: string;
  platform: 'shorts' | 'long' | 'promo';
  thumbnailUrl: string;
  videoUrl: string; // fallback
  category: string;
  duration: string;
  rawVideoUrl?: string;
  editedVideoUrl?: string;
  tags: string[];
  clientGrowth: string;
  techniques: string[];
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  subscribers: string;
  growth: string;
  content: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'pricing' | 'process' | 'general' | 'revisions';
}

export interface BookingDetails {
  date: string;
  time: string;
  name: string;
  email: string;
  channelLink: string;
  niche: string;
  videoStyle: string;
  additionalInfo?: string;
}
