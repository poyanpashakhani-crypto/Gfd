import React, { useState } from 'react';
import { 
  Newspaper, 
  Clock, 
  Eye, 
  User, 
  ArrowRight, 
  Share2, 
  Tag, 
  ShoppingBag, 
  Check, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { Article, Product } from '../types';
import { INITIAL_ARTICLES } from '../data/articles';

interface BlogSectionProps {
  articleId?: string;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onNavigate: (route: string) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  articleId,
  allProducts,
  onSelectProduct,
  onNavigate
}) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(articleId || null);
  const [copied, setCopied] = useState(false);

  const articles = INITIAL_ARTICLES;
  const currentArticle = articles.find(a => a.id === selectedArticleId || a.slug === selectedArticleId);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (currentArticle) {
    const relatedProducts = allProducts.filter(p => currentArticle.relatedProductIds?.includes(p.id));

    return (
      <div className="max-w-5xl mx-auto px-4 py-8 animate-in fade-in duration-300">
        {/* Breadcrumb & Navigation */}
        <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-200">
          <button
            onClick={() => {
              setSelectedArticleId(null);
              onNavigate('#blog');
            }}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-500 font-bold transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به اتاق خبر و مقالات</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold py-2 px-3 rounded-xl transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'لینک مقاله کپی شد' : 'اشتراک‌گذاری'}</span>
          </button>
        </div>

        {/* Article Container */}
        <article className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="bg-red-50 text-red-600 text-xs font-extrabold px-3 py-1 rounded-full border border-red-100">
              {currentArticle.category}
            </span>
            <span className="text-gray-400 text-xs flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              زمان مطالعه: {currentArticle.readTime}
            </span>
            <span className="text-gray-400 text-xs flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {currentArticle.viewsCount.toLocaleString('fa-IR')} بازدید
            </span>
          </div>

          <h1 className="text-xl sm:text-3xl font-black text-gray-900 leading-snug mb-6">
            {currentArticle.title}
          </h1>

          {/* Author info */}
          <div className="flex items-center gap-3 py-4 border-y border-gray-100 mb-8">
            <img
              src={currentArticle.author.avatar}
              alt={currentArticle.author.name}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-full object-cover border-2 border-red-200"
            />
            <div>
              <div className="font-bold text-sm text-gray-900">{currentArticle.author.name}</div>
              <div className="text-xs text-gray-500">{currentArticle.author.role} • {currentArticle.publishedAt}</div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="rounded-2xl overflow-hidden mb-8 max-h-[450px]">
            <img
              src={currentArticle.image}
              alt={currentArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Summary Callout */}
          <div className="bg-amber-50/80 border-r-4 border-amber-500 p-4 rounded-xl text-xs sm:text-sm text-amber-950 font-medium leading-relaxed mb-8">
            <strong className="font-extrabold block mb-1">خلاصه اختصاصی مقاله:</strong>
            {currentArticle.summary}
          </div>

          {/* Article Main Body Content */}
          <div className="prose prose-lg max-w-none text-gray-800 leading-loose text-sm sm:text-base space-y-6 whitespace-pre-line font-vazir">
            {currentArticle.content}
          </div>

          {/* Related Products Recommendation Card */}
          {relatedProducts.length > 0 && (
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-red-500" />
                <span>محصولات مرتبط معرفی شده در این مقاله:</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedProducts.map(p => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onSelectProduct(p);
                      onNavigate(`#product/${p.id}`);
                    }}
                    className="flex items-center gap-4 bg-gray-50 hover:bg-red-50/50 p-4 rounded-2xl border border-gray-200 hover:border-red-300 transition-all cursor-pointer group"
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 object-contain rounded-xl bg-white p-1"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs sm:text-sm text-gray-900 line-clamp-1 group-hover:text-red-500 transition-colors">
                        {p.title}
                      </h4>
                      <p className="text-xs font-extrabold text-red-600 mt-1">
                        {p.price.toLocaleString('fa-IR')} تومان
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap items-center gap-2">
            <Tag className="w-4 h-4 text-gray-400" />
            <span className="text-xs font-bold text-gray-500">برچسب‌ها:</span>
            {currentArticle.tags.map((tag, idx) => (
              <span key={idx} className="bg-gray-100 text-gray-700 text-xs py-1 px-3 rounded-lg font-medium">
                #{tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    );
  }

  // Articles Listing View
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in duration-300">
      {/* Title & Header */}
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 rounded-3xl p-8 text-white mb-8 shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-extrabold mb-3">
            <Newspaper className="w-4 h-4 text-amber-300" />
            <span>اتاق خبر و مجله تخصصی پاشا</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black mb-3 leading-tight">
            آخرین اخبار، تحلیل‌های سخت‌افزاری و راهنمای خرید
          </h1>
          <p className="text-xs sm:text-sm text-red-100 leading-relaxed font-medium">
            جدیدترین مقالات تخصصی دنیای تکنولوژی، بررسی گوشی‌های پرچمدار و خریدهای هوشمندانه را بخوانید.
          </p>
        </div>
      </div>

      {/* Grid of Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((art) => (
          <article
            key={art.id}
            onClick={() => {
              setSelectedArticleId(art.id);
              onNavigate(`#blog/${art.slug}`);
            }}
            className="bg-white rounded-3xl overflow-hidden border border-gray-200 hover:border-red-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="relative h-48 overflow-hidden">
                <img
                  src={art.image}
                  alt={art.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-white text-[11px] font-bold py-1 px-3 rounded-full">
                  {art.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {art.readTime}
                  </span>
                  <span>•</span>
                  <span>{art.publishedAt}</span>
                </div>

                <h2 className="font-extrabold text-base text-gray-900 leading-snug mb-3 group-hover:text-red-500 transition-colors line-clamp-2">
                  {art.title}
                </h2>

                <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed mb-4">
                  {art.summary}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <img
                  src={art.author.avatar}
                  alt={art.author.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span className="font-bold text-gray-700">{art.author.name}</span>
              </div>

              <span className="text-red-500 font-extrabold group-hover:translate-x-[-4px] transition-transform flex items-center gap-1">
                ادامه مقاله
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
