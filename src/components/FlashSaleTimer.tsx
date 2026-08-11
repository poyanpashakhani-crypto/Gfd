import React, { useState, useEffect } from 'react';
import { Flame, Clock, Sparkles, Zap, ArrowLeft } from 'lucide-react';
import { Product } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';

interface FlashSaleTimerProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const FlashSaleTimer: React.FC<FlashSaleTimerProps> = ({
  products,
  onSelectProduct,
  onAddToCart
}) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 42,
    seconds: 15
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const flashProducts = products.filter(p => p.isIncredibleOffer || p.discountPercent > 10).slice(0, 4);

  if (flashProducts.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-red-600 via-digi-red to-red-700 text-white rounded-3xl p-4 sm:p-6 shadow-xl mb-8 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 border-b border-white/20 pb-4">
        {/* Flash Title & Icon */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white text-digi-red rounded-2xl flex items-center justify-center font-black text-xl shadow-md animate-bounce">
            <Flame className="w-7 h-7 fill-digi-red" />
          </div>
          <div>
            <h2 className="font-black text-lg sm:text-xl flex items-center gap-2">
              <span>حراج شگفت‌انگیز و پیشنهاد لحظه‌ای پاشا</span>
              <span className="bg-amber-400 text-slate-900 text-[10px] font-black px-2.5 py-0.5 rounded-full">
                تا ۵۰٪ تخفیف
              </span>
            </h2>
            <p className="text-xs text-red-100 mt-0.5">تخفیف‌های زمان‌دار محدود به انبار اختصاصی پاشا</p>
          </div>
        </div>

        {/* Live Countdown Clock */}
        <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20">
          <Clock className="w-4 h-4 text-amber-300" />
          <span className="text-xs font-bold text-red-100 ml-1">زمان باقیمانده:</span>
          <div className="flex items-center gap-1 font-mono font-black text-sm dir-ltr">
            <span className="bg-white text-slate-900 px-2 py-0.5 rounded-lg shadow-xs">
              {toPersianDigits(String(timeLeft.hours).padStart(2, '0'))}
            </span>
            <span>:</span>
            <span className="bg-white text-slate-900 px-2 py-0.5 rounded-lg shadow-xs">
              {toPersianDigits(String(timeLeft.minutes).padStart(2, '0'))}
            </span>
            <span>:</span>
            <span className="bg-white text-slate-900 px-2 py-0.5 rounded-lg shadow-xs text-digi-red">
              {toPersianDigits(String(timeLeft.seconds).padStart(2, '0'))}
            </span>
          </div>
        </div>
      </div>

      {/* Product Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {flashProducts.map(prod => (
          <div
            key={prod.id}
            className="bg-white text-gray-900 rounded-2xl p-3.5 shadow-md border border-red-100 flex flex-col justify-between hover:scale-[1.02] transition-all cursor-pointer group"
            onClick={() => onSelectProduct(prod)}
          >
            <div>
              <div className="relative mb-2">
                <span className="absolute top-2 right-2 bg-digi-red text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-md z-10">
                  {toPersianDigits(prod.discountPercent)}٪ تخفیف
                </span>
                <img
                  src={prod.image}
                  alt={prod.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-32 object-contain rounded-xl p-2 bg-gray-50 group-hover:scale-105 transition-transform"
                />
              </div>

              <h4 className="text-xs font-bold text-gray-900 line-clamp-1 mb-2">{prod.title}</h4>

              {/* Price comparison */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] text-gray-400 line-through">
                  {formatPrice(prod.originalPrice)}
                </span>
                <span className="text-sm font-black text-digi-red">
                  {formatPrice(prod.price)}
                </span>
              </div>

              {/* Stock Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-gray-500 font-bold">
                  <span>فروش رفته: {toPersianDigits(85)}٪</span>
                  <span className="text-digi-red">تنها {toPersianDigits(prod.stock)} عدد مانده</span>
                </div>
                <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-digi-red h-full rounded-full w-[85%]"></div>
                </div>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(prod);
              }}
              className="mt-3 w-full bg-slate-900 hover:bg-black text-white text-xs font-bold py-2 rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>خرید آنلاین شگفت‌انگیز</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
