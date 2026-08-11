import React, { useState, useMemo, useEffect } from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { CategoryCircleList } from './components/CategoryCircleList';
import { IncredibleOffers } from './components/IncredibleOffers';
import { PromoBanners } from './components/PromoBanners';
import { ProductGrid } from './components/ProductGrid';
import { FilterSidebar } from './components/FilterSidebar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { LoginModal } from './components/LoginModal';
import { WishlistModal } from './components/WishlistModal';
import { CompareModal } from './components/CompareModal';
import { UserProfileModal } from './components/UserProfileModal';
import { QuickContactWidget } from './components/QuickContactWidget';
import { ContactModal } from './components/ContactModal';
import { DEFAULT_CONTACT_SETTINGS } from './data/contact';
import { FlashSaleTimer } from './components/FlashSaleTimer';
import { AIAssistantDrawer } from './components/AIAssistantDrawer';
import { PashaClubModal } from './components/PashaClubModal';
import { SEOHead } from './components/SEOHead';
import { AdminLoginModal } from './components/AdminLoginModal';
import { Footer } from './components/Footer';
import { AdminPanel } from './components/admin/AdminPanel';
import { BlogSection } from './components/BlogSection';
import { DidYouKnowSection } from './components/DidYouKnowSection';
import { ProductPage } from './components/ProductPage';
import { SEOMetaController } from './components/SEOMetaController';
import { SEOSiloFooter } from './components/SEOSiloFooter';
import { SEOInspectorModal } from './components/SEOInspectorModal';
import { ProgrammaticTopicPage } from './components/ProgrammaticTopicPage';
import { SitemapModal } from './components/SitemapModal';
import { QuickSectionHub } from './components/QuickSectionHub';
import { ProductComparisonModal } from './components/ProductComparisonModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { PriceAlertModal } from './components/PriceAlertModal';

import { INITIAL_PRODUCTS } from './data/products';
import { INITIAL_ORDERS } from './data/orders';
import { INITIAL_COMPETITORS, INITIAL_AI_MEMORIES } from './data/competitors';
import { HERO_BANNERS } from './data/banners';
import { CartItem, FilterState, Product, UserProfile, Order, Banner, CompetitorData, AILearningMemory, OrderStatus, ContactSettings } from './types';

import { 
  subscribeAdminPasswordHash, 
  updateAdminPasswordInFirestore,
  subscribeProducts,
  saveProductToFirestore,
  deleteProductFromFirestore,
  subscribeOrders,
  saveOrderToFirestore,
  subscribeBanners,
  saveBannerToFirestore,
  deleteBannerFromFirestore,
  subscribeContactSettings,
  saveContactSettingsToFirestore
} from './lib/firestoreService';

