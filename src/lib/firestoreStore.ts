import {
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  DEFAULT_HESABPAY_NUMBER,
  DEFAULT_MANAGER_WHATSAPP,
  OperationType,
  db,
  handleFirestoreError,
} from './firebase';
import { PRODUCTS as DEFAULT_PRODUCTS } from '../data/products';
import {
  CategoryId,
  ContactPlatform,
  CustomOffer,
  CustomOfferStatus,
  CustomRequest,
  CustomRequestContact,
  CustomRequestStatus,
  CustomerReview,
  Language,
  ModerationStatus,
  OrderItemSnapshot,
  OrderRecord,
  PaymentMethodId,
  PaymentStatus,
  PayoutConfirmation,
  PayoutConfirmationContact,
  ProducerPrivateContact,
  Product,
  ProductStatus,
  ShippingMethodId,
  ShippingStatus,
  SiteAnalyticsSummary,
  SiteVisitRecord,
  StoreSettings,
  VisitorDeviceType,
} from '../types/store';

const SOCIAL_ID_STORAGE_KEY = 'soozan_social_producer_id_v1';
const GUEST_SUBMISSIONS_KEY = 'soozan_guest_submissions_v1';
const GUEST_OFFER_REQUESTS_KEY = 'soozan_guest_offer_requests_v1';
const GUEST_REVIEWS_KEY = 'soozan_guest_reviews_v1';
const GUEST_PAYOUT_CONFIRMATIONS_KEY = 'soozan_guest_payout_confirmations_v1';
const VISIT_SESSION_LOGGED_KEY = 'soozan_visit_logged_v1';
const FIRST_VISIT_LOGGED_KEY = 'soozan_first_visit_logged_v1';

let visitAttemptedThisLoad = false;

export function getOrCreateSocialProducerId(): string {
  try {
    const existing = localStorage.getItem(SOCIAL_ID_STORAGE_KEY);
    if (existing && /^social_[a-zA-Z0-9_-]{6,64}$/.test(existing)) {
      return existing;
    }
    const generated = `social_${Date.now().toString(36)}_${Math.random()
      .toString(36)
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 8)}`;
    localStorage.setItem(SOCIAL_ID_STORAGE_KEY, generated);
    return generated;
  } catch {
    return `social_${Date.now().toString(36)}_temp01`;
  }
}

export function loadGuestSubmissions(): Product[] {
  try {
    const raw = localStorage.getItem(GUEST_SUBMISSIONS_KEY);
    return raw ? (JSON.parse(raw) as Product[]) : [];
  } catch {
    return [];
  }
}

