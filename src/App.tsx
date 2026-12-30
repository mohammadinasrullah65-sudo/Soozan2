import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import { ArrowLeft, ArrowRight, Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { AdminPortal, AdminTab, CatalogStatusFilter } from './components/AdminPortal';
import { BuyerOrdersModal } from './components/BuyerOrdersModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CommunityAidSection } from './components/CommunityAidSection';
import { CommunityTrustSection } from './components/CommunityTrustSection';
import { CustomRequestSection } from './components/CustomRequestSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { BuyersView, MobileBottomNav } from './components/MobileBottomNav';
import { OfflineIndicator } from './components/PWAInstallButton';
import { ProducerPortal, ProducerTab } from './components/ProducerPortal';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { PRODUCTS as DEFAULT_SHOWCASE_PRODUCTS } from './data/products';
import { TRANSLATIONS } from './data/translations';
import {
  ADMIN_EMAIL,
  DEFAULT_HESABPAY_NUMBER,
  OperationType,
  auth,
  db,
  handleFirestoreError,
  signInWithGoogle,
  signOutAccount,
} from './lib/firebase';
import {
  DEFAULT_STORE_SETTINGS,
  mapFirestoreCustomRequest,
  mapFirestoreOrder,
  mapFirestorePayoutConfirmation,
  mapFirestoreProduct,
  mapFirestoreReview,
  recordSiteVisitOncePerSession,
} from './lib/firestoreStore';
import { isRtlLanguage } from './lib/i18n';
import {
  ActiveSection,
  CartItem,
  CategoryId,
  CustomRequest,
  CustomerReview,
  Language,
  OrderRecord,
  PayoutConfirmation,
  Product,
  StoreSettings,
} from './types/store';

const CART_STORAGE_KEY = 'soozan_cart_v1';
const LANG_STORAGE_KEY = 'soozan_lang_v1';
const FAVORITES_STORAGE_KEY = 'soozan_favorites_v1';

type SortOption = 'newest' | 'price_asc' | 'price_desc';

const CATEGORY_ORDER: CategoryId[] = [
  'all',
  'carpets',
  'embroidery',
  'jewelry',
  'pottery',
];

const CATEGORY_THUMBNAILS: Record<CategoryId, string> = {
  all: '/src/assets/images/product_carpet_khalmohammadi_1796371361390.jpg',
  carpets: '/src/assets/images/product_carpet_khalmohammadi_1796371361390.jpg',
  embroidery: '/src/assets/images/product_embroidery_kandahari_1796371361209.jpg',
  jewelry: '/src/assets/images/product_jewelry_lapis_silver_1796371362661.jpg',
  pottery: '/src/assets/images/product_pottery_istalif_wood_1796371362423.jpg',
};

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'fa' || saved === 'ps') return saved;
    } catch {
      // Ignore storage read errors
    }
    return 'en';
  });
  const [activeSection, setActiveSection] = useState<ActiveSection>('buyers');
  const [buyersView, setBuyersView] = useState<BuyersView>('shop');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [approvedProducts, setApprovedProducts] = useState<Product[]>([]);
  const [myProducerProducts, setMyProducerProducts] = useState<Product[]>([]);
  const [allAdminProducts, setAllAdminProducts] = useState<Product[]>([]);
  const [myOrders, setMyOrders] = useState<OrderRecord[]>([]);
  const [allAdminOrders, setAllAdminOrders] = useState<OrderRecord[]>([]);
  const [publicCustomRequests, setPublicCustomRequests] = useState<CustomRequest[]>([]);
  const [allAdminCustomRequests, setAllAdminCustomRequests] = useState<CustomRequest[]>([]);
  const [approvedReviews, setApprovedReviews] = useState<CustomerReview[]>([]);
  const [allAdminReviews, setAllAdminReviews] = useState<CustomerReview[]>([]);
  const [approvedPayoutConfirmations, setApprovedPayoutConfirmations] = useState<
    PayoutConfirmation[]
  >([]);
  const [myPayoutConfirmations, setMyPayoutConfirmations] = useState<PayoutConfirmation[]>([]);
  const [allAdminPayoutConfirmations, setAllAdminPayoutConfirmations] = useState<
    PayoutConfirmation[]
  >([]);
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(DEFAULT_STORE_SETTINGS);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [adminInitialTab, setAdminInitialTab] = useState<AdminTab>('orders');
  const [adminInitialCatalogFilter, setAdminInitialCatalogFilter] =
    useState<CatalogStatusFilter>('all');
  const [adminNavKey, setAdminNavKey] = useState(0);
  const [producerInitialTab, setProducerInitialTab] = useState<ProducerTab>('sample');
  const [producerNavKey, setProducerNavKey] = useState(0);
  const pendingProductIdRef = useRef<string | null>(
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('product')
      : null
  );

  const copy = TRANSLATIONS[lang];
  const isAdmin = Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL
  );

  // Sync HTML lang, dir, title, and preference
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtlLanguage(lang) ? 'rtl' : 'ltr';
    document.title = lang === 'en' ? 'Soozan' : 'سوزن';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  // Persist cart
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  // Persist favorites locally (zero Firestore cost)
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (
        currentUser &&
        currentUser.emailVerified &&
        currentUser.email?.toLowerCase() === ADMIN_EMAIL
      ) {
        // Keep user on current tab unless they switch
      } else {
        setActiveSection((prev) => (prev === 'admin' ? 'buyers' : prev));
      }
    });
    return () => unsub();
  }, []);

  // Log one visit per browser session (excluding manager's own admin sessions)
  useEffect(() => {
    if (!authReady) return;
    if (isAdmin) return;
    const verifiedUid = user && user.emailVerified ? user.uid : null;
    void recordSiteVisitOncePerSession({
      visitorUid: verifiedUid,
      lang,
    });
  }, [authReady, isAdmin, user, lang]);

  // Public StoreSettings listener
  useEffect(() => {
    const settingsRef = doc(db, 'storeSettings', 'main');
    const unsub = onSnapshot(
      settingsRef,
      (snap) => {
        if (snap.exists()) {
          const d = snap.data();
          setStoreSettings({
            managerWhatsapp: String(d.managerWhatsapp ?? DEFAULT_STORE_SETTINGS.managerWhatsapp),
            managerEmail: String(d.managerEmail ?? DEFAULT_STORE_SETTINGS.managerEmail),
            hesabPayNumber: String(d.hesabPayNumber ?? DEFAULT_HESABPAY_NUMBER),
            paymentInstructionsEn: String(
              d.paymentInstructionsEn ?? DEFAULT_STORE_SETTINGS.paymentInstructionsEn
            ),
            paymentInstructionsFa: String(
              d.paymentInstructionsFa ?? DEFAULT_STORE_SETTINGS.paymentInstructionsFa
            ),
          });
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'storeSettings/main');
      }
    );
    return () => unsub();
  }, []);

  // Public Approved Products listener (for Buyers Storefront)
  useEffect(() => {
    const q = query(collection(db, 'products'), where('status', '==', 'approved'));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const loaded = snapshot.docs
          .map((d) => mapFirestoreProduct(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
        setApprovedProducts(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'products');
      }
    );
    return () => unsub();
  }, []);

  // Producer's Own Products listener
  useEffect(() => {
    if (!authReady || !user) {
      setMyProducerProducts([]);
      return;
    }
    const q = query(collection(db, 'products'), where('producerUid', '==', user.uid));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const loaded = snapshot.docs
          .map((d) => mapFirestoreProduct(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
        setMyProducerProducts(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'products');
      }
    );
    return () => unsub();
  }, [authReady, user]);

  // Buyer's Own Orders listener
  useEffect(() => {
    if (!authReady || !user) {
      setMyOrders([]);
      return;
    }
    const q = query(collection(db, 'orders'), where('buyerUid', '==', user.uid));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const loaded = snapshot.docs
          .map((d) => mapFirestoreOrder(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setMyOrders(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'orders');
      }
    );
    return () => unsub();
  }, [authReady, user]);

  // Public Custom Requests listener (for Buyers & Producers)
  useEffect(() => {
    const q = query(
      collection(db, 'customRequests'),
      where('status', 'in', ['open', 'assigned', 'completed'])
    );
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const loaded = snapshot.docs
          .map((d) => mapFirestoreCustomRequest(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setPublicCustomRequests(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'customRequests');
      }
    );
    return () => unsub();
  }, []);

  // Public Approved Reviews & Approved Artisan Payout Confirmations listeners
  useEffect(() => {
    const revQuery = query(collection(db, 'reviews'), where('status', '==', 'approved'));
    const unsubRev = onSnapshot(
      revQuery,
      (snapshot) => {
        const loaded = snapshot.docs
          .map((d) => mapFirestoreReview(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setApprovedReviews(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'reviews');
      }
    );

    const payQuery = query(
      collection(db, 'payoutConfirmations'),
      where('status', '==', 'approved')
    );
    const unsubPay = onSnapshot(
      payQuery,
      (snapshot) => {
        const loaded = snapshot.docs
          .map((d) => mapFirestorePayoutConfirmation(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setApprovedPayoutConfirmations(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'payoutConfirmations');
      }
    );

    return () => {
      unsubRev();
      unsubPay();
    };
  }, []);

  // Signed-in Artisan's Own Payout Confirmations listener
  useEffect(() => {
    if (!authReady || !user) {
      setMyPayoutConfirmations([]);
      return;
    }
    const q = query(collection(db, 'payoutConfirmations'), where('authorUid', '==', user.uid));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const loaded = snapshot.docs
          .map((d) => mapFirestorePayoutConfirmation(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setMyPayoutConfirmations(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'payoutConfirmations');
      }
    );
    return () => unsub();
  }, [authReady, user]);

  // Admin All Products, Orders, Custom Requests, Reviews & Payout Confirmations listeners
  useEffect(() => {
    if (!authReady || !isAdmin) {
      setAllAdminProducts([]);
      setAllAdminOrders([]);
      setAllAdminCustomRequests([]);
      setAllAdminReviews([]);
      setAllAdminPayoutConfirmations([]);
      return;
    }

    const unsubProducts = onSnapshot(
      collection(db, 'products'),
      (snapshot) => {
        const loaded = snapshot.docs
          .map((d) => mapFirestoreProduct(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
        setAllAdminProducts(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'products');
      }
    );

    const unsubOrders = onSnapshot(
      collection(db, 'orders'),
      (snapshot) => {
        const loaded = snapshot.docs
          .map((d) => mapFirestoreOrder(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setAllAdminOrders(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'orders');
      }
    );

    const unsubCustomRequests = onSnapshot(
      collection(db, 'customRequests'),
      (snapshot) => {
        const loaded = snapshot.docs
          .map((d) => mapFirestoreCustomRequest(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setAllAdminCustomRequests(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'customRequests');
      }
    );

    const unsubReviews = onSnapshot(
      collection(db, 'reviews'),
      (snapshot) => {
        const loaded = snapshot.docs
          .map((d) => mapFirestoreReview(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setAllAdminReviews(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'reviews');
      }
    );

    const unsubPayoutConfirmations = onSnapshot(
      collection(db, 'payoutConfirmations'),
      (snapshot) => {
        const loaded = snapshot.docs
          .map((d) => mapFirestorePayoutConfirmation(d.id, d.data() as Record<string, unknown>))
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setAllAdminPayoutConfirmations(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'payoutConfirmations');
      }
    );

    return () => {
      unsubProducts();
      unsubOrders();
      unsubCustomRequests();
      unsubReviews();
      unsubPayoutConfirmations();
    };
  }, [authReady, isAdmin]);

  // Combine Firestore approved products with default showcase if Firestore is not seeded yet
  const storefrontProducts = useMemo(() => {
    if (approvedProducts.length > 0) return approvedProducts;
    return DEFAULT_SHOWCASE_PRODUCTS;
  }, [approvedProducts]);

  const adminCatalogProducts = useMemo(() => {
    if (allAdminProducts.length > 0) return allAdminProducts;
    return DEFAULT_SHOWCASE_PRODUCTS;
  }, [allAdminProducts]);

  const pendingSamplesCount = useMemo(
    () => allAdminProducts.filter((p) => p.status === 'pending').length,
    [allAdminProducts]
  );

  const pendingAdminCount = useMemo(
    () =>
      pendingSamplesCount +
      allAdminReviews.filter((r) => r.status === 'pending').length +
      allAdminPayoutConfirmations.filter((p) => p.status === 'pending').length,
    [pendingSamplesCount, allAdminReviews, allAdminPayoutConfirmations]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = storefrontProducts.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) return false;
      if (showFavoritesOnly && !favorites.includes(product.id)) return false;
      if (q.length > 0) {
        const haystack = [
          product.name.en,
          product.name.fa,
          product.name.ps ?? '',
          product.origin.en,
          product.origin.fa,
          product.origin.ps ?? '',
          product.material.en,
          product.material.fa,
          product.craftNote.en,
          product.craftNote.fa,
          product.artisanName ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => b.priceUsd - a.priceUsd);
    }
    return list;
  }, [activeCategory, storefrontProducts, searchQuery, showFavoritesOnly, favorites, sortBy]);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    searchQuery.trim().length > 0 ||
    showFavoritesOnly ||
    sortBy !== 'newest';

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleClearFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setShowFavoritesOnly(false);
    setSortBy('newest');
  };

  const syncProductQueryParam = (productId: string | null) => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      if (productId) {
        url.searchParams.set('product', productId);
      } else {
        url.searchParams.delete('product');
      }
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // Ignore history API errors in restricted contexts
    }
  };

  const handleOpenProduct = (product: Product) => {
    setInspectedProduct(product);
    syncProductQueryParam(product.id);
  };

  const handleCloseProduct = () => {
    setInspectedProduct(null);
    syncProductQueryParam(null);
  };

  useEffect(() => {
    const targetId = pendingProductIdRef.current;
    if (!targetId) return;
    const match = storefrontProducts.find((p) => p.id === targetId);
    if (match) {
      pendingProductIdRef.current = null;
      setActiveSection('buyers');
      setBuyersView('shop');
      setInspectedProduct(match);
    }
  }, [storefrontProducts]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotalUsd = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.priceUsd * item.quantity, 0),
    [cart]
  );

  const handleChangeLanguage = (nextLang: Language) => {
    setLang(nextLang);
  };

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderConfirmed = () => {
    setCart([]);
  };

  const BackArrowIcon = isRtlLanguage(lang) ? ArrowRight : ArrowLeft;
  const ForwardArrowIcon = isRtlLanguage(lang) ? ArrowLeft : ArrowRight;

  const buyersViewTitle: Record<Exclude<BuyersView, 'shop'>, string> = {
    custom: copy.menu.customOrders,
    reviews: copy.menu.reviewsLabel,
    aid: copy.nav.aid,
    story: copy.nav.story,
    contact: copy.nav.contact,
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#171717]">
      <Header
        lang={lang}
        copy={copy}
        activeSection={activeSection}
        buyersView={buyersView}
        cartCount={cartCount}
        ordersCount={myOrders.length}
        user={user}
        isAdmin={isAdmin}
        pendingSamplesCount={isAdmin ? pendingSamplesCount : 0}
        pendingAdminCount={isAdmin ? pendingAdminCount : 0}
        onChangeLanguage={handleChangeLanguage}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrders={() => setIsOrdersModalOpen(true)}
        onOpenPendingSamples={() => {
          setAdminInitialTab('catalog');
          setAdminInitialCatalogFilter('pending');
          setAdminNavKey((k) => k + 1);
          setActiveSection('admin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenProducerPayouts={() => {
          setProducerInitialTab('payouts');
          setProducerNavKey((k) => k + 1);
          setActiveSection('producers');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSignIn={() => void signInWithGoogle()}
        onSignOut={() => void signOutAccount()}
        onSelectSection={(section) => {
          setActiveSection(section);
          if (section === 'buyers') setBuyersView('shop');
          if (section === 'admin') {
            setAdminInitialTab('orders');
            setAdminInitialCatalogFilter('all');
            setAdminNavKey((k) => k + 1);
          }
          if (section === 'producers') {
            setProducerInitialTab('sample');
            setProducerNavKey((k) => k + 1);
          }
        }}
        onSelectBuyersView={(view) => {
          setActiveSection('buyers');
          setBuyersView(view);
        }}
      />

      {(activeSection !== 'buyers' || buyersView !== 'shop') && (
        <div className="border-b border-[#E6DFD2] bg-[#FAF7F2]">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => {
                setActiveSection('buyers');
                setBuyersView('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102A54] transition-colors hover:text-[#B4533C]"
            >
              <BackArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.menu.backToStore}</span>
            </button>

            <span className="text-xs font-medium text-[#57534E]">
              {activeSection === 'producers'
                ? copy.sections.producersTab
                : activeSection === 'admin'
                  ? copy.sections.adminTab
                  : buyersViewTitle[buyersView as Exclude<BuyersView, 'shop'>]}
            </span>
          </div>
        </div>
      )}

      <main>
        {activeSection === 'producers' ? (
          <>
            <ProducerPortal
              lang={lang}
              copy={copy}
              user={user}
              isAdmin={isAdmin}
              myProducts={myProducerProducts}
              approvedProducts={approvedProducts}
              customRequests={publicCustomRequests}
              approvedPayoutConfirmations={approvedPayoutConfirmations}
              myPayoutConfirmations={myPayoutConfirmations}
              initialTab={producerInitialTab}
              initialTabKey={producerNavKey}
            />
            <CommunityTrustSection
              mode="payouts"
              lang={lang}
              copy={copy}
              user={user}
              isAdmin={isAdmin}
              approvedReviews={approvedReviews}
              approvedPayoutConfirmations={approvedPayoutConfirmations}
              onOpenArtisanConfirm={() => {
                setProducerInitialTab('payouts');
                setProducerNavKey((k) => k + 1);
                window.setTimeout(() => {
                  document.getElementById('payout-confirmation')?.scrollIntoView({
                    behavior: 'smooth',
                  });
                }, 80);
              }}
            />
          </>
        ) : activeSection === 'admin' && isAdmin && user ? (
          <AdminPortal
            lang={lang}
            copy={copy}
            adminUid={user.uid}
            products={adminCatalogProducts}
            orders={allAdminOrders}
            customRequests={allAdminCustomRequests}
            reviews={allAdminReviews}
            payoutConfirmations={allAdminPayoutConfirmations}
            storeSettings={storeSettings}
            hasFirestoreProducts={allAdminProducts.length > 0}
            initialTab={adminInitialTab}
            initialCatalogFilter={adminInitialCatalogFilter}
            navigationKey={adminNavKey}
          />
        ) : buyersView === 'custom' ? (
          <CustomRequestSection
            lang={lang}
            copy={copy}
            user={user}
            customRequests={publicCustomRequests}
          />
        ) : buyersView === 'reviews' ? (
          <CommunityTrustSection
            mode="reviews"
            lang={lang}
            copy={copy}
            user={user}
            isAdmin={isAdmin}
            approvedReviews={approvedReviews}
            approvedPayoutConfirmations={approvedPayoutConfirmations}
            onOpenArtisanConfirm={() => {
              setProducerInitialTab('payouts');
              setProducerNavKey((k) => k + 1);
              setActiveSection('producers');
              window.setTimeout(() => {
                document.getElementById('payout-confirmation')?.scrollIntoView({
                  behavior: 'smooth',
                });
              }, 80);
            }}
          />
        ) : buyersView === 'aid' ? (
          <CommunityAidSection copy={copy} storeSettings={storeSettings} />
        ) : buyersView === 'story' ? (
          <AboutSection copy={copy} />
        ) : buyersView === 'contact' ? (
          <div className="min-h-[calc(100vh-7.5rem)] bg-[#102A54]">
            <Footer
              copy={copy}
              storeSettings={storeSettings}
              onSelectSection={(section) => {
                setActiveSection(section);
                if (section === 'buyers') setBuyersView('shop');
              }}
              onSelectBuyersView={(view) => {
                setActiveSection('buyers');
                setBuyersView(view);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        ) : (
          <>
            {/* 1. Search Bar Pill (directly below header matching mockup) */}
            <div className="border-b border-[#EFEAE0] bg-white">
              <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl">
                  <div className="flex items-center gap-2 rounded-full border border-[#E6DFD2] bg-white px-4 py-2.5 shadow-[0_1px_6px_rgba(16,42,84,0.05)] transition-colors focus-within:border-[#B58D45]">
                    <Search
                      className="h-[18px] w-[18px] shrink-0 text-[#57534E]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={copy.catalog.searchPlaceholder}
                      aria-label={copy.catalog.searchPlaceholder}
                      className="w-full bg-transparent text-sm text-[#171717] placeholder:text-[#8C857A] focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label={copy.catalog.clearFilters}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#57534E] hover:bg-[#FAF7F2] hover:text-[#102A54]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      aria-expanded={showFilterPanel}
                      aria-label={copy.catalog.filterButton}
                      onClick={() => setShowFilterPanel((prev) => !prev)}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        showFilterPanel || showFavoritesOnly || sortBy !== 'newest'
                          ? 'bg-[#102A54] text-white'
                          : 'text-[#57534E] hover:bg-[#FAF7F2] hover:text-[#102A54]'
                      }`}
                    >
                      <SlidersHorizontal className="h-[18px] w-[18px]" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Expandable Filter & Sort Drawer */}
                  {showFilterPanel && (
                    <div className="mt-2.5 rounded-2xl border border-[#E6DFD2] bg-[#FAF7F2] p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="me-1 text-xs font-semibold text-[#102A54]">
                            {copy.catalog.sortLabel}:
                          </span>
                          {(
                            [
                              ['newest', copy.catalog.sortNewest],
                              ['price_asc', copy.catalog.sortPriceAsc],
                              ['price_desc', copy.catalog.sortPriceDesc],
                            ] as const
                          ).map(([value, label]) => (
                            <button
                              key={value}
                              type="button"
                              onClick={() => setSortBy(value)}
                              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                                sortBy === value
                                  ? 'border-[#102A54] bg-[#102A54] text-white'
                                  : 'border-[#E6DFD2] bg-white text-[#102A54] hover:border-[#B58D45]'
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setShowFavoritesOnly((prev) => !prev)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                              showFavoritesOnly
                                ? 'border-[#B4533C] bg-[#B4533C] text-white'
                                : 'border-[#E6DFD2] bg-white text-[#102A54] hover:border-[#B4533C]'
                            }`}
                          >
                            <Heart
                              className={`h-3 w-3 ${showFavoritesOnly ? 'fill-white' : ''}`}
                              aria-hidden="true"
                            />
                            <span>
                              {copy.catalog.favoritesOnly} ({favorites.length})
                            </span>
                          </button>

                          {hasActiveFilters && (
                            <button
                              type="button"
                              onClick={handleClearFilters}
                              className="text-xs font-medium text-[#B4533C] underline underline-offset-4 hover:text-[#102A54]"
                            >
                              {copy.catalog.clearFilters}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 2. Horizontal Visual Category Thumbnail Strip */}
            <div className="border-b border-[#EFEAE0] bg-white">
              <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
                <div
                  role="tablist"
                  aria-label={copy.catalog.heading}
                  className="flex gap-2 overflow-x-auto sm:justify-center sm:gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {CATEGORY_ORDER.map((categoryId) => {
                    const isActive = activeCategory === categoryId;
                    return (
                      <button
                        key={categoryId}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(categoryId)}
                        className={`flex min-w-[78px] shrink-0 flex-col items-center gap-1.5 rounded-2xl border-[1.5px] px-2 py-2 transition-all sm:min-w-[100px] sm:px-3 sm:py-2.5 ${
                          isActive
                            ? 'border-[#102A54] bg-[#FAF7F2]/60 shadow-[0_1px_3px_rgba(16,42,84,0.06)]'
                            : 'border-transparent bg-transparent hover:border-[#E6DFD2] hover:bg-[#FAF7F2]/50'
                        }`}
                      >
                        <div className="h-12 w-12 overflow-hidden rounded-xl border border-[#E6DFD2] bg-[#F4EFE6] sm:h-14 sm:w-14">
                          <img
                            src={CATEGORY_THUMBNAILS[categoryId]}
                            alt={copy.catalog.shortCategories[categoryId]}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span
                          className={`whitespace-nowrap text-[11px] sm:text-xs ${
                            isActive ? 'font-bold text-[#102A54]' : 'font-medium text-[#57534E]'
                          }`}
                        >
                          {copy.catalog.shortCategories[categoryId]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3. Popular Heading Row + 2-Column Mobile Product Cards IMMEDIATELY above the fold */}
            <section id="collection" className="bg-[#FAF7F2] pb-24 pt-6 sm:pb-24 sm:pt-8 lg:pb-14">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-lg font-bold text-[#171717] sm:text-2xl">
                    {copy.catalog.heading}
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      if (hasActiveFilters) {
                        handleClearFilters();
                      } else {
                        setShowFilterPanel((prev) => !prev);
                      }
                    }}
                    aria-label={hasActiveFilters ? copy.catalog.clearFilters : copy.catalog.filterButton}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6DFD2] bg-white text-[#102A54] shadow-sm transition-colors hover:border-[#B58D45]"
                  >
                    <ForwardArrowIcon className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Product Grid */}
                {filteredProducts.length === 0 ? (
                  <div className="mt-6 rounded-2xl border border-[#E6DFD2] bg-white p-8 text-center">
                    <p className="text-sm text-[#57534E]">
                      {hasActiveFilters ? copy.catalog.noResults : copy.catalog.emptyCategory}
                    </p>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={handleClearFilters}
                        className="mt-4 inline-flex items-center rounded-xl bg-[#102A54] px-4 py-2 text-xs font-semibold text-white hover:bg-[#183B75]"
                      >
                        {copy.catalog.clearFilters}
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-5 lg:grid-cols-3 lg:gap-7">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        lang={lang}
                        copy={copy}
                        isFavorite={favorites.includes(product.id)}
                        onToggleFavorite={handleToggleFavorite}
                        onAddToCart={handleAddToCart}
                        onInspectProduct={handleOpenProduct}
                      />
                    ))}
                  </div>
                )}

                {/* Ornamental Marketplace Divider matching mockup */}
                <div className="mt-10 text-center sm:mt-12">
                  <p className="text-xs font-medium text-[#78716C]">
                    {copy.catalog.marketplaceDivider}
                  </p>
                  <div className="mx-auto mt-3 flex max-w-xs items-center justify-center gap-2">
                    <span className="h-px flex-1 bg-[#E6DFD2]" />
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#D9C398]" />
                    <span className="h-2.5 w-2.5 rotate-45 border border-[#D9C398] bg-white" />
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#D9C398]" />
                    <span className="h-px flex-1 bg-[#E6DFD2]" />
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {activeSection === 'buyers' && buyersView !== 'shop' && buyersView !== 'contact' && (
        <div className="h-20 lg:hidden" aria-hidden="true" />
      )}
      {activeSection !== 'buyers' && (
        <div className="h-20 lg:hidden" aria-hidden="true" />
      )}

      <MobileBottomNav
        copy={copy}
        activeSection={activeSection}
        buyersView={buyersView}
        onSelectBuyers={() => {
          setActiveSection('buyers');
          setBuyersView('shop');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectProducers={() => {
          setActiveSection('producers');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectCustomOrder={() => {
          setActiveSection('buyers');
          setBuyersView('custom');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <ProductModal
        product={inspectedProduct}
        lang={lang}
        copy={copy}
        onClose={handleCloseProduct}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        lang={lang}
        copy={copy}
        items={cart}
        subtotalUsd={subtotalUsd}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        lang={lang}
        copy={copy}
        user={user}
        storeSettings={storeSettings}
        items={cart}
        subtotalUsd={subtotalUsd}
        onClose={() => setIsCheckoutOpen(false)}
        onBackToBag={() => {
          setIsCheckoutOpen(false);
          setIsCartOpen(true);
        }}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <BuyerOrdersModal
        isOpen={isOrdersModalOpen}
        lang={lang}
        copy={copy}
        orders={myOrders}
        onClose={() => setIsOrdersModalOpen(false)}
      />

      <OfflineIndicator copy={copy} />
    </div>
  );
}
