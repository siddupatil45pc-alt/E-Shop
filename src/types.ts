/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Role = 'customer' | 'seller' | 'admin' | 'delivery';

export type Language = 'en' | 'kn' | 'hi';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: string;
  brand: string;
  stock: number;
  deliveryDate: string;
  variants?: {
    colors?: string[];
    sizes?: string[];
  };
  specifications: Record<string, string>;
  isNewArrival?: boolean;
  isTodayDeal?: boolean;
  isFlashSale?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  giftWrap?: boolean;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  description: string;
  minPurchase: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  address: Address;
  paymentMethod: string;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  status: 'pending' | 'accepted' | 'shipped' | 'out_for_delivery' | 'delivered' | 'returned';
  createdAt: string;
  estimatedDelivery: string;
  trackingStep: number; // 0: Ordered, 1: Packed, 2: Shipped, 3: Out for Delivery, 4: Delivered
  deliveryOTP?: string;
  deliveryBoy?: {
    name: string;
    phone: string;
    vehicleNo: string;
    lat: number;
    lng: number;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  sources?: Array<{ title: string; uri: string }>;
  image?: string;
}
