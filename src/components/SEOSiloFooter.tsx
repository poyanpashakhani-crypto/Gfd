import React from 'react';
import { Search, Tag, Sparkles, ExternalLink, HelpCircle, Newspaper, ShieldCheck } from 'lucide-react';

interface SEOSiloFooterProps {
  onNavigate: (route: string) => void;
}

export const SEOSiloFooter: React.FC<SEOSiloFooterProps> = ({ onNavigate }) => {
  const topKeywords = [
    { title: 'خرید آیفون ۱۵ پرو مکس با گارانتی', route: '#product/p-1' },
    { title: 'قیمت سامسونگ S24 اولترا تیتانیوم', route: '#product/p-3' },
    { title: 'خرید مک‌بوک پرو M3 با مهلت تست', route: '#product/p-2' },
    { title: 'هدفون سونی WH-1000XM5 اورجینال', route: '#product/p-4' },
    { title: 'بررسی مقایسه‌ای آیفون و سامسونگ S24', route: '#blog/iphone-15-pro-max-vs-s24-ultra' },
    { title: 'راهنمای خرید مک‌بوک‌های جدید M3', route: '#blog/macbook-pro-m3-guide' },
    { title: 'آیا شارژ سریع به باتری آسیب می‌زند؟', route: '#did-you-know/fast-charging-battery-health' },
    { title: 'تفاوت رم و سرعت حافظه UFS 4.0', route: '#did-you-know/ram-vs-storage-speed' },
    { title: 'بررسی امواج حذف نویز هدفون ANC', route: '#did-you-know/anc-headphones-hearing-safety' },
    { title: 'بهترین قیمت کالای دیجیتال در کشور', route: '#catalog' },
  ];

  const categories = [
    { title: 'موبایل و کالای دیجیتال', desc: 'انواع گوشی‌های هوشمند اپل، سامسونگ و شیائومی' },
    { title: 'لپ‌تاپ و رایانه', desc: 'مک‌بوک، لپ‌تاپ‌های گیمینگ و مهندسی ایسوس و لنوو' },
    { title: 'لوازم جانبی و صوتی', desc: 'هدفون، هندزفری بی‌سیم، اسپیکر و پاوربانک' },
    { title: 'ساعت و مچ‌بند هوشمند', desc: 'اپل واچ، گلکسی واچ و شیائومی می بند' }
  ];

  return (
    <section className="bg-slate-900 text-slate-300 py-12 px-4 border-t border-slate-800 font-vazir">
      <div className="max-w-7xl mx-auto">
        {/* SEO Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span>پایگاه تخصصی لینک‌سازی و سئوی فروشگاه پاشا</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              مرجع تخصصی نقد، بررسی و خرید آنلاین کالای دیجیتال
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('#blog')}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
            >
              <Newspaper className="w-4 h-4 text-red-400" />
              <span>مجله تخصصی</span>
            </button>
            <button
              onClick={() => onNavigate('#did-you-know')}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-amber-400" />
              <span>پرسش‌های متداول</span>
            </button>
          </div>
        </div>

        {/* Categories Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {categories.map((cat, i) => (
            <div key={i} className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60">
              <h3 className="font-extrabold text-sm text-white mb-1">{cat.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{cat.desc}</p>
            </div>
          ))}
        </div>

        {/* Top Search Keywords & Anchor Links Silo */}
        <div className="bg-slate-950/80 p-6 rounded-3xl border border-slate-800">
          <h3 className="text-sm font-extrabold text-white mb-4 flex items-center gap-2">
            <Search className="w-4 h-4 text-red-400" />
            <span>جستجوهای محبوب و کلیدواژه‌های طلایی پاشا (SEO Keyword Cloud):</span>
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            {topKeywords.map((kw, idx) => (
              <button
                key={idx}
                onClick={() => onNavigate(kw.route)}
                className="bg-slate-800/80 hover:bg-red-600/90 text-slate-200 hover:text-white text-xs py-2 px-3.5 rounded-xl border border-slate-700/80 hover:border-red-500 transition-all cursor-pointer font-medium flex items-center gap-1.5 group"
              >
                <Tag className="w-3.5 h-3.5 text-slate-400 group-hover:text-white" />
                <span>{kw.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* E-E-A-T Trust & Indexing Banner */}
        <div className="mt-8 pt-6 border-t border-slate-800/60 text-center text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>تمامی محتواها و قیمت‌های پاشا به صورت لحظه‌ای با الگوریتم‌های رسمی گوگل همگام‌سازی می‌شوند.</span>
          </div>
          <span className="text-slate-500 font-mono">Google Crawl Validated • Schema.org Standard</span>
        </div>
      </div>
    </section>
  );
};
