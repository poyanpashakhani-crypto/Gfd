import React, { useState } from 'react';
import { 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Heart, 
  Scale, 
  Share2, 
  ShoppingCart, 
  Check, 
  Store, 
  Clock, 
  MessageSquare, 
  BookOpen, 
  ChevronLeft,
  Sparkles
} from 'lucide-react';
import { Product } from '../types';
import { INITIAL_ARTICLES } from '../data/articles';

interface ProductPageProps {
  product: Product;
  allProducts: Product[];
  onAddToCart: (product: Product, selectedColor?: { name: string; hex: string }) => void;
  isInCart: boolean;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenCompare: (product: Product) => void;
  onNavigate: (route: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({
  product,
  allProducts,
  onAddToCart,
  isInCart,
  isWishlisted,
  onToggleWishlist,
  onOpenCompare,
  onNavigate,
  onSelectProduct
}) => {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'specs' | 'desc' | 'reviews'>('specs');

  const toPersianDigits = (num: number | string) => {
    return num.toString().replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)]);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // Find articles matching this product
  const relatedArticles = INITIAL_ARTICLES.filter(a => a.relatedProductIds?.includes(product.id));

  // Find similar products in same category
  const similarProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 animate-in fade-in duration-300">
      {/* Breadcrumbs Navigation */}
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6 overflow-x-auto no-scrollbar pb-1">
        <button onClick={() => onNavigate('#catalog')} className="hover:text-red-500 transition-colors font-medium cursor-pointer shrink-0">
          فروشگاه پاشا
        </button>
        <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
        <button onClick={() => onNavigate('#catalog')} className="hover:text-red-500 transition-colors font-medium cursor-pointer shrink-0">
          دسته {product.category}
        </button>
        <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
        <span className="font-extrabold text-gray-900 truncate max-w-[200px] sm:max-w-none">
          {product.title}
        </span>
      </nav>

