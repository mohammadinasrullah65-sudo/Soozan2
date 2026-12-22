export type Language = 'en' | 'fa' | 'ps';

export type ActiveSection = 'buyers' | 'producers' | 'admin';

export type CategoryId =
  | 'all'
  | 'carpets'
  | 'embroidery'
  | 'jewelry'
  | 'pottery';

export type ProductStatus = 'pending' | 'approved' | 'rejected';

export type ShippingMethodId = 'dhl_express' | 'air_freight';

export type PaymentMethodId = 'hesabpay' | 'direct_transfer' | 'whatsapp_deposit';

export type PaymentStatus = 'awaiting_payment' | 'paid_verified' | 'payout_settled';

export type ShippingStatus = 'pending_review' | 'packed_kabul' | 'shipped_dhl' | 'delivered';

export interface LocalizedText {
  en: string;
  fa: string;
  ps?: string;
}

export interface Product {
  id: string;
  producerUid?: string;
  artisanName?: string;
  category: Exclude<CategoryId, 'all'>;
  name: LocalizedText;
  origin: LocalizedText;
  material: LocalizedText;
  dimensions: LocalizedText;
  craftNote: LocalizedText;
  fullStory: LocalizedText;
  priceUsd: number;
  stockCount?: number;
  imageUrl: string;
  galleryUrls?: string[];
  availability: LocalizedText;
  status?: ProductStatus;
  createdAtMs?: number;
  isDefaultShowcase?: boolean;
}

export type ContactPlatform =
  | 'whatsapp'
  | 'telegram'
  | 'instagram'
  | 'facebook'
  | 'phone'
  | 'google';

export interface ProducerPrivateContact {
  producerUid: string;
  contactPlatform: ContactPlatform;
  artisanWhatsapp: string;
  wholesaleCostUsd: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutFormData {
  fullName: string;
  email: string;
  whatsapp: string;
  country: string;
  postalAddress: string;
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethodId;
}

export interface OrderItemSnapshot {
  productId: string;
  nameEn: string;
  nameFa: string;
  priceUsd: number;
  quantity: number;
  producerUid: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  buyerUid: string;
  fullName: string;
  email: string;
  whatsapp: string;
  country: string;
  postalAddress: string;
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethodId;
  paymentStatus: PaymentStatus;
  shippingStatus: ShippingStatus;
  trackingCode: string;
  adminNotes: string;
  items: OrderItemSnapshot[];
  subtotalUsd: number;
  shippingUsd: number;
  totalUsd: number;
  createdAtMs: number;
}

export interface StoreSettings {
  managerWhatsapp: string;
  managerEmail: string;
  hesabPayNumber?: string;
  paymentInstructionsEn: string;
  paymentInstructionsFa: string;
}

export interface OrderConfirmation {
  orderNumber: string;
  createdAt: string;
  customer: CheckoutFormData;
  items: CartItem[];
  subtotalUsd: number;
  shippingUsd: number;
  totalUsd: number;
}

export type CustomRequestStatus = 'open' | 'assigned' | 'completed' | 'closed';

export type CustomOfferStatus = 'submitted' | 'selected' | 'declined';

export interface CustomRequest {
  id: string;
  buyerUid: string;
  category: Exclude<CategoryId, 'all'>;
  title: string;
  dimensions: string;
  size: string;
  color: string;
  targetDate: string;
  specifications: string;
  budgetUsd: number;
  destinationCountry: string;
  referenceImageUrl: string;
  status: CustomRequestStatus;
  assignedArtisanName: string;
  createdAtMs: number;
}

export interface CustomRequestContact {
  buyerUid: string;
  buyerName: string;
  buyerWhatsapp: string;
  buyerEmail: string;
}

export interface CustomOffer {
  id: string;
  requestId: string;
  producerUid: string;
  artisanName: string;
  contactPlatform: ContactPlatform;
  artisanContact: string;
  quotedPriceUsd: number;
  estimatedDays: number;
  note: string;
  status: CustomOfferStatus;
  createdAtMs: number;
}

export type ModerationStatus = 'pending' | 'approved' | 'rejected';

export interface CustomerReview {
  id: string;
  authorUid: string;
  reviewerName: string;
  reviewerCountry: string;
  purchasedCraft: string;
  rating: number;
  comment: string;
  status: ModerationStatus;
  createdAtMs: number;
}

export interface PayoutConfirmation {
  id: string;
  authorUid: string;
  artisanName: string;
  artisanLocation: string;
  craftItem: string;
  amountNote: string;
  confirmationMessage: string;
  status: ModerationStatus;
  createdAtMs: number;
}

export interface PayoutConfirmationContact {
  authorUid: string;
  contactPlatform: ContactPlatform;
  artisanContact: string;
}

export type VisitorDeviceType = 'mobile' | 'desktop';

export interface SiteVisitRecord {
  id: string;
  visitorId: string;
  dayKey: string;
  lang: Language;
  deviceType: VisitorDeviceType;
  isStandalone: boolean;
  isNewVisitor: boolean;
  createdAtMs: number;
}

export interface SiteAnalyticsSummary {
  totalVisits: number;
  totalUniqueVisitors: number;
  todayVisits: number;
  todayUniqueVisitors: number;
  mobileVisitsSample: number;
  desktopVisitsSample: number;
  standaloneVisitsSample: number;
  langBreakdownSample: Record<Language, number>;
  recentVisits: SiteVisitRecord[];
  loadedAtMs: number;
}


