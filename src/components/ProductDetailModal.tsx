import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShieldCheck, 
  Truck, 
  Store, 
  Plus, 
  Minus, 
  ShoppingCart, 
  Check, 
  Heart, 
  Share2,
  Award,
  Sparkles,
  Scale,
  MessageSquare
} from 'lucide-react';
import { Product } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, selectedColor?: { name: string; hex: string }) => void;
  isInCart: boolean;
  onOpenCompare?: (product: Product) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (productId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isInCart,
  onOpenCompare,
  isWishlisted,
  onToggleWishlist
}) => {
  if (!product) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
  const [activeTab, setActiveTab] = useState<'specs' | 'description' | 'reviews' | 'faq'>('specs');
  const [faqList, setFaqList] = useState([
    { q: 'آیا این کالا دارای گارانتی رسمی است؟', a: 'بله، تمامی کالاهای ارسالی توسط فروشگاه پاشا دارای کارت گارانتی معتبر ۱۸ ماهه شرکتی و ۷ روز ضمانت بازگشت وجه بی‌قیدوشرط هستند.' },
    { q: 'زمان ارسال برای تهران و شهرستان‌ها چقدر است؟', a: 'ارسال برای تهران از طریق پاشا اکسپرس در کمتر از ۳ ساعت و برای شهرستان‌ها ظرف ۲۴ الی ۴۸ ساعت کاری با پست پیشتاز انجام می‌شود.' }
  ]);
  const [newQuestion, setNewQuestion] = useState('');
  const [newComment, setNewComment] = useState('');
  const [commentsList, setCommentsList] = useState([
    { name: 'امیرحسین رضایی', rating: 5, date: '۱۴۰۳/۰۵/۱۴', comment: 'کیفیت ساخت فوق‌العاده بالا، ارسال پاشا اکسپرس هم در کمتر از ۳ ساعت انجام شد!' },
    { name: 'مریم کشاورز', rating: 4, date: '۱۴۰۳/۰۵/۱۰', comment: 'از خریدم کاملا راضیم. گارانتی معتبر و بسته‌بندی پاشا کاملا پلمپ بود.' }
  ]);

  const images = product.images?.length ? product.images : [product.image];

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setCommentsList(prev => [
      { name: 'خریدار پاشا', rating: 5, date: 'امروز', comment: newComment.trim() },
      ...prev
    ]);
    setNewComment('');
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 overflow-y-auto p-3 sm:p-6 flex items-center justify-center min-h-full">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-gray-100 relative my-auto mx-auto animate-in zoom-in-95 duration-200">
        {/* Sticky Close Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md z-10 px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs bg-red-100 text-digi-red font-bold px-2.5 py-1 rounded-full">
              {product.brand}
            </span>
            <span className="text-xs text-gray-400">کد کالا: {toPersianDigits(product.id.replace('p-', 'DKP-'))}</span>
          </div>
          <div className="flex items-center gap-3">
            {onOpenCompare && (
              <button
                onClick={() => onOpenCompare(product)}
                className="flex items-center gap-1 text-xs font-bold text-gray-700 bg-gray-100 hover:bg-slate-900 hover:text-white px-3 py-1.5 rounded-xl transition-all cursor-pointer border border-gray-200"
                title="مقایسه فنی این محصول"
              >
                <Scale className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">مقایسه</span>
              </button>
            )}
            <button
              onClick={() => onToggleWishlist && onToggleWishlist(product.id)}
              className={`p-2 rounded-full border transition-colors cursor-pointer ${
                isWishlisted ? 'bg-red-50 text-red-500 border-red-200' : 'text-gray-400 hover:text-gray-600 border-gray-200'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Gallery Column (5 cols) */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="w-full h-72 rounded-2xl overflow-hidden border border-gray-100 p-2 flex items-center justify-center bg-gray-50/50 mb-4">
              <img
                src={images[activeImageIndex]}
                alt={product.title}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            {/* Gallery Thumbnails */}
            {images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto w-full pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-16 rounded-xl border p-1 overflow-hidden transition-all cursor-pointer ${
                      activeImageIndex === idx ? 'border-digi-red shadow-sm scale-105' : 'border-gray-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover rounded-lg" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Column (7 cols) */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-4">
            <div>
              <h1 className="text-base sm:text-lg font-black text-gray-900 leading-snug mb-2">
                {product.title}
              </h1>
              {product.titleEn && (
                <p className="text-xs text-gray-400 dir-ltr text-right mb-3 font-mono">{product.titleEn}</p>
              )}

              {/* Rating & Reviews */}
              <div className="flex items-center gap-3 text-xs text-gray-500 mb-4 pb-3 border-b border-gray-100">
                <div className="flex items-center gap-1 font-bold text-amber-500">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{toPersianDigits(product.rating)}</span>
                </div>
                <span>•</span>
                <span>{toPersianDigits(product.reviewsCount)} دیدگاه کاربران</span>
                <span>•</span>
                <span className="text-emerald-600 font-bold">٪۹۵ رضایت خریداران</span>
              </div>

              {/* Color Selector */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-4">
                  <span className="text-xs font-bold text-gray-700 block mb-2">
                    انتخاب رنگ: <span className="text-digi-red">{selectedColor?.name}</span>
                  </span>
                  <div className="flex items-center gap-3">
                    {product.colors.map(col => (
                      <button
                        key={col.name}
                        onClick={() => setSelectedColor(col)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs transition-all cursor-pointer ${
                          selectedColor?.name === col.name
                            ? 'border-digi-red bg-red-50 text-digi-red font-bold'
                            : 'border-gray-200 hover:border-gray-300 text-gray-700'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/10 shadow-xs"
                          style={{ backgroundColor: col.hex }}
                        />
                        <span>{col.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Seller Box Card */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200/80 space-y-3 mb-4">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-bold text-gray-800">
                    <Store className="w-4 h-4 text-digi-red" />
                    <span>فروشنده: {product.seller.name}</span>
                  </div>
                  <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md text-[11px]">
                    ٪{toPersianDigits(product.seller.satisfaction)} رضایت
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>{product.guarantee}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Truck className="w-4 h-4 text-emerald-600" />
                  <span>ارسال سریع پاشا | موجود در انبار ({toPersianDigits(product.stock)} عدد)</span>
                </div>
              </div>
            </div>

            {/* Price & Add to Cart Action Footer */}
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-md flex items-center justify-between gap-4">
              <div>
                {product.discountPercent > 0 && (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-gray-400 line-through">
                      {formatPrice(product.originalPrice, false)}
                    </span>
                    <span className="bg-digi-red text-white font-bold px-1.5 py-0.2 rounded-md text-[10px] dir-ltr">
                      ٪{toPersianDigits(product.discountPercent)}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <span className="text-lg font-black text-gray-900">{formatPrice(product.price, false)}</span>
                  <span className="text-xs text-gray-500 font-semibold">تومان</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onAddToCart(product, selectedColor || undefined);
                }}
                className="bg-digi-red hover:bg-red-600 text-white font-extrabold text-sm py-3 px-6 rounded-2xl transition-all shadow-lg hover:shadow-red-200 cursor-pointer flex items-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>{isInCart ? 'افزودن مجدد به سبد' : 'افزودن به سبد خرید'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabs for Specs / Description / Reviews */}
        <div className="px-6 pb-6 border-t border-gray-100 pt-4">
          <div className="flex items-center gap-6 border-b border-gray-100 text-sm font-bold mb-4">
            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-3 transition-colors cursor-pointer border-b-2 ${
                activeTab === 'specs' ? 'border-digi-red text-digi-red' : 'border-transparent text-gray-500'
              }`}
            >
              مشخصات فنی
            </button>
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-3 transition-colors cursor-pointer border-b-2 ${
                activeTab === 'description' ? 'border-digi-red text-digi-red' : 'border-transparent text-gray-500'
              }`}
            >
              توضیحات محصول
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 transition-colors cursor-pointer border-b-2 ${
                activeTab === 'reviews' ? 'border-digi-red text-digi-red' : 'border-transparent text-gray-500'
              }`}
            >
              دیدگاه کاربران ({toPersianDigits(commentsList.length)})
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`pb-3 transition-colors cursor-pointer border-b-2 ${
                activeTab === 'faq' ? 'border-digi-red text-digi-red' : 'border-transparent text-gray-500'
              }`}
            >
              پرسش و پاسخ (FAQ)
            </button>
          </div>

          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {product.specs?.map((spec, idx) => (
                <div key={idx} className="bg-gray-50 p-3 rounded-xl flex items-center justify-between">
                  <span className="text-gray-500 font-medium">{spec.label}:</span>
                  <span className="font-extrabold text-gray-800">{spec.value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'description' && (
            <p className="text-xs text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-xl">
              {product.description}
            </p>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <form onSubmit={handleAddComment} className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200">
                <label className="text-xs font-bold text-gray-800 block mb-2">ثبت دیدگاه جدید برای این کالا:</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="نظرتان درباره کیفیت، بسته‌بندی یا سرعت ارسال را بنویسید..."
                    className="flex-1 bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-digi-red"
                  />
                  <button
                    type="submit"
                    className="bg-digi-red hover:bg-red-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shrink-0"
                  >
                    ارسال نظر
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                {commentsList.map((item, idx) => (
                  <div key={idx} className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200/80 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900">{item.name}</span>
                      <span className="text-[11px] text-gray-400">{item.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                    </div>
                    <p className="text-gray-700 leading-relaxed">{item.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="space-y-4">
              <div className="space-y-3">
                {faqList.map((faq, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2">
                    <h5 className="font-extrabold text-xs text-gray-900 flex items-center gap-2">
                      <span className="w-5 h-5 bg-digi-red text-white text-[10px] rounded-full flex items-center justify-center shrink-0">
                        س
                      </span>
                      <span>{faq.q}</span>
                    </h5>
                    <p className="text-xs text-gray-600 leading-relaxed pr-7">
                      <strong className="text-emerald-700 ml-1">پاسخ کارشناس پاشا:</strong>
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newQuestion.trim()) return;
                  setFaqList(prev => [
                    ...prev,
                    { q: newQuestion.trim(), a: 'سوال شما ثبت شد و کارشناسان پاشا به‌زودی پاسخ خواهند داد.' }
                  ]);
                  setNewQuestion('');
                }}
                className="bg-slate-900 text-white p-4 rounded-2xl space-y-3"
              >
                <label className="text-xs font-bold block">سوال جدیدی درباره این محصول دارید؟</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                    placeholder="پرسش خود را مطرح کنید..."
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-digi-red"
                  />
                  <button
                    type="submit"
                    className="bg-digi-red hover:bg-red-600 text-white text-xs font-extrabold px-4 py-2 rounded-xl transition-all cursor-pointer"
                  >
                    ارسال پرسش
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
