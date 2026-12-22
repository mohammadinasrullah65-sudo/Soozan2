import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { AdminPortal } from './components/AdminPortal';
import { BuyerOrdersModal } from './components/BuyerOrdersModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CommunityAidSection } from './components/CommunityAidSection';
import { CommunityTrustSection } from './components/CommunityTrustSection';
import { CustomRequestSection } from './components/CustomRequestSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OfflineIndicator } from './components/PWAInstallButton';
import { ProducerPortal } from './components/ProducerPortal';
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

const CATEGORY_ORDER: CategoryId[] = [
  'all',
  'carpets',
  'embroidery',
  'jewelry',
  'pottery',
];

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
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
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

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return storefrontProducts;
    return storefrontProducts.filter((product) => product.category === activeCategory);
  }, [activeCategory, storefrontProducts]);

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

  return (
    <div className="min-h-screen bg-white text-[#171717]">
      <Header
        lang={lang}
        copy={copy}
        activeSection={activeSection}
        cartCount={cartCount}
        ordersCount={myOrders.length}
        user={user}
        isAdmin={isAdmin}
        onChangeLanguage={handleChangeLanguage}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrders={() => setIsOrdersModalOpen(true)}
        onSignIn={() => void signInWithGoogle()}
        onSignOut={() => void signOutAccount()}
        onSelectSection={setActiveSection}
      />

      {activeSection !== 'buyers' && (
        <div className="border-b border-[#E6DFD2] bg-[#FAF7F2]">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => {
                setActiveSection('buyers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102A54] transition-colors hover:text-[#B58D45]"
            >
              <BackArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.menu.backToStore}</span>
            </button>

            <span className="text-xs font-medium text-[#57534E]">
              {activeSection === 'producers'
                ? copy.sections.producersTab
                : copy.sections.adminTab}
            </span>
          </div>
        </div>
      )}

      <main>
        {activeSection === 'producers' ? (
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
          />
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
          />
        ) : (
          <>
            <Hero
              lang={lang}
              copy={copy}
              onOpenProducers={() => {
                setActiveSection('producers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Buyers Collection Section */}
            <section id="collection" className="bg-white py-16 sm:py-20 lg:py-24">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-6 border-b border-[#E6DFD2] pb-8 lg:flex-row lg:items-end">
                  <div className="max-w-2xl">
                    <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-semibold text-[#102A54]">
                      {copy.catalog.heading}
                    </h2>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#57534E]">
                      {copy.catalog.subheading}
                    </p>
                  </div>

                  <a
                    href="#custom-order"
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center border border-[#102A54] bg-[#FAF7F2] px-5 py-2 text-xs font-semibold text-[#102A54] transition-colors hover:bg-[#102A54] hover:text-white whitespace-nowrap"
                  >
                    {copy.customRequests.ctaScrollButton}
                  </a>
                </div>

                {/* Category Filter Tabs */}
                <div
                  role="tablist"
                  aria-label={copy.catalog.heading}
                  className="mt-8 flex flex-wrap gap-2"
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
                        className={`min-h-[40px] border px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'border-[#102A54] bg-[#102A54] text-white'
                            : 'border-[#E6DFD2] bg-[#FAF7F2] text-[#102A54] hover:border-[#B58D45] hover:bg-[#F4EFE6]'
                        }`}
                      >
                        {copy.catalog.categories[categoryId]}
                      </button>
                    );
                  })}
                </div>

                {/* Product Grid */}
                {filteredProducts.length === 0 ? (
                  <p className="mt-12 text-center text-sm text-[#57534E]">
                    {copy.catalog.emptyCategory}
                  </p>
                ) : activeCategory === 'all' && filteredProducts.length === 5 ? (
                  <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6 lg:gap-8">
                    {filteredProducts.map((product, index) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        lang={lang}
                        copy={copy}
                        onAddToCart={handleAddToCart}
                        onInspectProduct={setInspectedProduct}
                        className={index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        lang={lang}
                        copy={copy}
                        onAddToCart={handleAddToCart}
                        onInspectProduct={setInspectedProduct}
                      />
                    ))}
                  </div>
                )}
              </div>
            </section>

            <CustomRequestSection
              lang={lang}
              copy={copy}
              user={user}
              customRequests={publicCustomRequests}
            />

            <CommunityTrustSection
              lang={lang}
              copy={copy}
              user={user}
              isAdmin={isAdmin}
              approvedReviews={approvedReviews}
              approvedPayoutConfirmations={approvedPayoutConfirmations}
              onOpenArtisanConfirm={() => {
                setActiveSection('producers');
                window.setTimeout(() => {
                  document.getElementById('payout-confirmation')?.scrollIntoView({
                    behavior: 'smooth',
                  });
                }, 80);
              }}
            />

            <CommunityAidSection copy={copy} storeSettings={storeSettings} />

            <AboutSection copy={copy} />
          </>
        )}
      </main>

      <Footer
        copy={copy}
        storeSettings={storeSettings}
        onSelectSection={setActiveSection}
      />

      <ProductModal
        product={inspectedProduct}
        lang={lang}
        copy={copy}
        onClose={() => setInspectedProduct(null)}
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
