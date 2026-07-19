export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  content: string;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  details: string[];
  price: number;
  originalPrice?: number;
  category: 'leather' | 'denim' | 'bomber' | 'winter' | 'streetwear';
  categoryLabel: string;
  collection: 'winter-archive' | 'heritage-leather' | 'utility-denim' | 'tactical-bomber' | 'avant-streetwear';
  collectionLabel: string;
  mainImage: string;
  galleryImages: string[];
  inStock: boolean;
  sizes: string[];
  colors: ColorOption[];
  rating: number;
  reviewsCount: number;
  reviews: Review[];
  featured?: boolean;
  editorialQuote?: string;
  material?: string;
  origin?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: ColorOption;
}

export interface PaymentDetails {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  nameOnCard: string;
}

export interface ShippingAddress {
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export interface Coupon {
  code: string;
  percentage: number;
  description: string;
}
