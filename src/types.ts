export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  startingPrice: number;
  features: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string; // 'weddings' | 'engagement' | 'corporate' | 'birthdays' | 'fashion' | 'destination'
  image: string;
  location: string;
  date: string;
  photographer: string;
}

export interface PricingPackage {
  id: string;
  name: string; // 'Basic' | 'Premium' | 'Luxury' | 'Custom'
  tagline: string;
  price: number;
  isCustom?: boolean;
  coverageHours: number | string;
  editedPhotos: number | string;
  albumIncluded: boolean;
  droneCoverage: boolean;
  videoHighlights: boolean;
  deliveryTime: string; // e.g. "2 Weeks", "4 Weeks"
  features: string[];
  popular?: boolean;
}

export interface Review {
  id: string;
  clientName: string;
  eventType: string;
  rating: number;
  comment: string;
  image: string;
  date: string;
  videoUrl?: string; // Optional mockup link
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Booking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceId: string;
  packageId: string;
  bookingDate: string;
  eventLocation: string;
  guestCount: number;
  specialRequests: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface QuickInquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}
