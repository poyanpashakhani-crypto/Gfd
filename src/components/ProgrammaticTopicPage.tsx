import React from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  HelpCircle, 
  CheckCircle2, 
  ArrowRight, 
  BookOpen, 
  Star, 
  ShieldCheck, 
  Tag,
  Search
} from 'lucide-react';
import { ProgrammaticPage, Product } from '../types';
import { INITIAL_LANDING_PAGES } from '../data/landingPages';
import { INITIAL_ARTICLES } from '../data/articles';

interface ProgrammaticTopicPageProps {
  slug: string;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNavigate: (route: string) => void;
}

export const ProgrammaticTopicPage: React.FC<ProgrammaticTopicPageProps> = ({
  slug,
  allProducts,
  onSelectProduct,
  onAddToCart,
  onNavigate
}) => {
  const landingPage = INITIAL_LANDING_PAGES.find(p => p.slug === slug || p.id === slug) || INITIAL_LANDING_PAGES[0];

  // Filter products for this page
  let filteredProducts = allProducts;
  if (landingPage.featuredProductIds && landingPage.featuredProductIds.length > 0) {
    filteredProducts = allProducts.filter(p => landingPage.featuredProductIds?.includes(p.id));
  } else if (landingPage.categoryFilter) {
    filteredProducts = allProducts.filter(p => p.category === landingPage.categoryFilter);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-in fade-in duration-300 font-vazir">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <button onClick={() => onNavigate('#catalog')} className="hover:text-red-500 font-bold transition-colors cursor-pointer">
          صفحه اصلی
        </button>
        <span>←</span>
        <button onClick={() => onNavigate('#catalog')} className="hover:text-red-500 font-bold transition-colors cursor-pointer">
          مرجع خریدهای تخصصی
        </button>
        <span>←</span>
        <span className="font-extrabold text-gray-900">{landingPage.targetKeyword}</span>
      </div>

      {/* Hero Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-red-950 rounded-3xl p-6 sm:p-10 text-white mb-8 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-500/30 text-red-300 px-3.5 py-1.5 rounded-full text-xs font-extrabold mb-4">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>راهنمای جامع بررسی و خرید تخصصی: {landingPage.targetKeyword}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black mb-4 leading-tight">
            {landingPage.h1Title}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
            {landingPage.introContent}
          </p>
        </div>
      </div>

      {/* Products Grid for this Topic */}
      <section className="mb-12">
        <div className="flex items-center justify-between gap-4 mb-6 pb-3 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl font-black text-gray-900 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-red-500" />
            <span>محصولات پیشنهادی و قیمت‌های این دسته:</span>
          </h2>
          <span className="text-xs text-gray-500 font-extrabold bg-gray-100 py-1 px-3 rounded-full">
            {filteredProducts.length} کالا
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-3xl p-5 border border-gray-200 hover:border-red-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div
                  onClick={() => {
                    onSelectProduct(p);
                    onNavigate(`#product/${p.id}`);
                  }}
                  className="h-44 bg-gray-50 rounded-2xl p-3 flex items-center justify-center mb-4 cursor-pointer relative overflow-hidden"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2 right-2 bg-black/70 text-white text-[10px] font-bold py-1 px-2.5 rounded-full">
                    {p.brand}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-amber-500 text-xs font-extrabold mb-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{p.rating}</span>
                  <span className="text-gray-400 font-normal">({p.reviewsCount} نظر)</span>
                </div>

                <h3
                  onClick={() => {
                    onSelectProduct(p);
                    onNavigate(`#product/${p.id}`);
                  }}
                  className="font-bold text-sm text-gray-900 line-clamp-2 leading-snug mb-3 hover:text-red-500 transition-colors cursor-pointer"
                >
                  {p.title}
                </h3>
              </div>

              <div>
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between mb-3">
                  <span className="text-xs text-emerald-600 font-extrabold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> تحویل فوری
                  </span>
                  <div className="text-base font-black text-red-600">
                    {p.price.toLocaleString('fa-IR')} <span className="text-[10px] text-gray-600 font-bold">تومان</span>
                  </div>
                </div>

                <button
                  onClick={() => onAddToCart(p)}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>افزودن به سبد خرید</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Buying Guide Section */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs mb-12">
        <h2 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-red-500" />
          <span>راهنمای خرید تخصصی پاشا:</span>
        </h2>
        <div className="prose prose-sm max-w-none text-gray-700 leading-loose space-y-4 whitespace-pre-line text-xs sm:text-sm">
          {landingPage.buyingGuide}
        </div>
      </section>

      {/* Topic FAQs Section */}
      {landingPage.faqs && landingPage.faqs.length > 0 && (
        <section className="bg-amber-50/60 rounded-3xl p-6 sm:p-8 border border-amber-200/60 mb-12">
          <h2 className="text-lg font-black text-amber-950 mb-6 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-600" />
            <span>سوالات متداول خریداران درباره {landingPage.targetKeyword}:</span>
          </h2>

          <div className="space-y-4">
            {landingPage.faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-4 border border-amber-200/50 shadow-2xs">
                <h3 className="font-extrabold text-sm text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed pr-6">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Blog Articles Cross Links */}
      <section className="bg-gray-50 rounded-3xl p-6 border border-gray-200">
        <h3 className="text-sm font-black text-gray-900 mb-4 flex items-center gap-2">
          <Tag className="w-4 h-4 text-red-500" />
          <span>مقالات تخصصی مرتبط برای مطالعه بیشتر:</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {INITIAL_ARTICLES.slice(0, 2).map((art) => (
            <div
              key={art.id}
              onClick={() => onNavigate(`#blog/${art.slug}`)}
              className="bg-white p-3.5 rounded-2xl border border-gray-200 hover:border-red-300 transition-all cursor-pointer flex items-center gap-3"
            >
              <img src={art.image} alt="" className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <h4 className="font-extrabold text-xs text-gray-900 line-clamp-1">{art.title}</h4>
                <span className="text-[11px] font-bold text-red-500">خواندن مقاله ←</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
