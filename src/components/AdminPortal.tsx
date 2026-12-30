import { ChangeEvent, FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Check,
  Database,
  DollarSign,
  Eye,
  Globe,
  HandHeart,
  ImagePlus,
  MessageCircle,
  Monitor,
  PackageCheck,
  Plus,
  RefreshCw,
  Save,
  Shield,
  Smartphone,
  Star,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { StoreCopy } from '../data/translations';
import { DEFAULT_HESABPAY_NUMBER } from '../lib/firebase';
import { getLocalizedText, isRtlLanguage } from '../lib/i18n';
import {
  assignCustomRequestAdmin,
  compressImageFile,
  createProductWithContact,
  deleteCustomRequestAdmin,
  deleteOrderAdmin,
  deletePayoutConfirmationAdmin,
  deleteProductListing,
  deleteReviewAdmin,
  fetchSiteAnalyticsAdmin,
  getCustomRequestContact,
  getPayoutConfirmationContact,
  getPrivateProducerContact,
  listCustomOffersAdmin,
  MAX_GALLERY_IMAGE_CHARS,
  MAX_GALLERY_PHOTOS,
  sanitizeDocId,
  saveStoreSettingsAdmin,
  seedInitialShowcaseProducts,
  updateCustomRequestStatusAdmin,
  updateOrderAdmin,
  updatePayoutConfirmationAdmin,
  updateProductListing,
  updateReviewAdmin,
} from '../lib/firestoreStore';
import {
  CategoryId,
  CustomOffer,
  CustomRequest,
  CustomRequestContact,
  CustomRequestStatus,
  CustomerReview,
  Language,
  OrderRecord,
  PaymentStatus,
  PayoutConfirmation,
  PayoutConfirmationContact,
  ProducerPrivateContact,
  Product,
  ShippingStatus,
  SiteAnalyticsSummary,
  StoreSettings,
} from '../types/store';

export type AdminTab = 'orders' | 'catalog' | 'customRequests' | 'trust' | 'analytics' | 'settings';
export type CatalogStatusFilter = 'all' | 'pending' | 'approved' | 'rejected';

interface AdminPortalProps {
  lang: Language;
  copy: StoreCopy;
  adminUid: string;
  products: Product[];
  orders: OrderRecord[];
  customRequests: CustomRequest[];
  reviews: CustomerReview[];
  payoutConfirmations: PayoutConfirmation[];
  storeSettings: StoreSettings;
  hasFirestoreProducts: boolean;
  initialTab?: AdminTab;
  initialCatalogFilter?: CatalogStatusFilter;
  navigationKey?: number;
}

export function AdminPortal({
  lang,
  copy,
  adminUid,
  products,
  orders,
  customRequests,
  reviews,
  payoutConfirmations,
  storeSettings,
  hasFirestoreProducts,
  initialTab = 'orders',
  initialCatalogFilter = 'all',
  navigationKey = 0,
}: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [catalogFilter, setCatalogFilter] = useState<CatalogStatusFilter>(initialCatalogFilter);

  useEffect(() => {
    setActiveTab(initialTab);
    setCatalogFilter(initialCatalogFilter);
  }, [initialTab, initialCatalogFilter, navigationKey]);
  const [privateContacts, setPrivateContacts] = useState<Record<string, ProducerPrivateContact | null>>({});
  const [payoutContacts, setPayoutContacts] = useState<
    Record<string, PayoutConfirmationContact | null>
  >({});
  const [requestContacts, setRequestContacts] = useState<Record<string, CustomRequestContact | null>>({});
  const [requestOffers, setRequestOffers] = useState<Record<string, CustomOffer[]>>({});
  const [requestEdits, setRequestEdits] = useState<
    Record<string, { status: CustomRequestStatus; assignedArtisanName: string }>
  >({});
  const [orderEdits, setOrderEdits] = useState<
    Record<
      string,
      {
        paymentStatus: PaymentStatus;
        shippingStatus: ShippingStatus;
        shippingUsd: string;
        trackingCode: string;
        adminNotes: string;
      }
    >
  >({});
  const [priceEdits, setPriceEdits] = useState<Record<string, string>>({});
  const [savedFlag, setSavedFlag] = useState<string>('');
  const [seeding, setSeeding] = useState(false);

  // Direct Admin Add Product Modal/Drawer toggle
  const [showAddForm, setShowAddForm] = useState(false);
  const [newNameFa, setNewNameFa] = useState('');
  const [newNameEn, setNewNameEn] = useState('');
  const [newCategory, setNewCategory] = useState<Exclude<CategoryId, 'all'>>('carpets');
  const [newArtisan, setNewArtisan] = useState('Soozan Central Atelier');
  const [newOrigin, setNewOrigin] = useState('Herat');
  const [newMaterial, setNewMaterial] = useState('Natural Wool & Silk');
  const [newDimensions, setNewDimensions] = useState('180 × 120 cm');
  const [newPrice, setNewPrice] = useState('250');
  const [newStory, setNewStory] = useState('');
  const [newImageUrl, setNewImageUrl] = useState(
    '/src/assets/images/product_carpet_khalmohammadi_1796371361390.jpg'
  );
  const [newGalleryUrls, setNewGalleryUrls] = useState<string[]>([]);
  const adminGalleryInputRef = useRef<HTMLInputElement | null>(null);

  // Settings form
  const [settingsForm, setSettingsForm] = useState<StoreSettings>(storeSettings);
  const [analyticsSummary, setAnalyticsSummary] = useState<SiteAnalyticsSummary | null>(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);

  const loadAnalytics = useCallback(async () => {
    setLoadingAnalytics(true);
    try {
      const summary = await fetchSiteAnalyticsAdmin();
      setAnalyticsSummary(summary);
    } finally {
      setLoadingAnalytics(false);
    }
  }, []);

  useEffect(() => {
    setSettingsForm(storeSettings);
  }, [storeSettings]);

  useEffect(() => {
    if (activeTab === 'analytics' && !analyticsSummary && !loadingAnalytics) {
      void loadAnalytics();
    }
  }, [activeTab, analyticsSummary, loadingAnalytics, loadAnalytics]);

  const showNotice = (key: string) => {
    setSavedFlag(key);
    window.setTimeout(() => setSavedFlag(''), 2000);
  };

  const publishedCount = products.filter((p) => (p.status ?? 'approved') === 'approved').length;
  const pendingCount = products.filter((p) => p.status === 'pending').length;
  const rejectedCount = products.filter((p) => p.status === 'rejected').length;
  const visibleCatalogProducts = [...products]
    .filter((product) => {
      if (catalogFilter === 'all') return true;
      return (product.status ?? 'approved') === catalogFilter;
    })
    .sort((a, b) => {
      const aPending = a.status === 'pending' ? 1 : 0;
      const bPending = b.status === 'pending' ? 1 : 0;
      if (aPending !== bPending) return bPending - aPending;
      return (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0);
    });
  const verifiedRevenue = orders
    .filter((o) => o.paymentStatus === 'paid_verified' || o.paymentStatus === 'payout_settled')
    .reduce((sum, o) => sum + o.totalUsd, 0);
  const awaitingRevenue = orders
    .filter((o) => o.paymentStatus === 'awaiting_payment')
    .reduce((sum, o) => sum + o.totalUsd, 0);

  const getOrderDraft = (order: OrderRecord) =>
    orderEdits[order.id] ?? {
      paymentStatus: order.paymentStatus,
      shippingStatus: order.shippingStatus,
      shippingUsd: String(order.shippingUsd ?? 0),
      trackingCode: order.trackingCode,
      adminNotes: order.adminNotes,
    };

  const handleSaveOrder = async (order: OrderRecord) => {
    const draft = getOrderDraft(order);
    const parsedShipping = Math.max(0, Math.min(10000, Number(draft.shippingUsd) || 0));
    const recalculatedTotal = Number((order.subtotalUsd + parsedShipping).toFixed(2));
    await updateOrderAdmin(order.id, {
      paymentStatus: draft.paymentStatus,
      shippingStatus: draft.shippingStatus,
      shippingUsd: parsedShipping,
      totalUsd: recalculatedTotal,
      trackingCode: draft.trackingCode,
      adminNotes: draft.adminNotes,
    });
    showNotice(`order_${order.id}`);
  };

  const handleLoadPrivateContact = async (productId: string) => {
    const contact = await getPrivateProducerContact(productId);
    setPrivateContacts((prev) => ({ ...prev, [productId]: contact }));
  };

  const handleSeedShowcase = async () => {
    setSeeding(true);
    try {
      await seedInitialShowcaseProducts(adminUid);
      showNotice('seeded');
    } finally {
      setSeeding(false);
    }
  };

  const handleAdminAddProduct = async (e: FormEvent) => {
    e.preventDefault();
    if (!newNameFa.trim() && !newNameEn.trim()) return;
    const id = sanitizeDocId('soozan');
    const baseNameEn = (newNameEn || newNameFa).trim();
    const baseNameFa = (newNameFa || newNameEn).trim();
    const rawEn = (newStory || baseNameEn).trim();
    const rawFa = (newStory || baseNameFa).trim();
    const safeStoryEn = rawEn.length >= 5 ? rawEn : `${rawEn} — Handmade Craft`.trim();
    const safeStoryFa = rawFa.length >= 5 ? rawFa : `${rawFa} — اثر دست‌ساز`.trim();
    await createProductWithContact(id, {
      producerUid: adminUid,
      artisanName: newArtisan.trim() || 'Soozan Atelier',
      contactPlatform: 'whatsapp',
      artisanWhatsapp: settingsForm.managerWhatsapp,
      wholesaleCostUsd: Math.round(Number(newPrice) * 0.8),
      category: newCategory,
      nameEn: baseNameEn.length >= 2 ? baseNameEn : `${baseNameEn} Craft`,
      nameFa: baseNameFa.length >= 2 ? baseNameFa : `${baseNameFa} اثر`,
      originEn: newOrigin.trim() || 'Afghanistan',
      originFa: newOrigin.trim() || 'افغانستان',
      materialEn: newMaterial.trim() || 'Handmade Craft',
      materialFa: newMaterial.trim() || 'صنایع دستی اصیل',
      dimensionsEn: newDimensions.trim() || 'Standard',
      dimensionsFa: newDimensions.trim() || 'استاندارد',
      craftNoteEn: safeStoryEn,
      craftNoteFa: safeStoryFa,
      fullStoryEn: safeStoryEn,
      fullStoryFa: safeStoryFa,
      availabilityEn: 'Ready for Dispatch',
      availabilityFa: 'آماده ارسال',
      priceUsd: Math.max(1, Number(newPrice) || 100),
      stockCount: 3,
      imageUrl: newImageUrl.trim(),
      galleryUrls: newGalleryUrls,
      status: 'approved',
    });
    setNewNameFa('');
    setNewNameEn('');
    setNewStory('');
    setNewGalleryUrls([]);
    if (adminGalleryInputRef.current) adminGalleryInputRef.current.value = '';
    setShowAddForm(false);
    showNotice('added_product');
  };

  const handleAdminGalleryUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;
    const remaining = MAX_GALLERY_PHOTOS - newGalleryUrls.length;
    if (remaining <= 0) {
      if (adminGalleryInputRef.current) adminGalleryInputRef.current.value = '';
      return;
    }
    const added: string[] = [];
    for (const file of files.slice(0, remaining)) {
      const candidates: Array<[number, number]> = [
        [720, 0.68],
        [600, 0.56],
        [480, 0.45],
      ];
      for (const [dim, q] of candidates) {
        const compressed = await compressImageFile(file, dim, q);
        if (compressed.length <= MAX_GALLERY_IMAGE_CHARS) {
          added.push(compressed);
          break;
        }
      }
    }
    if (added.length > 0) {
      setNewGalleryUrls((prev) => [...prev, ...added].slice(0, MAX_GALLERY_PHOTOS));
    }
    if (adminGalleryInputRef.current) adminGalleryInputRef.current.value = '';
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    await saveStoreSettingsAdmin(settingsForm);
    showNotice('settings');
  };

  return (
    <section className="bg-[#FAF7F2] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Admin Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E6DFD2] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B58D45]">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.adminPortal.kicker}</span>
            </p>
            <h1 className="font-display mt-2 text-3xl font-semibold text-[#102A54] sm:text-4xl">
              {copy.adminPortal.title}
            </h1>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#57534E]">
              {copy.adminPortal.subtitle}
            </p>
          </div>
        </div>

        {/* 5 Metrics Strip */}
        <div className="mt-8 grid grid-cols-2 border border-[#E6DFD2] bg-white sm:grid-cols-5">
          <div className="p-5">
            <p className="text-xs text-[#57534E]">{copy.adminPortal.metrics.published}</p>
            <p className="font-display mt-1 text-2xl font-semibold text-[#102A54] tabular-nums">
              {publishedCount}
            </p>
          </div>
          <div className="border-s border-[#E6DFD2] p-5">
            <p className="text-xs text-[#57534E]">{copy.adminPortal.metrics.pending}</p>
            <p className="font-display mt-1 text-2xl font-semibold text-[#B58D45] tabular-nums">
              {pendingCount}
            </p>
          </div>
          <div className="border-t border-[#E6DFD2] p-5 sm:border-s sm:border-t-0">
            <p className="text-xs text-[#57534E]">{copy.adminPortal.metrics.ordersCount}</p>
            <p className="font-display mt-1 text-2xl font-semibold text-[#102A54] tabular-nums">
              {orders.length}
            </p>
          </div>
          <div className="border-s border-t border-[#E6DFD2] p-5 sm:border-t-0">
            <p className="text-xs text-[#57534E]">{copy.adminPortal.metrics.collectedRevenue}</p>
            <p className="font-display mt-1 text-2xl font-semibold text-[#102A54] tabular-nums">
              ${verifiedRevenue.toLocaleString('en-US')}
            </p>
          </div>
          <div className="col-span-2 border-t border-[#E6DFD2] p-5 sm:col-span-1 sm:border-s sm:border-t-0">
            <p className="text-xs text-[#57534E]">{copy.adminPortal.metrics.awaitingPayment}</p>
            <p className="font-display mt-1 text-2xl font-semibold text-[#57534E] tabular-nums">
              ${awaitingRevenue.toLocaleString('en-US')}
            </p>
          </div>
        </div>

        {/* Admin Sub-Navigation Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {(
            ['orders', 'catalog', 'customRequests', 'trust', 'analytics', 'settings'] as AdminTab[]
          ).map((tab) => {
            const pendingTrustCount =
              reviews.filter((r) => r.status === 'pending').length +
              payoutConfirmations.filter((p) => p.status === 'pending').length;
            const badgeCount =
              tab === 'catalog'
                ? pendingCount
                : tab === 'trust'
                  ? pendingTrustCount
                  : tab === 'customRequests'
                    ? customRequests.length
                    : 0;
            const isAlertBadge = (tab === 'catalog' || tab === 'trust') && badgeCount > 0;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-[#102A54] bg-[#102A54] text-white'
                    : 'border-[#E6DFD2] bg-white text-[#102A54] hover:border-[#B58D45]'
                }`}
              >
                <span>{copy.adminPortal.tabs[tab]}</span>
                {badgeCount > 0 && (
                  <span
                    className={`inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold leading-[18px] tabular-nums ${
                      isAlertBadge
                        ? activeTab === tab
                          ? 'bg-[#B4533C] text-white'
                          : 'bg-[#B4533C] text-white'
                        : activeTab === tab
                          ? 'bg-[#D9C398] text-[#102A54]'
                          : 'bg-[#FAF7F2] text-[#102A54]'
                    }`}
                  >
                    {badgeCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: ORDERS, PAYMENTS & SHIPPING */}
        {activeTab === 'orders' && (
          <div className="mt-8 space-y-6">
            {orders.length === 0 ? (
              <div className="border border-[#E6DFD2] bg-white p-10 text-center text-sm text-[#57534E]">
                {copy.adminPortal.ordersEmpty}
              </div>
            ) : (
              orders.map((order) => {
                const draft = getOrderDraft(order);
                const buyerDigits = order.whatsapp.replace(/[^0-9]/g, '');
                return (
                  <div key={order.id} className="border border-[#E6DFD2] bg-white p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6DFD2] pb-4">
                      <div>
                        <p className="font-display text-xl font-semibold text-[#102A54] tabular-nums">
                          {order.orderNumber}
                        </p>
                        <p className="mt-1 text-xs text-[#57534E]">
                          {copy.adminPortal.orderCustomerLabel}:{' '}
                          <span className="font-medium text-[#171717]">{order.fullName}</span> ·{' '}
                          {order.email} · <span dir="ltr">{order.whatsapp}</span>
                        </p>
                        <p className="mt-1 text-xs text-[#57534E]">
                          {copy.adminPortal.orderAddressLabel}: {order.country} —{' '}
                          {order.postalAddress}
                        </p>
                        <p className="mt-1 text-xs text-[#102A54]">
                          <span className="font-semibold">
                            {copy.adminPortal.paymentMethodLabel}:{' '}
                          </span>
                          {copy.checkout.paymentOptions[order.paymentMethod]?.shortName ??
                            order.paymentMethod}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <div className="text-end">
                          <span className="block text-lg font-semibold text-[#102A54] tabular-nums">
                            ${(order.subtotalUsd + (Math.max(0, Number(draft.shippingUsd) || 0))).toLocaleString('en-US')}{' '}
                            {copy.catalog.usdSuffix}
                          </span>
                          <span className="block text-[11px] text-[#57534E] tabular-nums">
                            {copy.checkout.subtotalLabel}: ${order.subtotalUsd.toLocaleString('en-US')} ·{' '}
                            {copy.checkout.shippingLabel}:{' '}
                            {Number(draft.shippingUsd) > 0
                              ? `$${Number(draft.shippingUsd).toLocaleString('en-US')}`
                              : copy.checkout.shippingQuotedLabel}
                          </span>
                        </div>
                        {buyerDigits && (
                          <a
                            href={`https://wa.me/${buyerDigits}?text=${encodeURIComponent(
                              Number(draft.shippingUsd) > 0
                                ? `Hello ${order.fullName}, regarding your Soozan order ${order.orderNumber}. Products: $${order.subtotalUsd} USD, Shipping: $${Number(draft.shippingUsd)} USD, Total: $${order.subtotalUsd + Number(draft.shippingUsd)} USD.`
                                : `Hello ${order.fullName}, regarding your Soozan order ${order.orderNumber}.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-[#E6DFD2] bg-[#FAF7F2] px-3 py-1.5 text-xs font-medium text-[#102A54] hover:border-[#B58D45]"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                            <span>{copy.adminPortal.contactBuyerWhatsapp}</span>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Items Ordered */}
                    <ul className="mt-4 divide-y divide-[#E6DFD2] border-b border-[#E6DFD2] text-xs">
                      {order.items.map((item, idx) => (
                        <li key={`${item.productId}-${idx}`} className="flex justify-between py-2">
                          <span className="font-medium text-[#171717]">
                            {isRtlLanguage(lang) ? item.nameFa : item.nameEn} × {item.quantity}
                          </span>
                          <span className="tabular-nums text-[#57534E]">
                            ${(item.priceUsd * item.quantity).toLocaleString('en-US')}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Payment & Shipping Controls */}
                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-5">
                      <div>
                        <label className="block text-xs font-medium text-[#102A54]">
                          {copy.adminPortal.paymentStatusLabel}
                        </label>
                        <select
                          value={draft.paymentStatus}
                          onChange={(e) =>
                            setOrderEdits((prev) => ({
                              ...prev,
                              [order.id]: {
                                ...draft,
                                paymentStatus: e.target.value as PaymentStatus,
                              },
                            }))
                          }
                          className="mt-1.5 w-full border border-[#E6DFD2] bg-[#FAF7F2] px-3 py-2 text-xs text-[#171717]"
                        >
                          {(['awaiting_payment', 'paid_verified', 'payout_settled'] as const).map(
                            (st) => (
                              <option key={st} value={st}>
                                {copy.adminPortal.paymentStatuses[st]}
                              </option>
                            )
                          )}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#102A54]">
                          {copy.adminPortal.shippingStatusLabel}
                        </label>
                        <select
                          value={draft.shippingStatus}
                          onChange={(e) =>
                            setOrderEdits((prev) => ({
                              ...prev,
                              [order.id]: {
                                ...draft,
                                shippingStatus: e.target.value as ShippingStatus,
                              },
                            }))
                          }
                          className="mt-1.5 w-full border border-[#E6DFD2] bg-[#FAF7F2] px-3 py-2 text-xs text-[#171717]"
                        >
                          {(
                            ['pending_review', 'packed_kabul', 'shipped_dhl', 'delivered'] as const
                          ).map((st) => (
                            <option key={st} value={st}>
                              {copy.adminPortal.shippingStatuses[st]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#102A54]">
                          {copy.adminPortal.shippingCostLabel}
                        </label>
                        <input
                          type="number"
                          min="0"
                          max="10000"
                          step="1"
                          dir="ltr"
                          value={draft.shippingUsd}
                          onChange={(e) =>
                            setOrderEdits((prev) => ({
                              ...prev,
                              [order.id]: { ...draft, shippingUsd: e.target.value },
                            }))
                          }
                          placeholder={copy.adminPortal.shippingCostHint}
                          className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3 py-2 text-xs tabular-nums"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#102A54]">
                          {copy.adminPortal.trackingCodeLabel}
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={draft.trackingCode}
                          onChange={(e) =>
                            setOrderEdits((prev) => ({
                              ...prev,
                              [order.id]: { ...draft, trackingCode: e.target.value },
                            }))
                          }
                          placeholder="DHL-948271645"
                          className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3 py-2 text-xs tabular-nums"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#102A54]">
                          {copy.adminPortal.adminNotesLabel}
                        </label>
                        <input
                          type="text"
                          value={draft.adminNotes}
                          onChange={(e) =>
                            setOrderEdits((prev) => ({
                              ...prev,
                              [order.id]: { ...draft, adminNotes: e.target.value },
                            }))
                          }
                          className="mt-1.5 w-full border border-[#E6DFD2] bg-white px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => void handleSaveOrder(order)}
                          className="inline-flex items-center gap-1.5 bg-[#102A54] px-4 py-2 text-xs font-medium text-white hover:bg-[#183B75]"
                        >
                          <Save className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
                          <span>{copy.adminPortal.saveOrderButton}</span>
                        </button>
                        {savedFlag === `order_${order.id}` && (
                          <span className="text-xs font-medium text-[#B58D45]">
                            {copy.adminPortal.savedNotice}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => void deleteOrderAdmin(order.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#991B1B] hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.adminPortal.deleteOrderButton}</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 2: CATALOG, APPROVALS, ADDING & DELETING */}
        {activeTab === 'catalog' && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              {!hasFirestoreProducts && (
                <button
                  type="button"
                  disabled={seeding}
                  onClick={() => void handleSeedShowcase()}
                  className="inline-flex items-center gap-2 border border-[#B58D45] bg-white px-4 py-2.5 text-xs font-semibold text-[#102A54] hover:bg-[#F4EFE6]"
                >
                  <Database className="h-4 w-4 text-[#B58D45]" aria-hidden="true" />
                  <span>{copy.adminPortal.seedShowcaseButton}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center gap-2 bg-[#102A54] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#183B75]"
              >
                <Plus className="h-4 w-4 text-[#D9C398]" aria-hidden="true" />
                <span>{copy.adminPortal.addNewProductButton}</span>
              </button>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleAdminAddProduct}
                className="border border-[#E6DFD2] bg-white p-6 space-y-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <input
                    type="text"
                    required
                    value={newNameFa}
                    onChange={(e) => setNewNameFa(e.target.value)}
                    placeholder={copy.producerPortal.nameFaLabel}
                    className="border border-[#E6DFD2] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    dir="ltr"
                    value={newNameEn}
                    onChange={(e) => setNewNameEn(e.target.value)}
                    placeholder={copy.producerPortal.nameEnLabel}
                    className="border border-[#E6DFD2] px-3 py-2 text-sm"
                  />
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as Exclude<CategoryId, 'all'>)
                    }
                    className="border border-[#E6DFD2] px-3 py-2 text-sm"
                  >
                    {(['carpets', 'embroidery', 'jewelry', 'pottery'] as const).map((cat) => (
                      <option key={cat} value={cat}>
                        {copy.catalog.categories[cat]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                  <input
                    type="text"
                    value={newArtisan}
                    onChange={(e) => setNewArtisan(e.target.value)}
                    placeholder={copy.producerPortal.artisanNameLabel}
                    className="border border-[#E6DFD2] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={newOrigin}
                    onChange={(e) => setNewOrigin(e.target.value)}
                    placeholder={copy.producerPortal.originFaLabel}
                    className="border border-[#E6DFD2] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={newDimensions}
                    onChange={(e) => setNewDimensions(e.target.value)}
                    placeholder={copy.producerPortal.dimensionsLabel}
                    className="border border-[#E6DFD2] px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    min="1"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="USD"
                    className="border border-[#E6DFD2] px-3 py-2 text-sm tabular-nums"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    value={newMaterial}
                    onChange={(e) => setNewMaterial(e.target.value)}
                    placeholder={copy.producerPortal.materialFaLabel}
                    className="border border-[#E6DFD2] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    dir="ltr"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Image URL"
                    className="border border-[#E6DFD2] px-3 py-2 text-sm"
                  />
                </div>

                <textarea
                  rows={2}
                  value={newStory}
                  onChange={(e) => setNewStory(e.target.value)}
                  placeholder={copy.producerPortal.fullStoryFaLabel}
                  className="w-full border border-[#E6DFD2] px-3 py-2 text-sm"
                />

                <div className="border border-[#E6DFD2] bg-[#FAF7F2] p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#102A54]">
                      {copy.producerPortal.galleryLabel}
                    </span>
                    <span className="text-[11px] text-[#57534E] tabular-nums">
                      {newGalleryUrls.length} / {MAX_GALLERY_PHOTOS}
                    </span>
                  </div>
                  {newGalleryUrls.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {newGalleryUrls.map((url, idx) => (
                        <div
                          key={`${idx}-${url.slice(-10)}`}
                          className="relative h-14 w-14 overflow-hidden rounded-lg border border-[#E6DFD2] bg-white"
                        >
                          <img src={url} alt="" className="h-full w-full object-cover" />
                          <button
                            type="button"
                            onClick={() =>
                              setNewGalleryUrls((prev) => prev.filter((_, i) => i !== idx))
                            }
                            aria-label={copy.producerPortal.removePhotoLabel}
                            className="absolute top-0.5 end-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-black/70 text-white"
                          >
                            <X className="h-2.5 w-2.5" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  {newGalleryUrls.length < MAX_GALLERY_PHOTOS && (
                    <label className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 border border-[#102A54]/40 bg-white px-3 py-1.5 text-xs font-medium text-[#102A54] hover:border-[#102A54]">
                      <ImagePlus className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                      <span>{copy.producerPortal.addGalleryPhotoButton}</span>
                      <input
                        ref={adminGalleryInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => void handleAdminGalleryUpload(e)}
                        className="sr-only"
                      />
                    </label>
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="bg-[#102A54] px-5 py-2 text-xs font-medium text-white hover:bg-[#183B75]"
                  >
                    {copy.producerPortal.submitButton}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="border border-[#E6DFD2] px-4 py-2 text-xs font-medium text-[#57534E]"
                  >
                    {copy.modal.close}
                  </button>
                </div>
              </form>
            )}

            {/* Catalog Status Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['all', copy.catalog.categories.all, products.length],
                  ['pending', copy.adminPortal.metrics.pending, pendingCount],
                  ['approved', copy.producerPortal.statusLabels.approved, publishedCount],
                  ['rejected', copy.producerPortal.statusLabels.rejected, rejectedCount],
                ] as const
              ).map(([filterKey, label, count]) => {
                const active = catalogFilter === filterKey;
                const isPendingPill = filterKey === 'pending' && count > 0;
                return (
                  <button
                    key={filterKey}
                    type="button"
                    onClick={() => setCatalogFilter(filterKey)}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? isPendingPill
                          ? 'border-[#B4533C] bg-[#B4533C] text-white'
                          : 'border-[#102A54] bg-[#102A54] text-white'
                        : isPendingPill
                          ? 'border-[#B4533C]/40 bg-[#FAF7F2] text-[#B4533C] hover:border-[#B4533C]'
                          : 'border-[#E6DFD2] bg-white text-[#102A54] hover:border-[#B58D45]'
                    }`}
                  >
                    <span>{label}</span>
                    <span className="tabular-nums opacity-90">({count})</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              {visibleCatalogProducts.length === 0 ? (
                <div className="rounded-2xl border border-[#E6DFD2] bg-white p-8 text-center text-sm text-[#57534E]">
                  {copy.catalog.emptyCategory}
                </div>
              ) : (
                visibleCatalogProducts.map((product) => {
                  const status = product.status ?? 'approved';
                  const privateInfo = privateContacts[product.id];
                  const editedPrice = priceEdits[product.id] ?? String(product.priceUsd);

                  return (
                    <div
                      key={product.id}
                      className={`rounded-2xl border bg-white p-5 ${
                        status === 'pending'
                          ? 'border-[#B4533C]/50 ring-1 ring-[#B4533C]/15'
                          : 'border-[#E6DFD2]'
                      }`}
                    >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                      <img
                        src={product.imageUrl}
                        alt={getLocalizedText(product.name, lang)}
                        className="h-24 w-32 shrink-0 border border-[#E6DFD2] bg-[#F4EFE6] object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#B58D45]">
                            {copy.producerPortal.statusLabels[status]} ·{' '}
                            {copy.catalog.categories[product.category]}
                          </span>
                          <span className="text-xs text-[#57534E]">
                            {product.artisanName} · {getLocalizedText(product.origin, lang)}
                          </span>
                        </div>

                        <h3 className="mt-1 text-base font-semibold text-[#102A54]">
                          {getLocalizedText(product.name, lang)}
                        </h3>
                        <p className="mt-1 text-xs text-[#57534E]">
                          {getLocalizedText(product.craftNote, lang)}
                        </p>

                        {/* Price adjustment + actions */}
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          {!product.isDefaultShowcase && (
                            <>
                              <div className="flex items-center gap-1.5">
                                <DollarSign className="h-3.5 w-3.5 text-[#57534E]" aria-hidden="true" />
                                <input
                                  type="number"
                                  min="1"
                                  value={editedPrice}
                                  onChange={(e) =>
                                    setPriceEdits((prev) => ({
                                      ...prev,
                                      [product.id]: e.target.value,
                                    }))
                                  }
                                  className="w-24 border border-[#E6DFD2] px-2.5 py-1.5 text-xs tabular-nums"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    void updateProductListing(product.id, {
                                      priceUsd: Math.max(1, Number(editedPrice) || product.priceUsd),
                                    })
                                  }
                                  className="border border-[#E6DFD2] bg-[#FAF7F2] px-2.5 py-1.5 text-xs font-medium text-[#102A54] hover:border-[#B58D45]"
                                >
                                  {copy.adminPortal.saveOrderButton}
                                </button>
                              </div>

                              {status !== 'approved' && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    void updateProductListing(product.id, { status: 'approved' })
                                  }
                                  className="inline-flex items-center gap-1 bg-[#102A54] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#183B75]"
                                >
                                  <Check className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
                                  <span>{copy.adminPortal.approveButton}</span>
                                </button>
                              )}

                              {status !== 'rejected' && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    void updateProductListing(product.id, { status: 'rejected' })
                                  }
                                  className="inline-flex items-center gap-1 border border-[#E6DFD2] px-3 py-1.5 text-xs font-medium text-[#57534E] hover:border-[#102A54]"
                                >
                                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{copy.adminPortal.rejectButton}</span>
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => void handleLoadPrivateContact(product.id)}
                                className="inline-flex items-center gap-1 border border-[#E6DFD2] px-3 py-1.5 text-xs font-medium text-[#102A54] hover:bg-[#FAF7F2]"
                              >
                                <Eye className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                                <span>{copy.adminPortal.privateProducerInfo}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => void deleteProductListing(product.id, true)}
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#991B1B] hover:underline"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{copy.adminPortal.deleteProductButton}</span>
                              </button>
                            </>
                          )}
                        </div>

                        {privateInfo && (
                          <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-[#E6DFD2] pt-3 text-xs text-[#102A54]">
                            <span>
                              {copy.adminPortal.wholesaleLabel}:{' '}
                              <strong className="tabular-nums">
                                ${privateInfo.wholesaleCostUsd} USD
                              </strong>
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-medium text-[#102A54]">
                              <PackageCheck className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                              <span>
                                {copy.producerPortal.contactPlatforms[privateInfo.contactPlatform]}:
                              </span>
                              <span dir="ltr" className="text-[#B58D45] underline">
                                {privateInfo.contactPlatform === 'telegram' ? (
                                  <a
                                    href={`https://t.me/${privateInfo.artisanWhatsapp.replace(/^@/, '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {privateInfo.artisanWhatsapp}
                                  </a>
                                ) : privateInfo.contactPlatform === 'whatsapp' ? (
                                  <a
                                    href={`https://wa.me/${privateInfo.artisanWhatsapp.replace(/[^0-9]/g, '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {privateInfo.artisanWhatsapp}
                                  </a>
                                ) : privateInfo.contactPlatform === 'instagram' ? (
                                  <a
                                    href={`https://instagram.com/${privateInfo.artisanWhatsapp.replace(/^@/, '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {privateInfo.artisanWhatsapp}
                                  </a>
                                ) : privateInfo.contactPlatform === 'phone' ? (
                                  <a href={`tel:${privateInfo.artisanWhatsapp}`}>
                                    {privateInfo.artisanWhatsapp}
                                  </a>
                                ) : (
                                  <span>{privateInfo.artisanWhatsapp}</span>
                                )}
                              </span>
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* TAB 3: CUSTOM REQUESTS & PRODUCER OFFERS */}
        {activeTab === 'customRequests' && (
          <div className="mt-8 space-y-6">
            {customRequests.length === 0 ? (
              <div className="border border-[#E6DFD2] bg-white p-10 text-center text-sm text-[#57534E]">
                {copy.adminPortal.customRequestsEmpty}
              </div>
            ) : (
              customRequests.map((req) => {
                const draft = requestEdits[req.id] ?? {
                  status: req.status,
                  assignedArtisanName: req.assignedArtisanName,
                };
                const buyerContact = requestContacts[req.id];
                const offers = requestOffers[req.id];
                const buyerDigits = buyerContact?.buyerWhatsapp.replace(/[^0-9]/g, '') ?? '';

                return (
                  <div key={req.id} className="border border-[#E6DFD2] bg-white p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6DFD2] pb-4">
                      <div>
                        <span className="text-xs font-semibold text-[#B58D45]">
                          {copy.catalog.categories[req.category]} ·{' '}
                          {copy.customRequests.requestStatuses[req.status]}
                        </span>
                        <h3 className="font-display mt-1 text-xl font-semibold text-[#102A54]">
                          {req.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-base font-semibold text-[#102A54] tabular-nums">
                          ${req.budgetUsd.toLocaleString('en-US')} {copy.catalog.usdSuffix}
                        </span>
                        <button
                          type="button"
                          onClick={async () => {
                            const [contactData, offersData] = await Promise.all([
                              getCustomRequestContact(req.id),
                              listCustomOffersAdmin(req.id),
                            ]);
                            setRequestContacts((prev) => ({ ...prev, [req.id]: contactData }));
                            setRequestOffers((prev) => ({ ...prev, [req.id]: offersData }));
                          }}
                          className="inline-flex items-center gap-1.5 border border-[#102A54] bg-[#FAF7F2] px-3 py-1.5 text-xs font-medium text-[#102A54] hover:bg-[#F4EFE6]"
                        >
                          <Eye className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                          <span>{copy.adminPortal.loadBuyerAndOffersButton}</span>
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 border border-[#E6DFD2] bg-[#FAF7F2] p-3.5 text-xs text-[#57534E] sm:grid-cols-5">
                      <div>
                        {copy.customRequests.dimensionsPrefix}{' '}
                        <strong className="text-[#171717]">{req.dimensions}</strong>
                      </div>
                      <div>
                        {copy.customRequests.sizePrefix}{' '}
                        <strong className="text-[#171717]">{req.size}</strong>
                      </div>
                      <div>
                        {copy.customRequests.colorPrefix}{' '}
                        <strong className="text-[#171717]">{req.color}</strong>
                      </div>
                      <div>
                        {copy.customRequests.targetDatePrefix}{' '}
                        <strong dir="ltr" className="text-[#171717] tabular-nums">
                          {req.targetDate}
                        </strong>
                      </div>
                      <div>
                        {copy.customRequests.destinationPrefix}{' '}
                        <strong className="text-[#171717]">{req.destinationCountry}</strong>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#57534E]">
                      {req.specifications}
                    </p>

                    {req.referenceImageUrl && (
                      <img
                        src={req.referenceImageUrl}
                        alt={req.title}
                        className="mt-3 h-24 w-32 border border-[#E6DFD2] object-cover"
                      />
                    )}

                    {/* Status & Assigned Artisan Management */}
                    <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#E6DFD2] pt-4 sm:grid-cols-3">
                      <div>
                        <label className="block text-xs font-medium text-[#102A54]">
                          {copy.adminPortal.requestStatusLabel}
                        </label>
                        <select
                          value={draft.status}
                          onChange={(e) =>
                            setRequestEdits((prev) => ({
                              ...prev,
                              [req.id]: {
                                ...draft,
                                status: e.target.value as CustomRequestStatus,
                              },
                            }))
                          }
                          className="mt-1.5 w-full border border-[#E6DFD2] bg-[#FAF7F2] px-3 py-2 text-xs"
                        >
                          {(['open', 'assigned', 'completed', 'closed'] as const).map((st) => (
                            <option key={st} value={st}>
                              {copy.customRequests.requestStatuses[st]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#102A54]">
                          {copy.adminPortal.assignedArtisanLabel}
                        </label>
                        <input
                          type="text"
                          value={draft.assignedArtisanName}
                          onChange={(e) =>
                            setRequestEdits((prev) => ({
                              ...prev,
                              [req.id]: { ...draft, assignedArtisanName: e.target.value },
                            }))
                          }
                          className="mt-1.5 w-full border border-[#E6DFD2] px-3 py-2 text-xs"
                        />
                      </div>

                      <div className="flex items-end justify-between gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await updateCustomRequestStatusAdmin(
                              req.id,
                              draft.status,
                              draft.assignedArtisanName
                            );
                            showNotice(`req_${req.id}`);
                          }}
                          className="inline-flex items-center gap-1.5 bg-[#102A54] px-4 py-2 text-xs font-medium text-white hover:bg-[#183B75]"
                        >
                          <Save className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
                          <span>{copy.adminPortal.saveRequestStatusButton}</span>
                        </button>

                        {savedFlag === `req_${req.id}` && (
                          <span className="text-xs font-medium text-[#B58D45]">
                            {copy.adminPortal.savedNotice}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => void deleteCustomRequestAdmin(req.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#991B1B] hover:underline"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.adminPortal.deleteRequestButton}</span>
                        </button>
                      </div>
                    </div>

                    {/* Private Buyer Contact */}
                    {buyerContact && (
                      <div className="mt-4 border border-[#E6DFD2] bg-[#FAF7F2] p-4 text-xs">
                        <p className="font-semibold text-[#102A54]">
                          {copy.adminPortal.buyerPrivateContactLabel}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-4 text-[#171717]">
                          <span>{buyerContact.buyerName}</span>
                          <span dir="ltr">{buyerContact.buyerWhatsapp}</span>
                          {buyerContact.buyerEmail && (
                            <span dir="ltr" className="text-[#57534E]">
                              {buyerContact.buyerEmail}
                            </span>
                          )}
                          {buyerDigits && (
                            <a
                              href={`https://wa.me/${buyerDigits}?text=${encodeURIComponent(
                                `Hello ${buyerContact.buyerName}, regarding your custom craft request "${req.title}" on Soozan.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border border-[#E6DFD2] bg-white px-2.5 py-1 font-medium text-[#102A54] hover:border-[#B58D45]"
                            >
                              <MessageCircle className="h-3 w-3 text-[#B58D45]" aria-hidden="true" />
                              <span>{copy.adminPortal.contactBuyerWhatsapp}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Producer Claims / Offers */}
                    {offers && (
                      <div className="mt-4 border border-[#E6DFD2] p-4">
                        <p className="text-xs font-semibold text-[#102A54]">
                          {copy.adminPortal.producerOffersLabel} ({offers.length})
                        </p>
                        {offers.length === 0 ? (
                          <p className="mt-2 text-xs text-[#57534E]">
                            {copy.adminPortal.noOffersYet}
                          </p>
                        ) : (
                          <ul className="mt-3 divide-y divide-[#E6DFD2]">
                            {offers.map((offer) => (
                              <li key={offer.id} className="py-3 first:pt-0 last:pb-0 text-xs">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div>
                                    <strong className="text-sm text-[#102A54]">
                                      {offer.artisanName}
                                    </strong>{' '}
                                    ·{' '}
                                    <span className="font-semibold text-[#B58D45]">
                                      {copy.customRequests.offerStatuses[offer.status]}
                                    </span>
                                  </div>
                                  <div className="font-semibold text-[#102A54] tabular-nums">
                                    ${offer.quotedPriceUsd} USD · {offer.estimatedDays}d
                                  </div>
                                </div>
                                <p className="mt-1 text-[#57534E]">{offer.note}</p>
                                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                                  <span dir="ltr" className="font-medium text-[#102A54]">
                                    {copy.producerPortal.contactPlatforms[offer.contactPlatform]}:{' '}
                                    {offer.artisanContact}
                                  </span>

                                  {offer.status !== 'selected' && (
                                    <button
                                      type="button"
                                      onClick={async () => {
                                        await assignCustomRequestAdmin(
                                          req.id,
                                          offer.id,
                                          offer.artisanName,
                                          offers.map((o) => o.id)
                                        );
                                        const refreshed = await listCustomOffersAdmin(req.id);
                                        setRequestOffers((prev) => ({
                                          ...prev,
                                          [req.id]: refreshed,
                                        }));
                                      }}
                                      className="bg-[#102A54] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#183B75]"
                                    >
                                      {copy.adminPortal.selectOfferButton}
                                    </button>
                                  )}
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 4: REVIEWS & DIRECT ARTISAN PAYOUT CONFIRMATIONS */}
        {activeTab === 'trust' && (
          <div className="mt-8 space-y-10">
            {/* Payout Confirmations Moderation */}
            <div>
              <h2 className="font-display flex items-center gap-2 text-2xl font-semibold text-[#102A54]">
                <HandHeart className="h-5 w-5 text-[#B58D45]" aria-hidden="true" />
                <span>
                  {copy.adminPortal.payoutSectionTitle} ({payoutConfirmations.length})
                </span>
              </h2>

              {payoutConfirmations.length === 0 ? (
                <div className="mt-4 border border-[#E6DFD2] bg-white p-8 text-center text-sm text-[#57534E]">
                  {copy.adminPortal.noPayoutsAdmin}
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  {payoutConfirmations.map((item) => {
                    const contact = payoutContacts[item.id];
                    return (
                      <div key={item.id} className="border border-[#E6DFD2] bg-white p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <span className="text-xs font-semibold text-[#B58D45]">
                              {copy.trust.statusLabels[item.status]}
                            </span>
                            <h3 className="mt-1 text-base font-semibold text-[#102A54]">
                              {item.artisanName} · {item.artisanLocation}
                            </h3>
                            <p className="mt-0.5 text-xs text-[#57534E]">
                              {item.craftItem}
                              {item.amountNote ? ` · ${item.amountNote}` : ''}
                            </p>
                          </div>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[#171717]">
                          “{item.confirmationMessage}”
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          {item.status !== 'approved' && (
                            <button
                              type="button"
                              onClick={() =>
                                void updatePayoutConfirmationAdmin(item.id, { status: 'approved' })
                              }
                              className="inline-flex items-center gap-1 bg-[#102A54] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#183B75]"
                            >
                              <Check className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
                              <span>{copy.adminPortal.approveTrustButton}</span>
                            </button>
                          )}

                          {item.status !== 'rejected' && (
                            <button
                              type="button"
                              onClick={() =>
                                void updatePayoutConfirmationAdmin(item.id, { status: 'rejected' })
                              }
                              className="inline-flex items-center gap-1 border border-[#E6DFD2] px-3 py-1.5 text-xs font-medium text-[#57534E] hover:border-[#102A54]"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{copy.adminPortal.rejectTrustButton}</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={async () => {
                              const data = await getPayoutConfirmationContact(item.id);
                              setPayoutContacts((prev) => ({ ...prev, [item.id]: data }));
                            }}
                            className="inline-flex items-center gap-1 border border-[#E6DFD2] px-3 py-1.5 text-xs font-medium text-[#102A54] hover:bg-[#FAF7F2]"
                          >
                            <Eye className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                            <span>{copy.adminPortal.loadArtisanContactButton}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => void deletePayoutConfirmationAdmin(item.id)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#991B1B] hover:underline"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{copy.adminPortal.deleteTrustButton}</span>
                          </button>
                        </div>

                        {contact && (
                          <div className="mt-3 border-t border-[#E6DFD2] pt-3 text-xs text-[#102A54]">
                            {copy.producerPortal.contactPlatforms[contact.contactPlatform]}:{' '}
                            <span dir="ltr" className="font-semibold text-[#B58D45]">
                              {contact.artisanContact}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Customer Reviews Moderation */}
            <div>
              <h2 className="font-display flex items-center gap-2 text-2xl font-semibold text-[#102A54]">
                <Star className="h-5 w-5 text-[#B58D45]" aria-hidden="true" />
                <span>
                  {copy.adminPortal.reviewsSectionTitle} ({reviews.length})
                </span>
              </h2>

              {reviews.length === 0 ? (
                <div className="mt-4 border border-[#E6DFD2] bg-white p-8 text-center text-sm text-[#57534E]">
                  {copy.adminPortal.noReviewsAdmin}
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="border border-[#E6DFD2] bg-white p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-semibold text-[#B58D45]">
                            {copy.trust.statusLabels[rev.status]}
                          </span>
                          <h3 className="mt-1 text-base font-semibold text-[#102A54]">
                            {rev.reviewerName} · {rev.reviewerCountry}
                          </h3>
                          {rev.purchasedCraft && (
                            <p className="mt-0.5 text-xs text-[#57534E]">{rev.purchasedCraft}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className={`h-4 w-4 ${
                                idx < rev.rating ? 'fill-[#B58D45] text-[#B58D45]' : 'text-[#E6DFD2]'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#171717]">{rev.comment}</p>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        {rev.status !== 'approved' && (
                          <button
                            type="button"
                            onClick={() => void updateReviewAdmin(rev.id, { status: 'approved' })}
                            className="inline-flex items-center gap-1 bg-[#102A54] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#183B75]"
                          >
                            <Check className="h-3.5 w-3.5 text-[#D9C398]" aria-hidden="true" />
                            <span>{copy.adminPortal.approveTrustButton}</span>
                          </button>
                        )}

                        {rev.status !== 'rejected' && (
                          <button
                            type="button"
                            onClick={() => void updateReviewAdmin(rev.id, { status: 'rejected' })}
                            className="inline-flex items-center gap-1 border border-[#E6DFD2] px-3 py-1.5 text-xs font-medium text-[#57534E] hover:border-[#102A54]"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{copy.adminPortal.rejectTrustButton}</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => void deleteReviewAdmin(rev.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#991B1B] hover:underline"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.adminPortal.deleteTrustButton}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: VISITORS & USAGE ANALYTICS */}
        {activeTab === 'analytics' && (() => {
          const activeBuyersCount = new Set(
            orders.map((o) => o.buyerUid || o.email.toLowerCase()).filter(Boolean)
          ).size;
          const activeArtisansCount = new Set(
            products
              .filter((p) => !p.isDefaultShowcase && p.producerUid)
              .map((p) => p.producerUid as string)
          ).size;
          const sampleTotal = analyticsSummary
            ? Math.max(
                1,
                analyticsSummary.mobileVisitsSample + analyticsSummary.desktopVisitsSample
              )
            : 1;
          const faCount = analyticsSummary?.langBreakdownSample.fa ?? 0;
          const psCount = analyticsSummary?.langBreakdownSample.ps ?? 0;
          const enCount = analyticsSummary?.langBreakdownSample.en ?? 0;
          const mobileCount = analyticsSummary?.mobileVisitsSample ?? 0;
          const desktopCount = analyticsSummary?.desktopVisitsSample ?? 0;
          const pwaCount = analyticsSummary?.standaloneVisitsSample ?? 0;

          return (
            <div className="mt-8 space-y-6">
              <div className="flex flex-col justify-between gap-4 border border-[#E6DFD2] bg-white p-6 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-display flex items-center gap-2 text-2xl font-semibold text-[#102A54]">
                    <BarChart3 className="h-5 w-5 text-[#B58D45]" aria-hidden="true" />
                    <span>{copy.adminPortal.analytics.title}</span>
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                    {copy.adminPortal.analytics.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={loadingAnalytics}
                  onClick={() => void loadAnalytics()}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-2 bg-[#102A54] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#183B75] disabled:opacity-60 whitespace-nowrap"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 text-[#D9C398] ${
                      loadingAnalytics ? 'animate-spin' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>{copy.adminPortal.analytics.refreshButton}</span>
                </button>
              </div>

              {loadingAnalytics && !analyticsSummary ? (
                <div className="border border-[#E6DFD2] bg-white p-10 text-center text-sm text-[#57534E]">
                  {copy.adminPortal.analytics.loading}
                </div>
              ) : (
                <>
                  {/* Traffic KPI Grid */}
                  <div className="grid grid-cols-2 border border-[#E6DFD2] bg-white sm:grid-cols-5">
                    <div className="p-5">
                      <p className="text-xs text-[#57534E]">
                        {copy.adminPortal.analytics.totalVisitsLabel}
                      </p>
                      <p className="font-display mt-1 text-2xl font-semibold text-[#102A54] tabular-nums">
                        {(analyticsSummary?.totalVisits ?? 0).toLocaleString('en-US')}
                      </p>
                    </div>
                    <div className="border-s border-[#E6DFD2] p-5">
                      <p className="text-xs text-[#57534E]">
                        {copy.adminPortal.analytics.uniqueVisitorsLabel}
                      </p>
                      <p className="font-display mt-1 text-2xl font-semibold text-[#B58D45] tabular-nums">
                        {(analyticsSummary?.totalUniqueVisitors ?? 0).toLocaleString('en-US')}
                      </p>
                    </div>
                    <div className="border-t border-[#E6DFD2] p-5 sm:border-s sm:border-t-0">
                      <p className="text-xs text-[#57534E]">
                        {copy.adminPortal.analytics.todayVisitsLabel}
                      </p>
                      <p className="font-display mt-1 text-2xl font-semibold text-[#102A54] tabular-nums">
                        {(analyticsSummary?.todayVisits ?? 0).toLocaleString('en-US')}
                      </p>
                    </div>
                    <div className="border-s border-t border-[#E6DFD2] p-5 sm:border-t-0">
                      <p className="text-xs text-[#57534E]">
                        {copy.adminPortal.analytics.todayUniqueLabel}
                      </p>
                      <p className="font-display mt-1 text-2xl font-semibold text-[#102A54] tabular-nums">
                        {(analyticsSummary?.todayUniqueVisitors ?? 0).toLocaleString('en-US')}
                      </p>
                    </div>
                    <div className="col-span-2 border-t border-[#E6DFD2] p-5 sm:col-span-1 sm:border-s sm:border-t-0">
                      <p className="text-xs text-[#57534E]">
                        {copy.adminPortal.analytics.pwaInstallsLabel}
                      </p>
                      <p className="font-display mt-1 text-2xl font-semibold text-[#102A54] tabular-nums">
                        {pwaCount.toLocaleString('en-US')}
                      </p>
                    </div>
                  </div>

                  {/* Active Marketplace Participants */}
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div className="border border-[#E6DFD2] bg-white p-5">
                      <p className="flex items-center gap-1.5 text-xs text-[#57534E]">
                        <Users className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                        <span>{copy.adminPortal.analytics.activeBuyersLabel}</span>
                      </p>
                      <p className="font-display mt-1.5 text-2xl font-semibold text-[#102A54] tabular-nums">
                        {activeBuyersCount}
                      </p>
                    </div>
                    <div className="border border-[#E6DFD2] bg-white p-5">
                      <p className="flex items-center gap-1.5 text-xs text-[#57534E]">
                        <Users className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                        <span>{copy.adminPortal.analytics.activeArtisansLabel}</span>
                      </p>
                      <p className="font-display mt-1.5 text-2xl font-semibold text-[#102A54] tabular-nums">
                        {activeArtisansCount}
                      </p>
                    </div>
                    <div className="border border-[#E6DFD2] bg-white p-5">
                      <p className="text-xs text-[#57534E]">
                        {copy.adminPortal.analytics.customRequestsCountLabel}
                      </p>
                      <p className="font-display mt-1.5 text-2xl font-semibold text-[#102A54] tabular-nums">
                        {customRequests.length}
                      </p>
                    </div>
                    <div className="border border-[#E6DFD2] bg-white p-5">
                      <p className="text-xs text-[#57534E]">
                        {copy.adminPortal.analytics.reviewsAndTrustLabel}
                      </p>
                      <p className="font-display mt-1.5 text-2xl font-semibold text-[#102A54] tabular-nums">
                        {reviews.length + payoutConfirmations.length}
                      </p>
                    </div>
                  </div>

                  {/* Language & Device Breakdown */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <div className="border border-[#E6DFD2] bg-white p-6">
                      <h3 className="font-display flex items-center gap-2 text-lg font-semibold text-[#102A54]">
                        <Globe className="h-4 w-4 text-[#B58D45]" aria-hidden="true" />
                        <span>{copy.adminPortal.analytics.languageBreakdownTitle}</span>
                      </h3>
                      <div className="mt-4 space-y-3 text-xs">
                        {(
                          [
                            { code: 'fa', label: 'فارسی / دری', count: faCount },
                            { code: 'ps', label: 'پښتو', count: psCount },
                            { code: 'en', label: 'English', count: enCount },
                          ] as const
                        ).map((row) => {
                          const pct = Math.round((row.count / sampleTotal) * 100);
                          return (
                            <div key={row.code}>
                              <div className="flex items-center justify-between text-[#102A54]">
                                <span className="font-medium">{row.label}</span>
                                <span className="tabular-nums text-[#57534E]">
                                  {row.count} ({pct}%)
                                </span>
                              </div>
                              <div className="mt-1.5 h-2 w-full bg-[#FAF7F2]">
                                <div
                                  className="h-2 bg-[#102A54] transition-all"
                                  style={{ width: `${Math.min(100, pct)}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <p className="mt-4 text-[11px] text-[#57534E]">
                        {copy.adminPortal.analytics.sampleNote}
                      </p>
                    </div>

                    <div className="border border-[#E6DFD2] bg-white p-6">
                      <h3 className="font-display flex items-center gap-2 text-lg font-semibold text-[#102A54]">
                        <Smartphone className="h-4 w-4 text-[#B58D45]" aria-hidden="true" />
                        <span>{copy.adminPortal.analytics.deviceBreakdownTitle}</span>
                      </h3>
                      <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
                        <div className="border border-[#E6DFD2] bg-[#FAF7F2] p-4">
                          <div className="flex items-center gap-1.5 text-[#57534E]">
                            <Smartphone className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                            <span>{copy.adminPortal.analytics.mobileLabel}</span>
                          </div>
                          <p className="font-display mt-1 text-xl font-semibold text-[#102A54] tabular-nums">
                            {mobileCount} ({Math.round((mobileCount / sampleTotal) * 100)}%)
                          </p>
                        </div>
                        <div className="border border-[#E6DFD2] bg-[#FAF7F2] p-4">
                          <div className="flex items-center gap-1.5 text-[#57534E]">
                            <Monitor className="h-3.5 w-3.5 text-[#B58D45]" aria-hidden="true" />
                            <span>{copy.adminPortal.analytics.desktopLabel}</span>
                          </div>
                          <p className="font-display mt-1 text-xl font-semibold text-[#102A54] tabular-nums">
                            {desktopCount} ({Math.round((desktopCount / sampleTotal) * 100)}%)
                          </p>
                        </div>
                        <div className="border border-[#E6DFD2] bg-[#FAF7F2] p-4">
                          <span className="text-[#57534E]">
                            {copy.adminPortal.analytics.installedAppLabel}
                          </span>
                          <p className="font-display mt-1 text-xl font-semibold text-[#102A54] tabular-nums">
                            {pwaCount}
                          </p>
                        </div>
                        <div className="border border-[#E6DFD2] bg-[#FAF7F2] p-4">
                          <span className="text-[#57534E]">
                            {copy.adminPortal.analytics.browserLabel}
                          </span>
                          <p className="font-display mt-1 text-xl font-semibold text-[#102A54] tabular-nums">
                            {Math.max(0, mobileCount + desktopCount - pwaCount)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recent Sessions List */}
                  <div className="border border-[#E6DFD2] bg-white p-6">
                    <h3 className="font-display text-lg font-semibold text-[#102A54]">
                      {copy.adminPortal.analytics.recentVisitsTitle}
                    </h3>
                    {!analyticsSummary || analyticsSummary.recentVisits.length === 0 ? (
                      <p className="mt-3 text-xs text-[#57534E]">
                        {copy.adminPortal.analytics.recentVisitsEmpty}
                      </p>
                    ) : (
                      <div className="mt-4 divide-y divide-[#E6DFD2]">
                        {analyticsSummary.recentVisits.map((visit) => {
                          const langLabel =
                            visit.lang === 'fa'
                              ? 'فارسی'
                              : visit.lang === 'ps'
                                ? 'پښتو'
                                : 'English';
                          return (
                            <div
                              key={visit.id}
                              className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
                            >
                              <div className="flex flex-wrap items-center gap-3">
                                <span
                                  className={`font-semibold ${
                                    visit.isNewVisitor ? 'text-[#B58D45]' : 'text-[#102A54]'
                                  }`}
                                >
                                  {visit.isNewVisitor
                                    ? copy.adminPortal.analytics.newVisitorBadge
                                    : copy.adminPortal.analytics.returningVisitorBadge}
                                </span>
                                <span className="text-[#57534E]">· {langLabel}</span>
                                <span className="text-[#57534E]">
                                  ·{' '}
                                  {visit.deviceType === 'mobile'
                                    ? copy.adminPortal.analytics.mobileLabel
                                    : copy.adminPortal.analytics.desktopLabel}
                                </span>
                                {visit.isStandalone && (
                                  <span className="text-[#102A54]">
                                    · {copy.adminPortal.analytics.installedAppLabel}
                                  </span>
                                )}
                              </div>
                              <span dir="ltr" className="tabular-nums text-[#57534E]">
                                {new Date(visit.createdAtMs).toLocaleString()}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })()}

        {/* TAB 6: MANAGER SETTINGS */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="mt-8 max-w-2xl border border-[#E6DFD2] bg-white p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-display text-2xl font-semibold text-[#102A54]">
              {copy.adminPortal.settingsTitle}
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#102A54]">
                  {copy.adminPortal.managerWhatsappLabel}
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  required
                  value={settingsForm.managerWhatsapp}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, managerWhatsapp: e.target.value })
                  }
                  className="mt-1.5 w-full border border-[#E6DFD2] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#102A54]">
                  {copy.adminPortal.managerEmailLabel}
                </label>
                <input
                  type="email"
                  dir="ltr"
                  required
                  value={settingsForm.managerEmail}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, managerEmail: e.target.value })
                  }
                  className="mt-1.5 w-full border border-[#E6DFD2] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#102A54]">
                  {copy.adminPortal.hesabPayNumberLabel}
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  required
                  value={settingsForm.hesabPayNumber ?? DEFAULT_HESABPAY_NUMBER}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, hesabPayNumber: e.target.value })
                  }
                  placeholder="0764961324"
                  className="mt-1.5 w-full border border-[#E6DFD2] px-3.5 py-2.5 text-sm tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#102A54]">
                {copy.adminPortal.paymentInstructionsFaLabel}
              </label>
              <textarea
                rows={3}
                required
                value={settingsForm.paymentInstructionsFa}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, paymentInstructionsFa: e.target.value })
                }
                className="mt-1.5 w-full border border-[#E6DFD2] px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#102A54]">
                {copy.adminPortal.paymentInstructionsEnLabel}
              </label>
              <textarea
                rows={3}
                dir="ltr"
                required
                value={settingsForm.paymentInstructionsEn}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, paymentInstructionsEn: e.target.value })
                }
                className="mt-1.5 w-full border border-[#E6DFD2] px-3.5 py-2 text-sm"
              />
            </div>

            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="bg-[#102A54] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#183B75]"
              >
                {copy.adminPortal.saveSettingsButton}
              </button>
              {savedFlag === 'settings' && (
                <span className="text-xs font-medium text-[#B58D45]">
                  {copy.adminPortal.savedNotice}
                </span>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