      {/* Main Product Container Grid */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        {/* Left Side: Images & Gallery (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full aspect-square max-w-[380px] bg-gray-50 rounded-2xl p-4 flex items-center justify-center border border-gray-100 group">
            <img
              src={selectedImage}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
            {product.discountPercent > 0 && (
              <span className="absolute top-3 right-3 bg-red-500 text-white font-extrabold text-xs px-3 py-1 rounded-full shadow-md">
                %{toPersianDigits(product.discountPercent)} تخفیف
              </span>
            )}
          </div>

          {/* Thumbnail Strip */}
          {product.images && product.images.length > 1 && (
            <div className="flex items-center gap-3 mt-4 overflow-x-auto no-scrollbar py-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-14 h-14 rounded-xl border-2 p-1 bg-gray-50 transition-all cursor-pointer ${
                    selectedImage === img ? 'border-red-500 ring-2 ring-red-100' : 'border-gray-200'
                  }`}
                >
                  <img src={img} alt="" referrerPolicy="no-referrer" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}

          {/* Quick Actions Row */}
          <div className="flex items-center justify-center gap-4 mt-6 w-full pt-4 border-t border-gray-100">
            <button
              onClick={() => onToggleWishlist(product.id)}
              className={`flex items-center gap-1.5 text-xs font-bold py-2 px-3 rounded-xl transition-colors cursor-pointer ${
                isWishlisted ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
              <span>{isWishlisted ? 'علاقه‌مندی' : 'افزودن به نشان‌ها'}</span>
            </button>

            <button
              onClick={() => onOpenCompare(product)}
              className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold py-2 px-3 rounded-xl transition-colors cursor-pointer"
            >
              <Scale className="w-4 h-4" />
              <span>مقایسه کالا</span>
            </button>

            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold py-2 px-3 rounded-xl transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
              <span>{copied ? 'کپی شد' : 'اشتراک'}</span>
            </button>
          </div>
        </div>

        {/* Center/Right: Product Main Info & Color Specs (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-bold text-gray-400">
              <span>برند: {product.brand}</span>
              {product.titleEn && (
                <>
                  <span>|</span>
                  <span className="font-sans">{product.titleEn}</span>
                </>
              )}
            </div>

            <h1 className="text-lg sm:text-2xl font-black text-gray-900 leading-snug mb-3">
              {product.title}
            </h1>

            {/* Rating and Reviews bar */}
            <div className="flex items-center gap-4 text-xs text-gray-600 mb-6">
              <div className="flex items-center gap-1 text-amber-500 font-extrabold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{toPersianDigits(product.rating)}</span>
              </div>
              <span>•</span>
              <span className="text-gray-500">{toPersianDigits(product.reviewsCount)} دیدگاه خریداران</span>
            </div>

            {/* Colors Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-6">
                <span className="text-xs font-bold text-gray-700 block mb-2">
                  رنگ انتخابی: <strong className="text-gray-900">{selectedColor?.name}</strong>
                </span>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((col, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedColor(col)}
                      className={`flex items-center gap-2 py-1.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        selectedColor?.name === col.name
                          ? 'border-red-500 bg-red-50/50 ring-2 ring-red-100 text-red-900'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/10 shadow-xs"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Seller & Guarantee Box */}
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-3 mb-6 text-xs text-gray-700">
              <div className="flex items-center gap-2.5">
                <Store className="w-4 h-4 text-gray-500" />
                <span>فروشنده: <strong className="text-gray-900">{product.seller.name}</strong> ({toPersianDigits(product.seller.satisfaction)}٪ رضایت)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>گارانتی: <strong className="text-gray-900">{product.guarantee}</strong></span>
              </div>
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-blue-600" />
                <span>ارسال پاشا اکسپرس (تحویل فوری در سراسر کشور)</span>
              </div>
            </div>
          </div>

          {/* Price & Buy Action */}
          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              {product.originalPrice > product.price && (
                <div className="text-xs text-gray-400 line-through font-medium mb-0.5">
                  {product.originalPrice.toLocaleString('fa-IR')} تومان
                </div>
              )}
              <div className="text-xl sm:text-2xl font-black text-red-600">
                {product.price.toLocaleString('fa-IR')} <span className="text-xs font-extrabold text-gray-700">تومان</span>
              </div>
            </div>

            <button
              onClick={() => onAddToCart(product, selectedColor || undefined)}
              className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white font-black text-sm py-3.5 px-8 rounded-2xl transition-all shadow-lg hover:shadow-red-200 cursor-pointer flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>{isInCart ? 'افزودن مجدد به سبد خرید' : 'افزودن به سبد خرید'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Section: Specs, Description, Reviews */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 mb-8">
        <div className="flex items-center gap-6 border-b border-gray-200 pb-4 mb-6">
          <button
            onClick={() => setActiveTab('specs')}
            className={`text-sm font-extrabold transition-colors cursor-pointer pb-2 relative ${
              activeTab === 'specs' ? 'text-red-500 border-b-2 border-red-500' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            مشخصات فنی
          </button>
          <button
            onClick={() => setActiveTab('desc')}
            className={`text-sm font-extrabold transition-colors cursor-pointer pb-2 relative ${
              activeTab === 'desc' ? 'text-red-500 border-b-2 border-red-500' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            توضیحات و نقد تخصصی
          </button>
        </div>

        {activeTab === 'specs' && (
          <div className="space-y-3">
            {product.specs?.map((spec, idx) => (
              <div key={idx} className="flex items-center text-xs sm:text-sm py-2 px-3 rounded-xl odd:bg-gray-50">
                <span className="w-1/3 text-gray-500 font-bold">{spec.label}</span>
                <span className="w-2/3 text-gray-900 font-extrabold">{spec.value}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'desc' && (
          <div className="text-xs sm:text-sm text-gray-700 leading-loose whitespace-pre-line font-vazir">
            {product.description}
          </div>
        )}
      </div>

      {/* Related Blog Articles Section */}
      {relatedArticles.length > 0 && (
        <div className="bg-gradient-to-r from-red-50 via-rose-50 to-red-50 rounded-3xl p-6 border border-red-100 mb-8">
          <h3 className="text-base font-black text-gray-900 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-red-500" />
            <span>مقالات و بررسی‌های مرتبط در مجله پاشا:</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => onNavigate(`#blog/${art.slug}`)}
                className="bg-white p-4 rounded-2xl border border-red-200/60 hover:shadow-md transition-all cursor-pointer flex items-center gap-4"
              >
                <img src={art.image} alt={art.title} referrerPolicy="no-referrer" className="w-16 h-16 rounded-xl object-cover shrink-0" />
                <div>
                  <h4 className="font-extrabold text-xs text-gray-900 line-clamp-2 leading-snug">{art.title}</h4>
                  <span className="text-[11px] font-bold text-red-500 mt-1 block">خواندن مقاله کامل ←</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Similar Products Carousel / Grid */}
      {similarProducts.length > 0 && (
        <div>
          <h3 className="text-lg font-black text-gray-900 mb-4">محصولات مشابه و پیشنهادی:</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {similarProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  onSelectProduct(p);
                  onNavigate(`#product/${p.id}`);
                }}
                className="bg-white rounded-2xl p-4 border border-gray-200 hover:border-red-300 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="h-32 flex items-center justify-center p-2 mb-2">
                  <img src={p.image} alt={p.title} referrerPolicy="no-referrer" className="max-h-full object-contain" />
                </div>
                <h4 className="font-bold text-xs text-gray-800 line-clamp-2 mb-2">{p.title}</h4>
                <div className="text-xs font-black text-red-600">{p.price.toLocaleString('fa-IR')} تومان</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