export function saveGuestSubmission(product: Product): Product[] {
  const existing = loadGuestSubmissions().filter((p) => p.id !== product.id);
  const next = [product, ...existing].slice(0, 20);
  try {
    localStorage.setItem(GUEST_SUBMISSIONS_KEY, JSON.stringify(next));
  } catch {
    // Strip large inline base64 previews from older entries if localStorage quota is full
    const compact = next.map((item, idx) =>
      idx > 0
        ? {
            ...item,
            imageUrl: item.imageUrl.startsWith('data:') ? '' : item.imageUrl,
            ...(item.galleryUrls
              ? { galleryUrls: item.galleryUrls.filter((u) => !u.startsWith('data:')) }
              : {}),
          }
        : item
    );
    try {
      localStorage.setItem(GUEST_SUBMISSIONS_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota issues
    }
  }
  return next;
}

export function loadGuestReviews(): CustomerReview[] {
  try {
    const raw = localStorage.getItem(GUEST_REVIEWS_KEY);
    return raw ? (JSON.parse(raw) as CustomerReview[]) : [];
  } catch {
    return [];
  }
}

export function saveGuestReview(review: CustomerReview): CustomerReview[] {
  const existing = loadGuestReviews().filter((r) => r.id !== review.id);
  const next = [review, ...existing].slice(0, 15);
  try {
    localStorage.setItem(GUEST_REVIEWS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues
  }
  return next;
}

export function loadGuestPayoutConfirmations(): PayoutConfirmation[] {
  try {
    const raw = localStorage.getItem(GUEST_PAYOUT_CONFIRMATIONS_KEY);
    return raw ? (JSON.parse(raw) as PayoutConfirmation[]) : [];
  } catch {
    return [];
  }
}

export function saveGuestPayoutConfirmation(item: PayoutConfirmation): PayoutConfirmation[] {
  const existing = loadGuestPayoutConfirmations().filter((p) => p.id !== item.id);
  const next = [item, ...existing].slice(0, 15);
  try {
    localStorage.setItem(GUEST_PAYOUT_CONFIRMATIONS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues
  }
  return next;
}

export function loadGuestOfferRequestIds(): string[] {
  try {
    const raw = localStorage.getItem(GUEST_OFFER_REQUESTS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function saveGuestOfferRequestId(requestId: string): string[] {
  const existing = loadGuestOfferRequestIds().filter((id) => id !== requestId);
  const next = [requestId, ...existing];
  try {
    localStorage.setItem(GUEST_OFFER_REQUESTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues
  }
  return next;
}


export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  managerWhatsapp: DEFAULT_MANAGER_WHATSAPP,
  managerEmail: ADMIN_EMAIL,
  hesabPayNumber: DEFAULT_HESABPAY_NUMBER,
  paymentInstructionsEn:
    'All payments and international dispatches are coordinated directly by the Soozan Manager (+93764961324). You can pay via HesabPay (0764961324), direct WhatsApp coordination, or international bank wire / remittance. Step-by-step instructions are shown below for each option.',
  paymentInstructionsFa:
    'تمامی پرداخت‌ها و هماهنگی ارسال بین‌المللی مستقیماً توسط مدیر فروشگاه سوزن (+93764961324) انجام می‌شود. می‌توانید از طریق حساب پی (۰۷۶۴۹۶۱۳۲۴)، هماهنگی مستقیم در واتساپ یا حواله بانکی/صرافی بین‌المللی پرداخت کنید. راهنمای کامل هر روش در پایین نمایش داده می‌شود.',
};

export function sanitizeDocId(prefix: string): string {
  const randomPart = Math.random().toString(36).replace(/[^a-z0-9]/g, '').slice(0, 8);
  return `${prefix}_${Date.now()}_${randomPart || 'item'}`;
}

export function compressImageFile(file: File, maxDimension = 900, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const MAX_GALLERY_PHOTOS = 4;
export const MAX_GALLERY_IMAGE_CHARS = 155000;

export function sanitizeGalleryUrls(urls?: unknown): string[] {
  if (!Array.isArray(urls)) return [];
  const cleaned: string[] = [];
  for (const item of urls) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (trimmed.length >= 5 && trimmed.length <= MAX_GALLERY_IMAGE_CHARS) {
      cleaned.push(trimmed);
      if (cleaned.length >= MAX_GALLERY_PHOTOS) break;
    }
  }
  return cleaned;
}

export function mapFirestoreProduct(id: string, data: Record<string, unknown>): Product {
  const createdAtVal = data.createdAt;
  let createdAtMs = Date.now();
  if (createdAtVal instanceof Timestamp) {
    createdAtMs = createdAtVal.toMillis();
  }
  const galleryUrls = sanitizeGalleryUrls(data.galleryUrls);

  return {
    id,
    producerUid: String(data.producerUid ?? ''),
    artisanName: String(data.artisanName ?? 'Soozan Guild'),
    category: (data.category as Exclude<CategoryId, 'all'>) ?? 'carpets',
    name: {
      en: String(data.nameEn ?? ''),
      fa: String(data.nameFa ?? ''),
    },
    origin: {
      en: String(data.originEn ?? ''),
      fa: String(data.originFa ?? ''),
    },
    material: {
      en: String(data.materialEn ?? ''),
      fa: String(data.materialFa ?? ''),
    },
    dimensions: {
      en: String(data.dimensionsEn ?? ''),
      fa: String(data.dimensionsFa ?? ''),
    },
    craftNote: {
      en: String(data.craftNoteEn ?? ''),
      fa: String(data.craftNoteFa ?? ''),
    },
    fullStory: {
      en: String(data.fullStoryEn ?? ''),
      fa: String(data.fullStoryFa ?? ''),
    },
    availability: {
      en: String(data.availabilityEn ?? 'Ready for Dispatch'),
      fa: String(data.availabilityFa ?? 'آماده ارسال'),
    },
    priceUsd: Number(data.priceUsd ?? 0),
    stockCount: Number(data.stockCount ?? 1),
    imageUrl: String(data.imageUrl ?? ''),
    ...(galleryUrls.length > 0 ? { galleryUrls } : {}),
    status: (data.status as ProductStatus) ?? 'approved',
    createdAtMs,
  };
}

export function mapFirestoreOrder(id: string, data: Record<string, unknown>): OrderRecord {
  const createdAtVal = data.createdAt;
  let createdAtMs = Date.now();
  if (createdAtVal instanceof Timestamp) {
    createdAtMs = createdAtVal.toMillis();
  }

  const rawItems = Array.isArray(data.items) ? (data.items as OrderItemSnapshot[]) : [];

  return {
    id,
    orderNumber: String(data.orderNumber ?? ''),
    buyerUid: String(data.buyerUid ?? ''),
    fullName: String(data.fullName ?? ''),
    email: String(data.email ?? ''),
    whatsapp: String(data.whatsapp ?? ''),
    country: String(data.country ?? ''),
    postalAddress: String(data.postalAddress ?? ''),
    shippingMethod: (data.shippingMethod as ShippingMethodId) ?? 'dhl_express',
    paymentMethod: (data.paymentMethod as PaymentMethodId) ?? 'whatsapp_deposit',
    paymentStatus: (data.paymentStatus as PaymentStatus) ?? 'awaiting_payment',
    shippingStatus: (data.shippingStatus as ShippingStatus) ?? 'pending_review',
    trackingCode: String(data.trackingCode ?? ''),
    adminNotes: String(data.adminNotes ?? ''),
    items: rawItems,
    subtotalUsd: Number(data.subtotalUsd ?? 0),
    shippingUsd: Number(data.shippingUsd ?? 0),
    totalUsd: Number(data.totalUsd ?? 0),
    createdAtMs,
  };
}

export interface ProductWriteInput {
  producerUid: string;
  artisanName: string;
  contactPlatform: ContactPlatform;
  artisanWhatsapp: string;
  wholesaleCostUsd: number;
  category: Exclude<CategoryId, 'all'>;
  nameEn: string;
  nameFa: string;
  originEn: string;
  originFa: string;
  materialEn: string;
  materialFa: string;
  dimensionsEn: string;
  dimensionsFa: string;
  craftNoteEn: string;
  craftNoteFa: string;
  fullStoryEn: string;
  fullStoryFa: string;
  availabilityEn: string;
  availabilityFa: string;
  priceUsd: number;
  stockCount: number;
  imageUrl: string;
  galleryUrls?: string[];
  status: ProductStatus;
}

export async function createProductWithContact(
  productId: string,
  input: ProductWriteInput
): Promise<void> {
  const productPath = `products/${productId}`;
  const cleanedGallery = sanitizeGalleryUrls(input.galleryUrls);
  try {
    await setDoc(doc(db, 'products', productId), {
      producerUid: input.producerUid.slice(0, 128),
      artisanName: input.artisanName.trim().slice(0, 120),
      category: input.category,
      nameEn: input.nameEn.trim().slice(0, 160),
      nameFa: input.nameFa.trim().slice(0, 160),
      originEn: input.originEn.trim().slice(0, 120),
      originFa: input.originFa.trim().slice(0, 120),
      materialEn: input.materialEn.trim().slice(0, 220),
      materialFa: input.materialFa.trim().slice(0, 220),
      dimensionsEn: input.dimensionsEn.trim().slice(0, 120),
      dimensionsFa: input.dimensionsFa.trim().slice(0, 120),
      craftNoteEn: input.craftNoteEn.trim().slice(0, 500),
      craftNoteFa: input.craftNoteFa.trim().slice(0, 500),
      fullStoryEn: input.fullStoryEn.trim().slice(0, 1500),
      fullStoryFa: input.fullStoryFa.trim().slice(0, 1500),
      availabilityEn: input.availabilityEn.trim().slice(0, 80),
      availabilityFa: input.availabilityFa.trim().slice(0, 80),
      priceUsd: Math.max(1, Math.min(100000, Number(input.priceUsd))),
      stockCount: Math.max(0, Math.min(10000, Math.round(Number(input.stockCount)))),
      imageUrl: input.imageUrl.trim().slice(0, 350000),
      ...(cleanedGallery.length > 0 ? { galleryUrls: cleanedGallery } : {}),
      status: input.status,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, productPath);
  }

  const contactPath = `products/${productId}/private/contact`;
  try {
    await setDoc(doc(db, 'products', productId, 'private', 'contact'), {
      producerUid: input.producerUid.slice(0, 128),
      contactPlatform: input.contactPlatform,
      artisanWhatsapp: input.artisanWhatsapp.trim().slice(0, 80),
      wholesaleCostUsd: Math.max(0, Math.min(100000, Number(input.wholesaleCostUsd))),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, contactPath);
  }
}

export async function updateProductListing(
  productId: string,
  updates: Partial<{
    artisanName: string;
    category: Exclude<CategoryId, 'all'>;
    nameEn: string;
    nameFa: string;
    originEn: string;
    originFa: string;
    materialEn: string;
    materialFa: string;
    dimensionsEn: string;
    dimensionsFa: string;
    craftNoteEn: string;
    craftNoteFa: string;
    fullStoryEn: string;
    fullStoryFa: string;
    availabilityEn: string;
    availabilityFa: string;
    priceUsd: number;
    stockCount: number;
    imageUrl: string;
    galleryUrls: string[];
    status: ProductStatus;
  }>
): Promise<void> {
  const path = `products/${productId}`;
  const payload: Record<string, unknown> = {
    ...updates,
    updatedAt: serverTimestamp(),
  };
  if ('galleryUrls' in updates) {
    payload.galleryUrls = sanitizeGalleryUrls(updates.galleryUrls);
  }
  try {
    await updateDoc(doc(db, 'products', productId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteProductListing(productId: string, isAdminUser: boolean): Promise<void> {
  if (isAdminUser) {
    try {
      await deleteDoc(doc(db, 'products', productId, 'private', 'contact'));
    } catch {
      // Contact doc might not exist for seeded items; continue deleting parent product
    }
  }

  const path = `products/${productId}`;
  try {
    await deleteDoc(doc(db, 'products', productId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function getPrivateProducerContact(
  productId: string
): Promise<ProducerPrivateContact | null> {
  const path = `products/${productId}/private/contact`;
  try {
    const snap = await getDoc(doc(db, 'products', productId, 'private', 'contact'));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      producerUid: String(d.producerUid ?? ''),
      contactPlatform: (d.contactPlatform as ContactPlatform) ?? 'whatsapp',
      artisanWhatsapp: String(d.artisanWhatsapp ?? ''),
      wholesaleCostUsd: Number(d.wholesaleCostUsd ?? 0),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function seedInitialShowcaseProducts(adminUid: string): Promise<void> {
  const productsCol = collection(db, 'products');
  try {
    const existingSnap = await getDocs(productsCol);
    if (!existingSnap.empty) return;

    for (const p of DEFAULT_PRODUCTS) {
      const safeId = p.id.replace(/[^a-zA-Z0-9_-]/g, '_');
      await createProductWithContact(safeId, {
        producerUid: adminUid,
        artisanName: p.artisanName ?? 'Soozan Heritage Guild',
        contactPlatform: 'whatsapp',
        artisanWhatsapp: DEFAULT_MANAGER_WHATSAPP,
        wholesaleCostUsd: Math.round(p.priceUsd * 0.78),
        category: p.category,
        nameEn: p.name.en,
        nameFa: p.name.fa,
        originEn: p.origin.en,
        originFa: p.origin.fa,
        materialEn: p.material.en,
        materialFa: p.material.fa,
        dimensionsEn: p.dimensions.en,
        dimensionsFa: p.dimensions.fa,
        craftNoteEn: p.craftNote.en,
        craftNoteFa: p.craftNote.fa,
        fullStoryEn: p.fullStory.en,
        fullStoryFa: p.fullStory.fa,
        availabilityEn: p.availability.en,
        availabilityFa: p.availability.fa,
        priceUsd: p.priceUsd,
        stockCount: p.stockCount ?? 3,
        imageUrl: p.imageUrl,
        status: 'approved',
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'products');
  }
}

export async function createOrderRecord(params: {
  orderNumber: string;
  buyerUid: string;
  fullName: string;
  email: string;
  whatsapp: string;
  country: string;
  postalAddress: string;
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethodId;
  items: OrderItemSnapshot[];
  subtotalUsd: number;
  shippingUsd: number;
  totalUsd: number;
}): Promise<string> {
  const orderId = sanitizeDocId('ord');
  const path = `orders/${orderId}`;
  try {
    await setDoc(doc(db, 'orders', orderId), {
      orderNumber: params.orderNumber,
      buyerUid: params.buyerUid.slice(0, 128),
      fullName: params.fullName.trim().slice(0, 120),
      email: params.email.trim().slice(0, 160),
      whatsapp: params.whatsapp.trim().slice(0, 32),
      country: params.country.trim().slice(0, 100),
      postalAddress: params.postalAddress.trim().slice(0, 500),
      shippingMethod: params.shippingMethod,
      paymentMethod: params.paymentMethod,
      paymentStatus: 'awaiting_payment',
      shippingStatus: 'pending_review',
      trackingCode: '',
      adminNotes: '',
      items: params.items.slice(0, 30),
      subtotalUsd: Number(params.subtotalUsd),
      shippingUsd: Number(params.shippingUsd),
      totalUsd: Number(params.totalUsd),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return orderId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateOrderAdmin(
  orderId: string,
  updates: {
    paymentStatus: PaymentStatus;
    shippingStatus: ShippingStatus;
    shippingUsd: number;
    totalUsd: number;
    trackingCode: string;
    adminNotes: string;
  }
): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      paymentStatus: updates.paymentStatus,
      shippingStatus: updates.shippingStatus,
      shippingUsd: Math.max(0, Math.min(10000, Number(updates.shippingUsd) || 0)),
      totalUsd: Math.max(0, Math.min(510000, Number(updates.totalUsd) || 0)),
      trackingCode: updates.trackingCode.trim().slice(0, 80),
      adminNotes: updates.adminNotes.trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteOrderAdmin(orderId: string): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await deleteDoc(doc(db, 'orders', orderId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveStoreSettingsAdmin(settings: StoreSettings): Promise<void> {
  const path = 'storeSettings/main';
  try {
    const hesabPayNumber = (settings.hesabPayNumber ?? DEFAULT_HESABPAY_NUMBER).trim().slice(0, 32);
    await setDoc(doc(db, 'storeSettings', 'main'), {
      managerWhatsapp: settings.managerWhatsapp.trim().slice(0, 32),
      managerEmail: settings.managerEmail.trim().slice(0, 160),
      ...(hesabPayNumber.length >= 6 ? { hesabPayNumber } : {}),
      paymentInstructionsEn: settings.paymentInstructionsEn.trim().slice(0, 600),
      paymentInstructionsFa: settings.paymentInstructionsFa.trim().slice(0, 600),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function mapFirestoreCustomRequest(
  id: string,
  data: Record<string, unknown>
): CustomRequest {
  const createdAtVal = data.createdAt;
  let createdAtMs = Date.now();
  if (createdAtVal instanceof Timestamp) {
    createdAtMs = createdAtVal.toMillis();
  }

  return {
    id,
    buyerUid: String(data.buyerUid ?? ''),
    category: (data.category as Exclude<CategoryId, 'all'>) ?? 'carpets',
    title: String(data.title ?? ''),
    dimensions: String(data.dimensions ?? ''),
    size: String(data.size ?? ''),
    color: String(data.color ?? ''),
    targetDate: String(data.targetDate ?? ''),
    specifications: String(data.specifications ?? ''),
    budgetUsd: Number(data.budgetUsd ?? 0),
    destinationCountry: String(data.destinationCountry ?? ''),
    referenceImageUrl: String(data.referenceImageUrl ?? ''),
    status: (data.status as CustomRequestStatus) ?? 'open',
    assignedArtisanName: String(data.assignedArtisanName ?? ''),
    createdAtMs,
  };
}

export function mapFirestoreCustomOffer(
  requestId: string,
  id: string,
  data: Record<string, unknown>
): CustomOffer {
  const createdAtVal = data.createdAt;
  let createdAtMs = Date.now();
  if (createdAtVal instanceof Timestamp) {
    createdAtMs = createdAtVal.toMillis();
  }

  return {
    id,
    requestId,
    producerUid: String(data.producerUid ?? ''),
    artisanName: String(data.artisanName ?? ''),
    contactPlatform: (data.contactPlatform as ContactPlatform) ?? 'whatsapp',
    artisanContact: String(data.artisanContact ?? ''),
    quotedPriceUsd: Number(data.quotedPriceUsd ?? 0),
    estimatedDays: Number(data.estimatedDays ?? 14),
    note: String(data.note ?? ''),
    status: (data.status as CustomOfferStatus) ?? 'submitted',
    createdAtMs,
  };
}

export async function createCustomRequestWithContact(params: {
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
  buyerName: string;
  buyerWhatsapp: string;
  buyerEmail: string;
}): Promise<string> {
  const requestId = sanitizeDocId('req');
  const reqPath = `customRequests/${requestId}`;
  try {
    await setDoc(doc(db, 'customRequests', requestId), {
      buyerUid: params.buyerUid.slice(0, 128),
      category: params.category,
      title: params.title.trim().slice(0, 180),
      dimensions: params.dimensions.trim().slice(0, 120),
      size: params.size.trim().slice(0, 120),
      color: params.color.trim().slice(0, 120),
      targetDate: params.targetDate.trim().slice(0, 80),
      specifications: params.specifications.trim().slice(0, 1500),
      budgetUsd: Math.max(1, Math.min(250000, Number(params.budgetUsd))),
      destinationCountry: params.destinationCountry.trim().slice(0, 100),
      referenceImageUrl: params.referenceImageUrl.trim().slice(0, 350000),
      status: 'open',
      assignedArtisanName: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, reqPath);
  }

  const contactPath = `customRequests/${requestId}/private/contact`;
  try {
    await setDoc(doc(db, 'customRequests', requestId, 'private', 'contact'), {
      buyerUid: params.buyerUid.slice(0, 128),
      buyerName: params.buyerName.trim().slice(0, 120),
      buyerWhatsapp: params.buyerWhatsapp.trim().slice(0, 40),
      buyerEmail: params.buyerEmail.trim().slice(0, 160),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, contactPath);
  }

  return requestId;
}

export async function getCustomRequestContact(
  requestId: string
): Promise<CustomRequestContact | null> {
  const path = `customRequests/${requestId}/private/contact`;
  try {
    const snap = await getDoc(doc(db, 'customRequests', requestId, 'private', 'contact'));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      buyerUid: String(d.buyerUid ?? ''),
      buyerName: String(d.buyerName ?? ''),
      buyerWhatsapp: String(d.buyerWhatsapp ?? ''),
      buyerEmail: String(d.buyerEmail ?? ''),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function claimCustomRequestWithOffer(
  requestId: string,
  params: {
    producerUid: string;
    artisanName: string;
    contactPlatform: ContactPlatform;
    artisanContact: string;
    quotedPriceUsd: number;
    estimatedDays: number;
    note: string;
  }
): Promise<string> {
  const offerId = sanitizeDocId('offer');
  const path = `customRequests/${requestId}`;
  try {
    const batch = writeBatch(db);
    const offerRef = doc(db, 'customRequests', requestId, 'offers', offerId);
    const requestRef = doc(db, 'customRequests', requestId);

    batch.set(offerRef, {
      producerUid: params.producerUid.slice(0, 128),
      artisanName: params.artisanName.trim().slice(0, 120),
      contactPlatform: params.contactPlatform,
      artisanContact: params.artisanContact.trim().slice(0, 80),
      quotedPriceUsd: Math.max(1, Math.min(250000, Number(params.quotedPriceUsd))),
      estimatedDays: Math.max(1, Math.min(730, Math.round(Number(params.estimatedDays)))),
      note: params.note.trim().slice(0, 800),
      status: 'selected',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    batch.update(requestRef, {
      status: 'assigned',
      assignedArtisanName: params.artisanName.trim().slice(0, 120),
      updatedAt: serverTimestamp(),
    });

    await batch.commit();
    return offerId;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function listCustomOffersAdmin(requestId: string): Promise<CustomOffer[]> {
  const path = `customRequests/${requestId}/offers`;
  try {
    const snap = await getDocs(collection(db, 'customRequests', requestId, 'offers'));
    return snap.docs
      .map((d) => mapFirestoreCustomOffer(requestId, d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function assignCustomRequestAdmin(
  requestId: string,
  selectedOfferId: string,
  selectedArtisanName: string,
  allOfferIds: string[]
): Promise<void> {
  const reqPath = `customRequests/${requestId}`;
  try {
    await updateDoc(doc(db, 'customRequests', requestId), {
      status: 'assigned',
      assignedArtisanName: selectedArtisanName.trim().slice(0, 120),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, reqPath);
  }

  for (const offerId of allOfferIds) {
    const offerPath = `customRequests/${requestId}/offers/${offerId}`;
    try {
      await updateDoc(doc(db, 'customRequests', requestId, 'offers', offerId), {
        status: offerId === selectedOfferId ? 'selected' : 'declined',
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, offerPath);
    }
  }
}

export async function updateCustomRequestStatusAdmin(
  requestId: string,
  status: CustomRequestStatus,
  assignedArtisanName: string
): Promise<void> {
  const path = `customRequests/${requestId}`;
  try {
    await updateDoc(doc(db, 'customRequests', requestId), {
      status,
      assignedArtisanName: assignedArtisanName.trim().slice(0, 120),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCustomRequestAdmin(requestId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'customRequests', requestId, 'private', 'contact'));
  } catch {
    // Contact doc may not exist
  }

  try {
    const offersSnap = await getDocs(collection(db, 'customRequests', requestId, 'offers'));
    for (const offerDoc of offersSnap.docs) {
      await deleteDoc(offerDoc.ref);
    }
  } catch {
    // Offers may be empty
  }

  const path = `customRequests/${requestId}`;
  try {
    await deleteDoc(doc(db, 'customRequests', requestId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function mapFirestoreReview(id: string, data: Record<string, unknown>): CustomerReview {
  const createdAtVal = data.createdAt;
  let createdAtMs = Date.now();
  if (createdAtVal instanceof Timestamp) {
    createdAtMs = createdAtVal.toMillis();
  }

  return {
    id,
    authorUid: String(data.authorUid ?? ''),
    reviewerName: String(data.reviewerName ?? ''),
    reviewerCountry: String(data.reviewerCountry ?? ''),
    purchasedCraft: String(data.purchasedCraft ?? ''),
    rating: Math.max(1, Math.min(5, Number(data.rating ?? 5))),
    comment: String(data.comment ?? ''),
    status: (data.status as ModerationStatus) ?? 'pending',
    createdAtMs,
  };
}

export async function createCustomerReview(params: {
  authorUid: string;
  reviewerName: string;
  reviewerCountry: string;
  purchasedCraft: string;
  rating: number;
  comment: string;
  status?: ModerationStatus;
}): Promise<string> {
  const reviewId = sanitizeDocId('rev');
  const path = `reviews/${reviewId}`;
  try {
    await setDoc(doc(db, 'reviews', reviewId), {
      authorUid: params.authorUid.slice(0, 128),
      reviewerName: params.reviewerName.trim().slice(0, 100),
      reviewerCountry: params.reviewerCountry.trim().slice(0, 80),
      purchasedCraft: params.purchasedCraft.trim().slice(0, 120),
      rating: Math.max(1, Math.min(5, Math.round(Number(params.rating) || 5))),
      comment: params.comment.trim().slice(0, 1000),
      status: params.status ?? 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return reviewId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateReviewAdmin(
  reviewId: string,
  updates: { status: ModerationStatus; rating?: number; comment?: string }
): Promise<void> {
  const path = `reviews/${reviewId}`;
  try {
    const payload: Record<string, unknown> = {
      status: updates.status,
      updatedAt: serverTimestamp(),
    };
    if (typeof updates.rating === 'number') {
      payload.rating = Math.max(1, Math.min(5, Math.round(updates.rating)));
    }
    if (typeof updates.comment === 'string') {
      payload.comment = updates.comment.trim().slice(0, 1000);
    }
    await updateDoc(doc(db, 'reviews', reviewId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteReviewAdmin(reviewId: string): Promise<void> {
  const path = `reviews/${reviewId}`;
  try {
    await deleteDoc(doc(db, 'reviews', reviewId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function mapFirestorePayoutConfirmation(
  id: string,
  data: Record<string, unknown>
): PayoutConfirmation {
  const createdAtVal = data.createdAt;
  let createdAtMs = Date.now();
  if (createdAtVal instanceof Timestamp) {
    createdAtMs = createdAtVal.toMillis();
  }

  return {
    id,
    authorUid: String(data.authorUid ?? ''),
    artisanName: String(data.artisanName ?? ''),
    artisanLocation: String(data.artisanLocation ?? ''),
    craftItem: String(data.craftItem ?? ''),
    amountNote: String(data.amountNote ?? ''),
    confirmationMessage: String(data.confirmationMessage ?? ''),
    status: (data.status as ModerationStatus) ?? 'pending',
    createdAtMs,
  };
}

export async function createPayoutConfirmationWithContact(params: {
  authorUid: string;
  artisanName: string;
  artisanLocation: string;
  craftItem: string;
  amountNote: string;
  confirmationMessage: string;
  contactPlatform: ContactPlatform;
  artisanContact: string;
  status?: ModerationStatus;
}): Promise<string> {
  const confId = sanitizeDocId('pay');
  const path = `payoutConfirmations/${confId}`;
  try {
    await setDoc(doc(db, 'payoutConfirmations', confId), {
      authorUid: params.authorUid.slice(0, 128),
      artisanName: params.artisanName.trim().slice(0, 120),
      artisanLocation: params.artisanLocation.trim().slice(0, 100),
      craftItem: params.craftItem.trim().slice(0, 120),
      amountNote: params.amountNote.trim().slice(0, 80),
      confirmationMessage: params.confirmationMessage.trim().slice(0, 1000),
      status: params.status ?? 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  const contactPath = `payoutConfirmations/${confId}/private/contact`;
  try {
    await setDoc(doc(db, 'payoutConfirmations', confId, 'private', 'contact'), {
      authorUid: params.authorUid.slice(0, 128),
      contactPlatform: params.contactPlatform,
      artisanContact: params.artisanContact.trim().slice(0, 80),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, contactPath);
  }

  return confId;
}

export async function getPayoutConfirmationContact(
  confirmationId: string
): Promise<PayoutConfirmationContact | null> {
  const path = `payoutConfirmations/${confirmationId}/private/contact`;
  try {
    const snap = await getDoc(
      doc(db, 'payoutConfirmations', confirmationId, 'private', 'contact')
    );
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      authorUid: String(d.authorUid ?? ''),
      contactPlatform: (d.contactPlatform as ContactPlatform) ?? 'whatsapp',
      artisanContact: String(d.artisanContact ?? ''),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function updatePayoutConfirmationAdmin(
  confirmationId: string,
  updates: { status: ModerationStatus; confirmationMessage?: string; amountNote?: string }
): Promise<void> {
  const path = `payoutConfirmations/${confirmationId}`;
  try {
    const payload: Record<string, unknown> = {
      status: updates.status,
      updatedAt: serverTimestamp(),
    };
    if (typeof updates.confirmationMessage === 'string') {
      payload.confirmationMessage = updates.confirmationMessage.trim().slice(0, 1000);
    }
    if (typeof updates.amountNote === 'string') {
      payload.amountNote = updates.amountNote.trim().slice(0, 80);
    }
    await updateDoc(doc(db, 'payoutConfirmations', confirmationId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deletePayoutConfirmationAdmin(confirmationId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'payoutConfirmations', confirmationId, 'private', 'contact'));
  } catch {
    // Contact doc may not exist
  }

  const path = `payoutConfirmations/${confirmationId}`;
  try {
    await deleteDoc(doc(db, 'payoutConfirmations', confirmationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function getUtcDayKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

function detectDeviceType(): VisitorDeviceType {
  if (typeof window === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  const isMobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  return isMobileUa || window.innerWidth < 768 ? 'mobile' : 'desktop';
}

function detectStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  const navStandalone = Boolean((window.navigator as { standalone?: boolean }).standalone);
  return (
    navStandalone ||
    (typeof window.matchMedia === 'function' &&
      window.matchMedia('(display-mode: standalone)').matches)
  );
}

export async function recordSiteVisitOncePerSession(params: {
  visitorUid?: string | null;
  lang: Language;
}): Promise<void> {
  if (visitAttemptedThisLoad) return;

  try {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem(VISIT_SESSION_LOGGED_KEY) === '1') {
      visitAttemptedThisLoad = true;
      return;
    }
  } catch {
    // Ignore sessionStorage restrictions
  }

  visitAttemptedThisLoad = true;
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(VISIT_SESSION_LOGGED_KEY, '1');
    }
  } catch {
    // Ignore sessionStorage write errors
  }

  let isNewVisitor = false;
  try {
    isNewVisitor = localStorage.getItem(FIRST_VISIT_LOGGED_KEY) !== '1';
  } catch {
    isNewVisitor = false;
  }

  const visitId = sanitizeDocId('vis');
  const visitorId =
    params.visitorUid && params.visitorUid.trim().length >= 4
      ? params.visitorUid.trim().slice(0, 128)
      : getOrCreateSocialProducerId();

  try {
    await setDoc(doc(db, 'siteVisits', visitId), {
      visitorId,
      dayKey: getUtcDayKey(),
      lang: params.lang,
      deviceType: detectDeviceType(),
      isStandalone: detectStandaloneMode(),
      isNewVisitor,
      createdAt: serverTimestamp(),
    });
    try {
      localStorage.setItem(FIRST_VISIT_LOGGED_KEY, '1');
    } catch {
      // Ignore localStorage quota/restriction errors
    }
  } catch {
    // Never interrupt storefront experience if visitor analytics write is blocked or offline
  }
}

function mapFirestoreSiteVisit(id: string, data: Record<string, unknown>): SiteVisitRecord {
  const createdAtVal = data.createdAt;
  let createdAtMs = Date.now();
  if (createdAtVal instanceof Timestamp) {
    createdAtMs = createdAtVal.toMillis();
  }

  const rawLang = String(data.lang ?? 'en');
  const lang: Language = rawLang === 'fa' || rawLang === 'ps' ? rawLang : 'en';
  const rawDevice = String(data.deviceType ?? 'desktop');
  const deviceType: VisitorDeviceType = rawDevice === 'mobile' ? 'mobile' : 'desktop';

  return {
    id,
    visitorId: String(data.visitorId ?? ''),
    dayKey: String(data.dayKey ?? ''),
    lang,
    deviceType,
    isStandalone: Boolean(data.isStandalone),
    isNewVisitor: Boolean(data.isNewVisitor),
    createdAtMs,
  };
}

export async function fetchSiteAnalyticsAdmin(): Promise<SiteAnalyticsSummary> {
  const todayKey = getUtcDayKey();
  try {
    const visitsCol = collection(db, 'siteVisits');
    const [totalCountSnap, uniqueCountSnap, todayCountSnap, recentSnap] = await Promise.all([
      getCountFromServer(visitsCol),
      getCountFromServer(query(visitsCol, where('isNewVisitor', '==', true))),
      getCountFromServer(query(visitsCol, where('dayKey', '==', todayKey))),
      getDocs(query(visitsCol, orderBy('createdAt', 'desc'), limit(250))),
    ]);

    const sampledVisits = recentSnap.docs.map((d) =>
      mapFirestoreSiteVisit(d.id, d.data() as Record<string, unknown>)
    );

    const todayVisitorIds = new Set<string>();
    const langBreakdownSample: Record<Language, number> = { fa: 0, ps: 0, en: 0 };
    let mobileVisitsSample = 0;
    let desktopVisitsSample = 0;
    let standaloneVisitsSample = 0;

    for (const visit of sampledVisits) {
      if (visit.dayKey === todayKey && visit.visitorId) {
        todayVisitorIds.add(visit.visitorId);
      }
      langBreakdownSample[visit.lang] += 1;
      if (visit.deviceType === 'mobile') {
        mobileVisitsSample += 1;
      } else {
        desktopVisitsSample += 1;
      }
      if (visit.isStandalone) {
        standaloneVisitsSample += 1;
      }
    }

    return {
      totalVisits: totalCountSnap.data().count,
      totalUniqueVisitors: uniqueCountSnap.data().count,
      todayVisits: todayCountSnap.data().count,
      todayUniqueVisitors: todayVisitorIds.size,
      mobileVisitsSample,
      desktopVisitsSample,
      standaloneVisitsSample,
      langBreakdownSample,
      recentVisits: sampledVisits.slice(0, 25),
      loadedAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'siteVisits');
  }
}



