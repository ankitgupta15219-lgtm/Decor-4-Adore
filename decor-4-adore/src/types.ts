export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamically map Lucide icons
  image: string;
  details: string[];
  category: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  style: 'Modern' | 'Luxury' | 'Minimal' | 'Contemporary' | 'Classic';
  location: string;
  size: string;
  year: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  date: string;
  avatar: string;
  verified: boolean;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  detailText: string;
}

export interface InquiryForm {
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  budget: string;
  message: string;
}
