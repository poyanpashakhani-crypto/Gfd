import React, { useState } from 'react';
import { 
  HelpCircle, 
  Zap, 
  Cpu, 
  Headphones, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  ShoppingBag, 
  CheckCircle2, 
  Search,
  BookOpen
} from 'lucide-react';
import { DidYouKnowItem, Product } from '../types';
import { INITIAL_DID_YOU_KNOW } from '../data/didYouKnow';

interface DidYouKnowSectionProps {
  itemId?: string;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onNavigate: (route: string) => void;
}

export const DidYouKnowSection: React.FC<DidYouKnowSectionProps> = ({
  itemId,
  allProducts,
  onSelectProduct,
  onNavigate
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(itemId || 'dyk-1');

  const items = INITIAL_DID_YOU_KNOW;

  const filteredItems = items.filter(i => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      i.question.toLowerCase().includes(q) ||
      i.shortAnswer.toLowerCase().includes(q) ||
      i.keywords.some(k => k.toLowerCase().includes(q))
    );
  });

  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className="w-5 h-5 text-amber-500" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-indigo-500" />;
      case 'Headphones': return <Headphones className="w-5 h-5 text-rose-500" />;
      default: return <HelpCircle className="w-5 h-5 text-red-500" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white mb-8 shadow-xl relative overflow-hidden border border-slate-800">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/40 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-extrabold mb-3">
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            <span>دانستنی‌های تکنولوژی و راهنمای خرید پاشا</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black mb-3 text-white">
            آیا می‌دانید؟ (پاسخ به سوالات متداول سخت‌افزاری)
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
            رازهای پنهان تکنولوژی، نحوه افزایش طول عمر دستگاه‌ها و راهنمای کامل قبل از خرید را اینجا بخوانید.
          </p>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative mb-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="جستجو در سوالات و دانستنی‌ها (مثلاً: شارژ سریع، حذف نویز)..."
          className="w-full bg-white text-sm py-3.5 pr-11 pl-4 rounded-2xl border border-gray-200 focus:border-red-500 outline-none shadow-xs font-vazir"
        />
        <Search className="w-5 h-5 text-gray-400 absolute right-3.5 top-3.5" />
      </div>

      {/* Accordion Questions List */}
      <div className="space-y-4">
        {filteredItems.map((item) => {
          const isExpanded = expandedId === item.id || expandedId === item.slug;
          const relatedProd = allProducts.find(p => p.id === item.relatedProductId);

          return (
            <div
              key={item.id}
              className={`bg-white rounded-3xl border transition-all duration-300 overflow-hidden ${
                isExpanded ? 'border-red-400 shadow-md ring-2 ring-red-100' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {/* Question Header */}
              <button
                onClick={() => {
                  const newId = isExpanded ? null : item.id;
                  setExpandedId(newId);
                  if (newId) onNavigate(`#did-you-know/${item.slug}`);
                }}
                className="w-full p-6 text-right flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 shrink-0">
                    {getIcon(item.iconName)}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-red-500 bg-red-50 px-2.5 py-0.5 rounded-md mb-1 inline-block">
                      {item.category}
                    </span>
                    <h3 className="font-black text-sm sm:text-base text-gray-900 leading-snug">
                      {item.question}
                    </h3>
                  </div>
                </div>

                <div className="p-2 bg-gray-100 rounded-xl text-gray-600 shrink-0">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {/* Expanded Answer Body */}
              {isExpanded && (
                <div className="px-6 pb-6 pt-2 border-t border-gray-100 bg-slate-50/50 animate-in fade-in duration-200">
                  {/* Short Answer Callout */}
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs sm:text-sm text-emerald-950 font-bold mb-4 flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-emerald-700 text-xs mb-1">پاسخ کوتاه:</strong>
                      {item.shortAnswer}
                    </div>
                  </div>

                  {/* Full Markdown Text */}
                  <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed space-y-4 whitespace-pre-line text-xs sm:text-sm mb-6">
                    {item.fullContent}
                  </div>

                  {/* Related Product Card if exists */}
                  {relatedProd && (
                    <div className="bg-white rounded-2xl p-4 border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
                      <div className="flex items-center gap-3">
                        <img
                          src={relatedProd.image}
                          alt={relatedProd.title}
                          className="w-14 h-14 object-contain bg-gray-50 rounded-xl p-1"
                        />
                        <div>
                          <span className="text-[10px] font-bold text-gray-400">محصول مرتبط تایید شده:</span>
                          <h4 className="font-extrabold text-xs text-gray-900 line-clamp-1">{relatedProd.title}</h4>
                          <span className="text-xs font-black text-red-600">{relatedProd.price.toLocaleString('fa-IR')} تومان</span>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          onSelectProduct(relatedProd);
                          onNavigate(`#product/${relatedProd.id}`);
                        }}
                        className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white font-extrabold text-xs py-2 px-4 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>مشاهده و خرید محصول</span>
                      </button>
                    </div>
                  )}

                  {/* Keywords Tag Cloud */}
                  <div className="mt-4 pt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-gray-400">
                    <span>کلمات کلیدی:</span>
                    {item.keywords.map((kw, i) => (
                      <span key={i} className="bg-gray-200/60 text-gray-600 px-2 py-0.5 rounded-md font-medium">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