export default function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [banners, setBanners] = useState<Banner[]>(HERO_BANNERS);
  const [competitors, setCompetitors] = useState<CompetitorData[]>(INITIAL_COMPETITORS);
  const [memories, setMemories] = useState<AILearningMemory[]>(INITIAL_AI_MEMORIES);

  // View state: is Admin Panel open? (Session stored in sessionStorage for security)
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(() => {
    return sessionStorage.getItem('pasha_admin_session') === 'true';
  });
  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState(false);
  const [adminPasswordHash, setAdminPasswordHash] = useState<string>('');

  // Contact & Social Settings State
  const [contactSettings, setContactSettings] = useState<ContactSettings>(() => {
    const saved = localStorage.getItem('pasha_contact_settings');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return DEFAULT_CONTACT_SETTINGS;
  });

  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleUpdateContactSettings = (newSettings: ContactSettings) => {
    setContactSettings(newSettings);
    localStorage.setItem('pasha_contact_settings', JSON.stringify(newSettings));
    saveContactSettingsToFirestore(newSettings);
  };

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('pasha_cart');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [];
  });

  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('pasha_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return {
      name: 'مهمان',
      phone: '',
      email: '',
      address: '',
      city: '',
      postalCode: '',
      walletBalance: 0,
      isLoggedIn: false
    };
  });

  // Wishlist, Compare, Profile Modal States
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('pasha_wishlist');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [];
  });

  const handleLoginSuccess = (name: string, phone: string, profileDetails?: Partial<UserProfile>) => {
    setUser(prev => {
      const updated: UserProfile = {
        ...prev,
        name,
        phone,
        ...(profileDetails || {}),
        isLoggedIn: true
      };
      localStorage.setItem('pasha_user', JSON.stringify(updated));
      return updated;
    });
  };

  const handleLogout = () => {
    const guestUser: UserProfile = {
      name: 'مهمان',
      phone: '',
      email: '',
      address: '',
      city: '',
      postalCode: '',
      walletBalance: 0,
      isLoggedIn: false
    };
    setUser(guestUser);
    localStorage.removeItem('pasha_user');
  };

  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [compareProduct, setCompareProduct] = useState<Product | null>(null);
  const [isUserProfileOpen, setIsUserProfileOpen] = useState(false);

  // Sync cart & wishlist to local storage
  useEffect(() => {
    localStorage.setItem('pasha_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('pasha_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  // AI Assistant, Pasha Club & SEO Modal States
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [isPashaClubOpen, setIsPashaClubOpen] = useState(false);
  const [isSEOModalOpen, setIsSEOModalOpen] = useState(false);
  const [isSitemapModalOpen, setIsSitemapModalOpen] = useState(false);

  // Advanced Interactive Feature States
  const [isComparisonModalOpen, setIsComparisonModalOpen] = useState(false);
  const [comparisonProducts, setComparisonProducts] = useState<Product[]>(() => [
    INITIAL_PRODUCTS[0],
    INITIAL_PRODUCTS[1],
  ]);
  const [isOrderTrackerModalOpen, setIsOrderTrackerModalOpen] = useState(false);
  const [isPriceAlertModalOpen, setIsPriceAlertModalOpen] = useState(false);

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const handleOpenCompareWithProduct = (product?: Product) => {
    if (product) setCompareProduct(product);
    setIsCompareOpen(true);
  };
  // Active Hash Route state
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || 'home';
  });

  useEffect(() => {
    const checkRoute = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'admin' || window.location.pathname.includes('/admin') || window.location.search.includes('admin=true')) {
        const hasSession = sessionStorage.getItem('pasha_admin_session') === 'true';
        if (hasSession) {
          setIsAdminOpen(true);
        } else {
          setIsAdminLoginModalOpen(true);
        }
      }
      setCurrentRoute(hash || 'home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    checkRoute();
    window.addEventListener('hashchange', checkRoute);

    // Subscribe to Firestore Admin Password Hash
    const unsubscribePass = subscribeAdminPasswordHash((remoteHash) => {
      if (remoteHash) {
        setAdminPasswordHash(remoteHash);
      }
    });

    // Subscribe to Firestore Products
    const unsubscribeProducts = subscribeProducts(INITIAL_PRODUCTS, (remoteProducts) => {
      if (remoteProducts && remoteProducts.length > 0) {
        setProducts(remoteProducts);
      }
    });

    // Subscribe to Firestore Orders
    const unsubscribeOrders = subscribeOrders(INITIAL_ORDERS, (remoteOrders) => {
      if (remoteOrders && remoteOrders.length > 0) {
        setOrders(remoteOrders);
      }
    });

    // Subscribe to Firestore Banners
    const unsubscribeBanners = subscribeBanners(HERO_BANNERS, (remoteBanners) => {
      if (remoteBanners && remoteBanners.length > 0) {
        setBanners(remoteBanners);
      }
    });

    // Subscribe to Firestore Contact Settings
    const unsubscribeContact = subscribeContactSettings(DEFAULT_CONTACT_SETTINGS, (remoteContact) => {
      if (remoteContact) {
        setContactSettings(remoteContact);
      }
    });

    return () => {
      window.removeEventListener('hashchange', checkRoute);
      unsubscribePass();
      unsubscribeProducts();
      unsubscribeOrders();
      unsubscribeBanners();
      unsubscribeContact();
    };
  }, []);

  const handleUpdateAdminPassword = (newPassHash: string) => {
    setAdminPasswordHash(newPassHash);
    updateAdminPasswordInFirestore(newPassHash);
  };

  const handleExitAdmin = () => {
    sessionStorage.removeItem('pasha_admin_session');
    setIsAdminOpen(false);
    if (window.location.hash === '#admin' || window.location.hash === 'admin') {
      window.location.hash = 'home';
    }
  };

  // Admin Actions with Firestore Sync
  const handleUpdateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
    saveProductToFirestore(updated);
  };

  const handleAddProduct = (newProd: Product) => {
    setProducts(prev => [newProd, ...prev]);
    saveProductToFirestore(newProd);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    deleteProductFromFirestore(productId);
  };

  const handleUpdateProductsBatch = (updater: (prev: Product[]) => Product[]) => {
    setProducts(prev => {
      const next = updater(prev);
      next.forEach(p => saveProductToFirestore(p));
      return next;
    });
  };

  const handleUpdateOrdersBatch = (updater: (prev: Order[]) => Order[]) => {
    setOrders(prev => {
      const next = updater(prev);
      next.forEach(o => saveOrderToFirestore(o));
      return next;
    });
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => {
      const updated = prev.map(o => o.id === orderId ? { ...o, status } : o);
      const target = updated.find(o => o.id === orderId);
      if (target) saveOrderToFirestore(target);
      return updated;
    });
  };

  const handleUpdateUserWallet = (newBalance: number) => {
    setUser(u => ({ ...u, walletBalance: newBalance }));
  };

  const handleAddBanner = (banner: Banner) => {
    setBanners(prev => [...prev, banner]);
    saveBannerToFirestore(banner);
  };

  const handleDeleteBanner = (bannerId: string) => {
    setBanners(prev => prev.filter(b => b.id !== bannerId));
    deleteBannerFromFirestore(bannerId);
  };

  const handleAddMemory = (mem: AILearningMemory) => {
    setMemories(prev => [mem, ...prev]);
  };

  // Filters State
  const [filter, setFilter] = useState<FilterState>({
    category: 'all',
    brand: 'all',
    minPrice: 0,
    maxPrice: 80000000,
    inStockOnly: false,
    incredibleOffersOnly: false,
    sortBy: 'popular',
    searchQuery: ''
  });

  // Modals state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCPanelModalOpen, setIsCPanelModalOpen] = useState(false);

  // Available brands derived from products
  const availableBrands = useMemo(() => {
    const brands = Array.from(new Set(products.map(p => p.brand)));
    return brands;
  }, [products]);

  // Filtered and sorted products calculation
  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        if (filter.category !== 'all' && p.category !== filter.category) return false;
        if (filter.brand !== 'all' && p.brand !== filter.brand) return false;
        if (p.price > filter.maxPrice) return false;
        if (filter.inStockOnly && p.stock <= 0) return false;
        if (filter.incredibleOffersOnly && !p.isIncredibleOffer) return false;
        if (filter.searchQuery.trim()) {
          const q = filter.searchQuery.trim().toLowerCase();
          const matchTitle = p.title.toLowerCase().includes(q);
          const matchBrand = p.brand.toLowerCase().includes(q);
          const matchEn = p.titleEn?.toLowerCase().includes(q);
          if (!matchTitle && !matchBrand && !matchEn) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (filter.sortBy === 'popular') return b.rating - a.rating;
        if (filter.sortBy === 'bestselling') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        if (filter.sortBy === 'cheapest') return a.price - b.price;
        if (filter.sortBy === 'expensive') return b.price - a.price;
        if (filter.sortBy === 'newest') return b.id.localeCompare(a.id);
        return 0;
      });
  }, [products, filter]);

  // Cart actions
  const handleAddToCart = (product: Product, selectedColor?: { name: string; hex: string }) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        return [...prev, { product, selectedColor: selectedColor || product.colors?.[0], quantity: 1 }];
      }
    });
    setIsCartDrawerOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item => (item.product.id === productId ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleOrderComplete = () => {
    // Add new order record
    const newOrd: Order = {
      id: 'ord-' + Date.now(),
      trackingCode: 'PASHA-' + Math.floor(10000000 + Math.random() * 90000000),
      customerName: user.name,
      customerPhone: user.phone,
      address: user.address,
      items: cartItems,
      totalPrice: cartItems.reduce((acc, i) => acc + i.product.price * i.quantity, 0),
      paymentMethod: 'wallet',
      status: 'processing',
      createdAt: new Date().toLocaleDateString('fa-IR') + ' - ' + new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
    };
    setOrders(prev => [newOrd, ...prev]);
    saveOrderToFirestore(newOrd);
    setCartItems([]);
  };

  const cartProductIds = useMemo(() => cartItems.map(item => item.product.id), [cartItems]);

  // If Admin view is active, render full AdminPanel component!
  if (isAdminOpen) {
    return (
      <AdminPanel
        products={products}
        orders={orders}
        user={user}
        banners={banners}
        competitors={competitors}
        memories={memories}
        contactSettings={contactSettings}
        onUpdateContactSettings={handleUpdateContactSettings}
        onUpdateProductsBatch={handleUpdateProductsBatch}
        onUpdateOrdersBatch={handleUpdateOrdersBatch}
        onUpdateProduct={handleUpdateProduct}
        onAddProduct={handleAddProduct}
        onDeleteProduct={handleDeleteProduct}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onUpdateUserWallet={handleUpdateUserWallet}
        onAddBanner={handleAddBanner}
        onDeleteBanner={handleDeleteBanner}
        onAddMemory={handleAddMemory}
        onExitAdmin={handleExitAdmin}
        onUpdateAdminPassword={handleUpdateAdminPassword}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-vazir flex flex-col justify-between selection:bg-red-100 selection:text-digi-red">
      {/* Header */}
      <Header
        cartItems={cartItems}
        wishlistCount={wishlistIds.length}
        user={user}
        selectedCategory={filter.category}
        onSelectCategory={(catId) => setFilter(f => ({ ...f, category: catId }))}
        searchQuery={filter.searchQuery}
        onSearchChange={(query) => setFilter(f => ({ ...f, searchQuery: query }))}
        onOpenCart={() => setIsCartDrawerOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenUserProfile={() => setIsUserProfileOpen(true)}
        onOpenCompare={() => setIsComparisonModalOpen(true)}
        onOpenOrderTracker={() => setIsOrderTrackerModalOpen(true)}
        onOpenPriceAlert={() => setIsPriceAlertModalOpen(true)}
        onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
        onOpenPashaClub={() => setIsPashaClubOpen(true)}
        onOpenSEOModal={() => setIsSEOModalOpen(true)}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onOpenContactModal={() => setIsContactModalOpen(true)}
        onOpenAdmin={() => {
          window.location.hash = 'admin';
          setIsAdminLoginModalOpen(true);
        }}
        products={products}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onUpdateCartQuantity={handleUpdateCartQuantity}
        onRemoveCartItem={handleRemoveCartItem}
      />

      {/* Dynamic SEO Meta & Schema Controller */}
      <SEOMetaController
        currentRoute={currentRoute}
        selectedProduct={selectedProduct}
        allProducts={products}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentRoute.startsWith('blog') ? (
          <BlogSection
            articleId={currentRoute.replace('blog/', '').replace('blog', '')}
            allProducts={products}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onNavigate={(route) => {
              window.location.hash = route;
            }}
          />
        ) : currentRoute.startsWith('did-you-know') ? (
          <DidYouKnowSection
            itemId={currentRoute.replace('did-you-know/', '').replace('did-you-know', '')}
            allProducts={products}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onNavigate={(route) => {
              window.location.hash = route;
            }}
          />
        ) : currentRoute.startsWith('topic/') ? (
          <ProgrammaticTopicPage
            slug={currentRoute.replace('topic/', '')}
            allProducts={products}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToCart={(p) => handleAddToCart(p)}
            onNavigate={(route) => {
              window.location.hash = route;
            }}
          />
        ) : currentRoute.startsWith('product/') ? (
          <ProductPage
            product={products.find(p => p.id === currentRoute.replace('product/', '')) || products[0]}
            allProducts={products}
            onAddToCart={(p, col) => handleAddToCart(p, col)}
            isInCart={cartProductIds.includes(currentRoute.replace('product/', ''))}
            isWishlisted={wishlistIds.includes(currentRoute.replace('product/', ''))}
            onToggleWishlist={handleToggleWishlist}
            onOpenCompare={(p) => handleOpenCompareWithProduct(p)}
            onNavigate={(route) => {
              window.location.hash = route;
            }}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />
        ) : (
          <>
            {/* Pasha Quick Hub - Sections and Pages */}
            <QuickSectionHub
              onNavigate={(route) => {
                window.location.hash = route;
              }}
              onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
              onOpenSEOInspector={() => setIsSEOModalOpen(true)}
              onOpenSitemap={() => setIsSitemapModalOpen(true)}
              onOpenComparison={() => setIsComparisonModalOpen(true)}
              onOpenOrderTracker={() => setIsOrderTrackerModalOpen(true)}
              onOpenPriceAlert={() => setIsPriceAlertModalOpen(true)}
            />

            {/* Main Hero Slider */}
            <HeroSlider
              banners={banners}
              onBannerClick={() => {
                setFilter(f => ({ ...f, incredibleOffersOnly: true }));
                const el = document.getElementById('incredible-offers');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* Categories Circular Avatar List */}
            <CategoryCircleList
              selectedCategory={filter.category}
              onSelectCategory={(catId) => setFilter(f => ({ ...f, category: catId }))}
            />

            {/* Digikala Signature Incredible Offers Red Slider */}
            <IncredibleOffers
              products={products}
              onSelectProduct={(p) => {
                setSelectedProduct(p);
                window.location.hash = `#product/${p.id}`;
              }}
              onAddToCart={(p) => handleAddToCart(p)}
            />

            {/* Promo Grid Banners */}
            <PromoBanners
              onSelectCategory={(catId) => setFilter(f => ({ ...f, category: catId }))}
            />

            {/* Live Flash Sale Timer Section */}
            <div className="max-w-7xl mx-auto px-4 my-6">
              <FlashSaleTimer
                products={products}
                onSelectProduct={(p) => {
                  setSelectedProduct(p);
                  window.location.hash = `#product/${p.id}`;
                }}
                onAddToCart={(p) => handleAddToCart(p)}
              />
            </div>

            {/* Main Products Catalog Section */}
            <div id="catalog" className="max-w-7xl mx-auto px-4 my-8">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Filter Sidebar */}
                <FilterSidebar
                  filter={filter}
                  onFilterChange={(newF) => setFilter(f => ({ ...f, ...newF }))}
                  onResetFilter={() =>
                    setFilter({
                      category: 'all',
                      brand: 'all',
                      minPrice: 0,
                      maxPrice: 80000000,
                      inStockOnly: false,
                      incredibleOffersOnly: false,
                      sortBy: 'popular',
                      searchQuery: ''
                    })
                  }
                  availableBrands={availableBrands}
                />

                {/* Product Grid */}
                <ProductGrid
                  products={filteredProducts}
                  filter={filter}
                  onFilterChange={(newF) => setFilter(f => ({ ...f, ...newF }))}
                  onSelectProduct={(p) => {
                    setSelectedProduct(p);
                    window.location.hash = `#product/${p.id}`;
                  }}
                  onAddToCart={(p) => handleAddToCart(p)}
                  cartProductIds={cartProductIds}
                  wishlistIds={wishlistIds}
                  onToggleWishlist={handleToggleWishlist}
                />
              </div>
            </div>
          </>
        )}
      </main>

      {/* Product Detail Popup Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, col) => handleAddToCart(p, col)}
        isInCart={selectedProduct ? cartProductIds.includes(selectedProduct.id) : false}
        onOpenCompare={(p) => handleOpenCompareWithProduct(p)}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Wishlist Modal */}
      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={products.filter(p => wishlistIds.includes(p.id))}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={(p) => handleAddToCart(p)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* Product Comparison Modal */}
      <CompareModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        allProducts={products}
        initialProduct={compareProduct}
      />

      {/* User Profile & Active Orders Tracking Modal */}
      <UserProfileModal
        isOpen={isUserProfileOpen}
        onClose={() => setIsUserProfileOpen(false)}
        user={user}
        orders={orders}
        onUpdateWallet={handleUpdateUserWallet}
        onLogout={handleLogout}
      />

      {/* Quick Contact & Support Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        contactSettings={contactSettings}
      />

      {/* Floating Quick Support Contact Action Button */}
      <QuickContactWidget
        contactSettings={contactSettings}
        onOpenContactModal={() => setIsContactModalOpen(true)}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartDrawerOpen}
        onClose={() => setIsCartDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartDrawerOpen(false);
          setIsCheckoutModalOpen(true);
        }}
      />

      {/* Checkout Simulator Modal */}
      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        cartItems={cartItems}
        user={user}
        onOrderComplete={handleOrderComplete}
      />

      {/* Login / Registration Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        user={user}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Pasha AI Shopping Assistant Drawer */}
      <AIAssistantDrawer
        isOpen={isAIAssistantOpen}
        onClose={() => setIsAIAssistantOpen(false)}
        products={products}
        onAddToCart={(p) => handleAddToCart(p)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* Pasha Club Spin Wheel Modal */}
      <PashaClubModal
        isOpen={isPashaClubOpen}
        onClose={() => setIsPashaClubOpen(false)}
        user={user}
        onUpdateWallet={handleUpdateUserWallet}
      />

      {/* Google SEO & Schema JSON-LD Inspector */}
      <SEOInspectorModal
        isOpen={isSEOModalOpen}
        onClose={() => setIsSEOModalOpen(false)}
        currentRoute={currentRoute}
        selectedProduct={selectedProduct}
      />

      {/* Google XML Sitemap Inspector Modal */}
      <SitemapModal
        isOpen={isSitemapModalOpen}
        onClose={() => setIsSitemapModalOpen(false)}
        allProducts={products}
        onNavigate={(route) => {
          window.location.hash = route;
        }}
      />

      {/* Product Comparison Modal */}
      <ProductComparisonModal
        isOpen={isComparisonModalOpen}
        onClose={() => setIsComparisonModalOpen(false)}
        allProducts={products}
        comparisonProducts={comparisonProducts}
        onRemoveProduct={(id) => setComparisonProducts((prev) => prev.filter((p) => p.id !== id))}
        onAddProduct={(p) => setComparisonProducts((prev) => [...prev, p])}
        onAddToCart={(p) => handleAddToCart(p)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* Order Tracker Modal */}
      <OrderTrackerModal
        isOpen={isOrderTrackerModalOpen}
        onClose={() => setIsOrderTrackerModalOpen(false)}
        allOrders={orders}
      />

      {/* Price Drop Alert Modal */}
      <PriceAlertModal
        isOpen={isPriceAlertModalOpen}
        onClose={() => setIsPriceAlertModalOpen(false)}
        product={selectedProduct}
        allProducts={products}
      />

      {/* Admin Password Login Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginModalOpen}
        onClose={() => setIsAdminLoginModalOpen(false)}
        currentPasswordHash={adminPasswordHash}
        onSuccess={() => {
          sessionStorage.setItem('pasha_admin_session', 'true');
          setIsAdminLoginModalOpen(false);
          setIsAdminOpen(true);
        }}
      />

      {/* Floating AI Shopping Assistant Widget Button */}
      <button
        onClick={() => setIsAIAssistantOpen(true)}
        className="fixed bottom-6 left-6 z-40 flex items-center gap-2.5 bg-gradient-to-r from-purple-700 via-indigo-600 to-purple-800 hover:from-purple-800 hover:to-indigo-900 text-white px-4 py-3 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95 cursor-pointer ring-4 ring-purple-300/40 group"
        title="گفتگو با هوش مصنوعی پاشا"
      >
        <div className="relative">
          <Bot className="w-6 h-6 text-amber-300 group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
          </span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-xs font-black tracking-tight flex items-center gap-1">
            <span>هوش مصنوعی پاشا</span>
            <Sparkles className="w-3 h-3 text-amber-300" />
          </span>
          <span className="text-[10px] text-purple-200">مشاور آنلاین خرید</span>
        </div>
      </button>

      {/* SEO Keyword Silo & Link Hub */}
      <SEOSiloFooter
        onNavigate={(route) => {
          window.location.hash = route;
        }}
      />

      {/* Footer */}
      <Footer
        onOpenAdmin={() => {
          window.location.hash = 'admin';
          setIsAdminLoginModalOpen(true);
        }}
        onOpenSitemapModal={() => setIsSitemapModalOpen(true)}
        onOpenOrderTracker={() => setIsOrderTrackerModalOpen(true)}
        onOpenComparison={() => setIsComparisonModalOpen(true)}
        onOpenPriceAlert={() => setIsPriceAlertModalOpen(true)}
        onOpenContactModal={() => setIsContactModalOpen(true)}
      />
    </div>
  );
}

