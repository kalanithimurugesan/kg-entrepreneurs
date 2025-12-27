export type Language = 'en' | 'ta';

export interface Product {
  id: string;
  name: string;
  nameTa?: string; // Tamil name
  categoryId: string;
  unit: string;
  price: number; // mapped from today_price
  available: boolean;
  minOrder: number;
  maxOrder: number;
  thumbnail: string;
  options?: string[]; // Changed from cutType
}

export interface Category {
  id: string;
  name: string;
  nameTa: string;
  thumbnail?: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedOption?: string; // Changed from selectedCut
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  date: string;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  paymentMethod: string;
  paymentStatus: 'pending' | 'paid' | 'failed';
}

export interface AppState {
  language: Language;
  products: Product[];
  cart: CartItem[];
  isAdminMode: boolean;
}

export interface Translation {
  [key: string]: {
    en: string;
    ta: string;
  };
}