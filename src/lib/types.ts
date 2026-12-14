export type Product = {
  id: string;
  name: string;
  category: string; // category id
  price: number;
  mrp: number;
  sizes: string[];
  stock: number;
  images: string[];
  description: string;
  isNew: boolean;
  isTrending: boolean;
  isBestSeller: boolean;
  isImported: boolean;
  popularity: number;
  createdAt: string;
};
export type Category = { id: string; name: string; image: string; description: string };
export type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
export type OrderItem = { productId: string; name: string; size: string; qty: number; price: number; image: string };
export type Order = {
  id: string;
  customerId: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pin: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  coupon: string;
  payment: string;
  status: OrderStatus;
  date: string;
};
export type Customer = { id: string; name: string; phone: string; email: string; city: string; joined: string };
export type Coupon = { code: string; percent: number; minOrder: number; active: boolean };
export type Promo = { id: string; title: string; text: string; image: string; cta: string; active: boolean };
export type Testimonial = { id: string; name: string; city: string; text: string; rating: number };
export type CartItem = { productId: string; size: string; qty: number };
export type Activity = { id: string; text: string; at: string };

export type SectionKey =
  | "categories" | "newArrivals" | "trending" | "imported" | "bestSellers" | "shirts"
  | "bottoms" | "combos" | "offers" | "why" | "delivery" | "testimonials" | "instagram" | "newsletter";

export type StoreData = {
  products: Product[];
  categories: Category[];
  orders: Order[];
  customers: Customer[];
  coupons: Coupon[];
  hero: { image: string; heading: string; sub: string; cta1: string; cta2: string };
  promos: Promo[];
  testimonials: Testimonial[];
  instagram: string[];
  content: { about: string; aboutStory: string; shipping: string; returns: string; privacy: string; terms: string };
  sections: Record<SectionKey, boolean>;
  settings: {
    storeName: string;
    phone: string;
    whatsapp: string;
    address: string;
    instagramUrl: string;
    facebookUrl: string;
    deliveryFee: number;
    freeDeliveryAbove: number;
    deliveryDays: string;
    prepaidOnly: boolean;
    hours: string;
  };
  activity: Activity[];
  cart: CartItem[];
  wishlist: string[];
  appliedCoupon: string;
  lastOrderId: string;
};
