import React from 'react';
import { 
  ShoppingBag, 
  Flame, 
  Newspaper, 
  HelpCircle, 
  Sparkles, 
  Laptop, 
  Smartphone, 
  Globe, 
  FileCode,
  Store,
  Layers,
  ArrowLeft,
  Scale,
  PackageSearch,
  Bell
} from 'lucide-react';

interface QuickSectionHubProps {
  onNavigate: (route: string) => void;
  onOpenAIAssistant?: () => void;
  onOpenSEOInspector?: () => void;
  onOpenSitemap?: () => void;
  onOpenComparison?: () => void;
  onOpenOrderTracker?: () => void;
  onOpenPriceAlert?: () => void;
}

export const QuickSectionHub: React.FC<QuickSectionHubProps> = ({
  onNavigate,
  onOpenAIAssistant,
  onOpenSEOInspector,
  onOpenSitemap,
  onOpenComparison,
  onOpenOrderTracker,
  onOpenPriceAlert
}) => {
  const sections = [
    {
      id: 'catalog',
      title: 'کاتالوگ و فروشگاه',
      subtitle: 'بررسی و خرید تمام محصولات',
      icon: ShoppingBag,
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50 text-blue-700 border-blue-200',
      route: '#catalog'
    },
    {
      id: 'offers',
      title: 'پیشنهادهای شگفت‌انگیز',
      subtitle: 'تخفیف‌های لحظه‌ای پاشا',
      icon: Flame,
      color: 'from-red-500 to-rose-600',
      bgColor: 'bg-red-50 text-red-700 border-red-200',
      route: '#incredible-offers'
    },
    {
      id: 'blog',
      title: 'اتاق خبر و مجله',
      subtitle: 'مقالات و تحلیل بازار تکنولوژی',
      icon: Newspaper,
      color: 'from-purple-500 to-violet-600',
      bgColor: 'bg-purple-50 text-purple-700 border-purple-200',
      route: '#blog'
    },
    {
      id: 'did-you-know',
      title: 'آیا می‌دانید؟',
      subtitle: 'پرسش‌های متداول سخت‌افزاری',
      icon: HelpCircle,
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50 text-amber-700 border-amber-200',
      route: '#did-you-know'
    },
    {
      id: 'flagships',
      title: 'راهنمای پرچمداران',
      subtitle: 'خرید آیفون ۱۵ و سامسونگ S24',
      icon: Smartphone,
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      route: '#topic/best-flagship-smartphones'
    },
    {
      id: 'laptops',
      title: 'لپ‌تاپ تخصصی M3',
      subtitle: 'راهنمای خرید برای برنامه‌نویسان',
      icon: Laptop,
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'bg-cyan-50 text-cyan-700 border-cyan-200',
      route: '#topic/professional-laptops-m3'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 my-6 font-vazir">
      {/* Header Label */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-red-500 text-white rounded-xl">
            <Layers className="w-4 h-4" />
          </div>
          <h2 className="text-base sm:text-lg font-black text-gray-900">
            میانبرهای سریع بخش‌ها و صفحات اختصاصی پاشا
          </h2>
        </div>
        <span className="text-xs text-gray-500 font-extrabold hidden sm:inline">
          کلیک برای هدایت مستقیم به صفحه مورد نظر
        </span>
      </div>

      {/* Grid Quick Navigation Hub */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {sections.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              onClick={() => onNavigate(item.route)}
              className={`p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between group hover:-translate-y-1 hover:shadow-md ${item.bgColor}`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-xl bg-white shadow-2xs group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowLeft className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:-translate-x-1 transition-all" />
                </div>
                <h3 className="font-black text-xs sm:text-sm text-gray-900 mb-0.5 line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-[11px] opacity-80 line-clamp-1">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tools Quick Action Bar (AI, SEO, Sitemap) */}
      <div className="mt-4 bg-slate-900 text-white p-3.5 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs font-bold shadow-md">
        <div className="flex items-center gap-2 text-slate-300">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>ابزارهای هوشمند و ساختاری پاشا:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onOpenComparison && (
            <button
              onClick={onOpenComparison}
              className="bg-blue-600 hover:bg-blue-700 text-white py-1.5 px-3 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>مقایسه هوشمند کالاها</span>
            </button>
          )}

          {onOpenOrderTracker && (
            <button
              onClick={onOpenOrderTracker}
              className="bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 px-3 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <PackageSearch className="w-3.5 h-3.5" />
              <span>پیگیری زنده مرسوله</span>
            </button>
          )}

          {onOpenPriceAlert && (
            <button
              onClick={onOpenPriceAlert}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 py-1.5 px-3 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 font-black"
            >
              <Bell className="w-3.5 h-3.5" />
              <span>هشدار کاهش قیمت</span>
            </button>
          )}

          {onOpenAIAssistant && (
            <button
              onClick={onOpenAIAssistant}
              className="bg-purple-600 hover:bg-purple-700 text-white py-1.5 px-3 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>مشاور هوشمند خرید (AI)</span>
            </button>
          )}

          {onOpenSEOInspector && (
            <button
              onClick={onOpenSEOInspector}
              className="bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 px-3 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>شناسنامه فنی و استانداردهای گوگل</span>
            </button>
          )}

          {onOpenSitemap && (
            <button
              onClick={onOpenSitemap}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-1.5 px-3 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 border border-slate-700"
            >
              <FileCode className="w-3.5 h-3.5 text-emerald-400" />
              <span>نقشه کامل دسترسی صفحات</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
