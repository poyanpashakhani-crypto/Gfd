export interface Product {
  id: string;
  title: string;
  titleEn?: string;
  price: number; // in Tomans
  originalPrice: number; // in Tomans
  discountPercent: number;
  rating: number; // 1 to 5
  reviewsCount: number;
  image: string;
  images: string[];
  category: string; // Category ID
  brand: string;
  isIncredibleOffer: boolean; // پیشنهاد شگفت‌انگیز
  isBestSeller?: boolean;
  stock: number;
  seller: {
    name: string;
    rating: number;
    satisfaction: number; // percentage
  };
  guarantee: string;
  colors: { name: string; hex: string }[];
  specs: { label: string; value: string }[];
  description: string;
  badges?: string[]; // e.g., ['ارسال سریع', 'دیجی‌پلاس']
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  slug: string;
  subcategories: string[];
  image: string;
}

export interface CartItem {
  product: Product;
  selectedColor?: { name: string; hex: string };
  quantity: number;
}

export interface FilterState {
  category: string;
  brand: string;
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  incredibleOffersOnly: boolean;
  sortBy: 'popular' | 'newest' | 'cheapest' | 'expensive' | 'bestselling';
  searchQuery: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  walletBalance: number;
  isLoggedIn: boolean;
}

export interface Banner {
  id: string;
  image: string;
  title: string;
  link: string;
  tag?: string;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'canceled';

export interface Order {
  id: string;
  trackingCode: string;
  customerName: string;
  customerPhone: string;
  address: string;
  items: CartItem[];
  totalPrice: number;
  paymentMethod: 'wallet' | 'online' | 'cash';
  status: OrderStatus;
  createdAt: string;
}

export interface AILogMessage {
  id: string;
  sender: 'user' | 'ai' | 'system';
  text: string;
  timestamp: string;
  actionExecuted?: {
    type: 'price_update' | 'product_added' | 'stock_update' | 'banner_added' | 'crawler_scan' | 'category_discount';
    details: string;
  };
}

export interface CompetitorData {
  id: string;
  productName: string;
  category: string;
  pashaPrice: number;
  competitorPrice: number; // E.g., Torob / Digikala average
  competitorName: string;
  status: 'cheaper' | 'expensive' | 'equal';
  demandTrend: 'high' | 'medium' | 'low';
  suggestedPrice: number;
}

export interface ProductReview {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  isVerifiedPurchase: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  maxDiscount: number; // in Tomans
  minOrderAmount: number; // in Tomans
  isActive: boolean;
  usageCount: number;
}

export interface AILearningMemory {
  id: string;
  key: string;
  value: string;
  category: 'business_rule' | 'pricing_strategy' | 'customer_preference' | 'system_insight';
  createdAt: string;
}

export interface SEOSchemaProduct {
  '@context': string;
  '@type': string;
  name: string;
  image: string[];
  description: string;
  sku: string;
  brand: {
    '@type': string;
    name: string;
  };
  offers: {
    '@type': string;
    priceCurrency: string;
    price: number;
    availability: string;
  };
  aggregateRating?: {
    '@type': string;
    ratingValue: number;
    reviewCount: number;
  };
}

export interface SpinReward {
  id: string;
  title: string;
  type: 'coupon' | 'wallet' | 'points' | 'none';
  value: string;
  code?: string;
  color: string;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  suggestedProducts?: Product[];
  timestamp: string;
}

export interface GatewayConfig {
  id: string;
  name: string;
  provider: 'zarinpal' | 'idpay' | 'nextpay' | 'mellat' | 'saman' | 'parsian' | 'pasargad' | 'card' | 'wallet' | 'cod';
  merchantId: string; // or apiKey or terminalId
  terminalId?: string;
  username?: string;
  password?: string;
  isSandbox: boolean;
  isEnabled: boolean;
  cardNumber?: string;
  accountHolder?: string;
  bankName?: string;
  shebaNumber?: string;
  feePercent?: number;
  description: string;
  logo: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string; // Markdown or rich HTML text
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: string; // e.g. "5 دقیقه"
  image: string;
  tags: string[];
  relatedProductIds?: string[];
  viewsCount: number;
}

export interface DidYouKnowItem {
  id: string;
  slug: string;
  question: string;
  shortAnswer: string;
  fullContent: string;
  category: string;
  iconName?: string;
  relatedProductId?: string;
  keywords: string[];
}

export interface ProgrammaticPage {
  id: string;
  slug: string;
  targetKeyword: string;
  h1Title: string;
  metaDescription: string;
  introContent: string;
  buyingGuide: string;
  categoryFilter?: string;
  maxPriceFilter?: number;
  featuredProductIds?: string[];
  faqs?: { question: string; answer: string }[];
}

export interface ContactSettings {
  phone: string;
  mobile: string;
  whatsapp: string;
  telegram: string;
  instagram: string;
  eitaa: string;
  rubika: string;
  bale: string;
  email: string;
  address: string;
  workingHours: string;
  description?: string;
}




