export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  tag?: string;
  features: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  age: number;
  role: string;
  category: 'estudiante' | 'trabajador' | 'docente' | 'tecnico';
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface OrderSelection {
  batidos: number;
  tortillas: number;
  selectedFruit?: string;
  pickupTime?: string;
  note?: string;
}
