import React, { useState } from 'react';
import { 
  Search, 
  ShoppingCart, 
  User, 
  MapPin, 
  ChevronDown, 
  Menu, 
  Sparkles, 
  Flame, 
  Percent, 
  HelpCircle, 
  Newspaper,
  Server, 
  X,
  Phone,
  CheckCircle2,
  Trash2,
  Plus,
  Minus,
  Heart,
  Scale,
  Store,
  ShieldCheck,
  Bot,
  Gift,
  Globe,
  PackageSearch,
  Bell
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { CartItem, Product, UserProfile } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';

interface HeaderProps {
  cartItems: CartItem[];
  wishlistCount?: number;
  user: UserProfile;
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenCart: () => void;
  onOpenWishlist?: () => void;
  onOpenUserProfile?: () => void;
  onOpenCompare?: () => void;
  onOpenOrderTracker?: () => void;
  onOpenPriceAlert?: () => void;
  onOpenAIAssistant?: () => void;
  onOpenPashaClub?: () => void;
  onOpenSEOModal?: () => void;
  onOpenLogin: () => void;
  onOpenCPanelModal?: () => void;
  onOpenAdmin: () => void;
  onOpenContactModal?: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onUpdateCartQuantity: (productId: string, qty: number) => void;
  onRemoveCartItem: (productId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartItems,
  wishlistCount = 0,
  user,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onOpenWishlist,
  onOpenUserProfile,
  onOpenCompare,
  onOpenOrderTracker,
  onOpenPriceAlert,
  onOpenAIAssistant,
  onOpenPashaClub,
  onOpenSEOModal,
  onOpenLogin,
  onOpenCPanelModal,
  onOpenAdmin,
  onOpenContactModal,
  products,
  onSelectProduct,
  onUpdateCartQuantity,
  onRemoveCartItem
}) => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [activeCategoryHover, setActiveCategoryHover] = useState(CATEGORIES[0].id);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('تهران');
  const [isCartPreviewHovered, setIsCartPreviewHovered] = useState(false);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartPrice = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Search autocomplete items
  const searchResults = searchQuery.trim()
    ? products.filter(
        p =>
          p.title.includes(searchQuery) ||
          p.brand.includes(searchQuery) ||
          (p.titleEn && p.titleEn.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  const cities = ['تهران', 'کرج', 'اصفهان', 'شیراز', 'تبریز', 'مشهد', 'اهواز', 'قم', 'رشت', 'کرمانشاه'];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-gray-100">
      {/* Top Announcement Bar */}
      <div className="bg-slate-900 text-white text-xs py-1.5 px-4 text-center flex items-center justify-between">
        <div className="hidden md:flex items-center gap-2 text-slate-300">
          <Phone className="w-3.5 h-3.5 text-red-400" />
          <span>پشتیبانی ۲۴ ساعته: ۰۲۱-۶۱۹۳۰۰۰۰</span>
        </div>
        <div className="mx-auto md:mx-0 flex items-center gap-2">
          <span className="bg-red-500 text-white px-2 py-0.5 rounded-full font-bold text-[10px]">فروشگاه پاشا</span>
          <span>ارسال رایگان برای سفارش‌های بالای ۵۰۰ هزار تومان</span>
        </div>
        <div className="hidden md:block text-slate-400 text-[11px]">
          ۷ روز ضمانت بازگشت کالا
        </div>
      </div>

      {/* Main Header Middle Row */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-3 flex items-center justify-between gap-2 sm:gap-4 overflow-hidden">
        {/* Logo */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button 
            onClick={() => {
              onSelectCategory('all');
              onSearchChange('');
              window.location.hash = '';
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group cursor-pointer text-right"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-red-500 rounded-xl flex items-center justify-center text-white font-extrabold text-lg sm:text-xl shadow-md group-hover:bg-red-600 transition-colors">
              پاشا
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-xl sm:text-2xl font-black text-red-500 tracking-tight leading-none">pasha</span>
              <span className="text-[9px] sm:text-[10px] text-gray-500 font-medium">فروشگاه آنلاین</span>
            </div>
          </button>
        </div>

        {/* Search Input Box */}
        <div className="flex-1 max-w-xl relative min-w-[120px]">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              placeholder="جستجو در پاشا (کالا، برند)..."
              className="w-full bg-gray-100 hover:bg-gray-100/80 focus:bg-white text-gray-800 text-xs sm:text-sm rounded-xl py-2 sm:py-2.5 pr-9 sm:pr-11 pl-3 sm:pl-4 outline-none border border-transparent focus:border-red-400 transition-all duration-200"
            />
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 absolute right-2.5 sm:right-3.5 top-2.5 sm:top-3" />
            {searchQuery && (
              <button 
                onClick={() => onSearchChange('')}
                className="absolute left-2.5 sm:left-3 top-2.5 sm:top-3 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Search Dropdown Results */}
          {isSearchFocused && searchResults.length > 0 && (
            <div className="absolute top-full right-0 left-0 mt-1 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 p-2">
              <div className="text-xs text-gray-400 px-3 py-1.5 font-bold">نتایج پیشنهادی جستجو</div>
              {searchResults.map(p => (
                <button
                  key={p.id}
                  onClick={() => {
                    onSelectProduct(p);
                    setIsSearchFocused(false);
                  }}
                  className="w-full flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl transition-colors text-right cursor-pointer"
                >
                  <img src={p.image} alt={p.title} referrerPolicy="no-referrer" className="w-12 h-12 object-cover rounded-lg border border-gray-100" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">{p.title}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">{p.brand} | {formatPrice(p.price)}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Controls: Location, User, Cart */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Location Selector */}
          <button
            onClick={() => setIsLocationModalOpen(true)}
            className="hidden lg:flex items-center gap-1 text-xs text-gray-700 hover:bg-gray-100 py-2 px-2.5 rounded-xl transition-colors cursor-pointer border border-gray-200"
          >
            <MapPin className="w-3.5 h-3.5 text-gray-500" />
            <span className="truncate max-w-[100px]">{selectedCity}</span>
            <ChevronDown className="w-3 h-3 text-gray-400" />
          </button>

          {/* AI Shopping Assistant Button */}
          {onOpenAIAssistant && (
            <button
              onClick={onOpenAIAssistant}
              className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-700 hover:to-indigo-800 text-white text-xs font-black py-2 px-2.5 sm:px-3 rounded-xl transition-all cursor-pointer shadow-md ring-1 ring-purple-300/50"
              title="دستیار هوشمند مشاوره خرید پاشا"
            >
              <Bot className="w-4 h-4 text-amber-300" />
              <span className="hidden md:inline">هوش مصنوعی</span>
            </button>
          )}

          {/* Pasha Club Spin Wheel Button */}
          {onOpenPashaClub && (
            <button
              onClick={onOpenPashaClub}
              className="hidden lg:flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-black py-2 px-2.5 rounded-xl transition-all cursor-pointer shadow-sm"
              title="باشگاه مشتریان و گردونه شانس"
            >
              <Gift className="w-3.5 h-3.5" />
              <span>گردونه</span>
            </button>
          )}

          {/* Admin Panel Button */}
          <button
            onClick={onOpenAdmin}
            className="hidden md:flex items-center gap-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-black py-2 px-2.5 rounded-xl transition-all cursor-pointer shadow-sm border border-slate-700"
            title="ورود به پنل مدیریت سیستم"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>مدیریت</span>
          </button>

          {/* Wishlist Button */}
          {onOpenWishlist && (
            <button
              onClick={onOpenWishlist}
              className="relative p-2 sm:p-2.5 bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-digi-red rounded-xl transition-colors flex items-center justify-center cursor-pointer border border-gray-200"
              title="لیست علاقه‌مندی‌ها"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -left-1.5 bg-digi-red text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-md">
                  {toPersianDigits(wishlistCount)}
                </span>
              )}
            </button>
          )}

          {/* User Account Button */}
          <button
            onClick={() => {
              if (user.isLoggedIn && onOpenUserProfile) {
                onOpenUserProfile();
              } else {
                onOpenLogin();
              }
            }}
            className="flex items-center gap-1.5 bg-gray-50 hover:bg-gray-100 text-gray-800 text-xs font-bold py-2 px-2.5 sm:px-3 rounded-xl transition-colors border border-gray-200 cursor-pointer"
          >
            <User className="w-4 h-4 text-gray-600" />
            <span className="hidden sm:inline truncate max-w-[100px]">
              {user.isLoggedIn ? user.name : 'ورود'}
            </span>
          </button>

          {/* Shopping Cart Button */}
          <div 
            className="relative"
            onMouseEnter={() => setIsCartPreviewHovered(true)}
            onMouseLeave={() => setIsCartPreviewHovered(false)}
          >
            <button
              onClick={onOpenCart}
              className="relative p-2 sm:p-2.5 bg-red-50 hover:bg-red-100 text-digi-red rounded-xl transition-colors flex items-center justify-center cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -left-1.5 bg-digi-red text-white text-[10px] sm:text-[11px] font-extrabold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shadow-md">
                  {toPersianDigits(totalCartCount)}
                </span>
              )}
            </button>

            {/* Quick Hover Cart Dropdown */}
            {isCartPreviewHovered && cartItems.length > 0 && (
              <div className="absolute left-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 text-xs font-bold text-gray-700">
                  <span>سبد خرید شما ({toPersianDigits(totalCartCount)} کالا)</span>
                  <button onClick={onOpenCart} className="text-digi-red hover:underline">مشاهده سبد</button>
                </div>
                <div className="max-h-60 overflow-y-auto divide-y divide-gray-100 my-2">
                  {cartItems.map(item => (
                    <div key={item.product.id} className="py-2.5 flex items-center gap-3">
                      <img src={item.product.image} alt={item.product.title} referrerPolicy="no-referrer" className="w-12 h-12 object-cover rounded-lg border border-gray-100" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-800 line-clamp-1">{item.product.title}</p>
                        <p className="text-[11px] text-gray-500 mt-0.5">{toPersianDigits(item.quantity)} عدد | {formatPrice(item.product.price * item.quantity)}</p>
                      </div>
                      <button 
                        onClick={() => onRemoveCartItem(item.product.id)}
                        className="text-gray-400 hover:text-red-500 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-gray-400 block">مبلغ قابل پرداخت</span>
                    <span className="text-sm font-black text-gray-900">{formatPrice(totalCartPrice)}</span>
                  </div>
                  <button
                    onClick={onOpenCart}
                    className="bg-digi-red hover:bg-red-600 text-white text-xs font-bold py-2 px-4 rounded-xl transition-colors cursor-pointer"
                  >
                    ثبت سفارش
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Sub-Bar */}
      <div className="bg-white border-t border-gray-100 px-4 relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-medium text-gray-600 gap-2 py-2">
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            {/* Mega Menu Button */}
            <div 
              className="relative shrink-0"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <button 
                onClick={() => {
                  setIsMegaMenuOpen(prev => !prev);
                  const targetEl = document.getElementById('category-list') || document.getElementById('catalog');
                  targetEl?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center gap-2 font-bold text-gray-800 hover:text-digi-red transition-colors py-1 cursor-pointer"
              >
                <Menu className="w-4 h-4 text-gray-700" />
                <span>دسته‌بندی کالاها</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Mega Menu Drawer */}
              {isMegaMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-[300px] sm:w-[500px] md:w-[700px] max-w-[90vw] bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 flex overflow-hidden border-t-2 border-t-digi-red">
                  {/* Category Side List */}
                  <div className="w-56 bg-gray-50/80 border-l border-gray-100 p-2 space-y-1">
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat.id}
                        onMouseEnter={() => setActiveCategoryHover(cat.id)}
                        onClick={() => {
                          onSelectCategory(cat.id);
                          setIsMegaMenuOpen(false);
                          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl text-right transition-all cursor-pointer ${
                          activeCategoryHover === cat.id
                            ? 'bg-white text-digi-red font-bold shadow-sm'
                            : 'text-gray-700 hover:bg-gray-100/80'
                        }`}
                      >
                        <span className="text-xs">{cat.name}</span>
                      </button>
                    ))}
                  </div>

                  {/* Subcategories view */}
                  <div className="flex-1 p-5">
                    {(() => {
                      const activeCat = CATEGORIES.find(c => c.id === activeCategoryHover) || CATEGORIES[0];
                      return (
                        <div>
                          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
                            <h4 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
                              <span>همه کالاهای {activeCat.name}</span>
                            </h4>
                            <button
                              onClick={() => {
                                onSelectCategory(activeCat.id);
                                setIsMegaMenuOpen(false);
                                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className="text-xs text-digi-red hover:underline font-bold"
                            >
                              مشاهده همه
                            </button>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            {activeCat.subcategories.map((sub, idx) => (
                              <button
                                key={idx}
                                onClick={() => {
                                  onSelectCategory(activeCat.id);
                                  onSearchChange(sub);
                                  setIsMegaMenuOpen(false);
                                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="text-right text-xs text-gray-600 hover:text-digi-red py-1.5 px-2 hover:bg-red-50/50 rounded-lg transition-colors cursor-pointer"
                              >
                                {sub}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Nav Links Scrollable Container */}
          <div className="flex items-center gap-3 sm:gap-5 overflow-x-auto no-scrollbar py-1 px-2">
            <button
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
                window.location.hash = '';
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-1.5 whitespace-nowrap text-gray-900 font-black hover:text-red-500 transition-colors cursor-pointer"
            >
              <Store className="w-4 h-4 text-red-500" />
              <span>صفحه اصلی</span>
            </button>

            <button
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
                window.location.hash = '';
                setTimeout(() => {
                  document.getElementById('incredible-offers')?.scrollIntoView({ behavior: 'smooth' });
                }, 50);
              }}
              className="flex items-center gap-1.5 whitespace-nowrap text-gray-700 hover:text-red-500 font-bold transition-colors cursor-pointer"
            >
              <Flame className="w-4 h-4 text-orange-500" />
              <span>پیشنهاد شگفت‌انگیز</span>
            </button>

            <button
              onClick={() => {
                onSelectCategory('digital');
                window.location.hash = '';
                setTimeout(() => {
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }, 50);
              }}
              className={`flex items-center gap-1.5 whitespace-nowrap text-gray-700 hover:text-red-500 transition-colors cursor-pointer ${
                selectedCategory === 'digital' ? 'text-red-500 font-bold' : ''
              }`}
            >
              <Percent className="w-4 h-4 text-blue-500" />
              <span>پرفروش‌ترین‌ها</span>
            </button>

            <a
              href="#blog"
              className="flex items-center gap-1.5 whitespace-nowrap hover:text-red-500 text-gray-700 font-bold transition-colors cursor-pointer"
            >
              <Newspaper className="w-4 h-4 text-red-500" />
              <span>اتاق خبر و مقالات</span>
            </a>

            <a
              href="#did-you-know"
              className="flex items-center gap-1.5 whitespace-nowrap hover:text-amber-600 text-gray-700 font-bold transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-amber-500" />
              <span>آیا می‌دانید؟</span>
            </a>

            {onOpenCompare && (
              <button
                onClick={onOpenCompare}
                className="flex items-center gap-1.5 whitespace-nowrap text-blue-700 font-bold hover:text-blue-900 transition-colors cursor-pointer"
              >
                <Scale className="w-4 h-4 text-blue-600" />
                <span>مقایسه کالا</span>
              </button>
            )}

            {onOpenOrderTracker && (
              <button
                onClick={onOpenOrderTracker}
                className="flex items-center gap-1.5 whitespace-nowrap text-emerald-700 font-bold hover:text-emerald-900 transition-colors cursor-pointer"
              >
                <PackageSearch className="w-4 h-4 text-emerald-600" />
                <span>پیگیری سفارش</span>
              </button>
            )}

            {onOpenContactModal && (
              <button
                onClick={onOpenContactModal}
                className="flex items-center gap-1.5 whitespace-nowrap text-emerald-800 font-extrabold hover:text-emerald-950 bg-emerald-50 hover:bg-emerald-100 px-3 py-1 rounded-xl transition-all cursor-pointer border border-emerald-200 shadow-2xs"
              >
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>تماس با ما</span>
              </button>
            )}

            {onOpenAIAssistant && (
              <button
                onClick={onOpenAIAssistant}
                className="flex items-center gap-1.5 whitespace-nowrap text-purple-700 font-extrabold hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-3 py-1 rounded-xl transition-all cursor-pointer border border-purple-200 shadow-2xs"
              >
                <Sparkles className="w-4 h-4 text-purple-600 animate-spin" />
                <span>مشاوره هوشمند (AI)</span>
              </button>
            )}

            {onOpenSEOModal && (
              <button
                onClick={onOpenSEOModal}
                className="flex items-center gap-1.5 whitespace-nowrap text-emerald-700 font-extrabold hover:text-emerald-900 bg-emerald-50 hover:bg-emerald-100 px-3 py-1 rounded-xl transition-all cursor-pointer border border-emerald-200 shadow-2xs"
              >
                <Globe className="w-4 h-4 text-emerald-600" />
                <span>بازرس سئوی گوگل</span>
              </button>
            )}
          </div>

          <div className="hidden md:flex items-center gap-2 text-gray-500">
            <span className="text-[11px] bg-red-100 text-red-500 px-2 py-0.5 rounded-full font-bold">پاشاپلاس</span>
            <span className="text-xs">ارسال رایگان سفارش‌های بالای ۵۰۰ هزار تومان</span>
          </div>
        </div>
      </div>

      {/* Location Modal */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h3 className="font-extrabold text-base text-gray-800 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-digi-red" />
                انتخاب استان و شهر مقصد
              </h3>
              <button 
                onClick={() => setIsLocationModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 my-4">
              با انتخاب شهر خود، زمان دقیق ارسال کالاها و هزینه‌های حمل‌ونقل به‌روزرسانی می‌شوند.
            </p>
            <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto p-1">
              {cities.map(city => (
                <button
                  key={city}
                  onClick={() => {
                    setSelectedCity(city);
                    setIsLocationModalOpen(false);
                  }}
                  className={`p-3 rounded-xl text-xs font-bold transition-all text-right cursor-pointer flex items-center justify-between ${
                    selectedCity === city
                      ? 'bg-red-50 text-digi-red border border-red-200'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <span>{city}</span>
                  {selectedCity === city && <CheckCircle2 className="w-4 h-4 text-digi-red" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
