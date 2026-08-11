import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Timer, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import { Product } from '../types';
import { formatCountdown, formatPrice, toPersianDigits } from '../utils/persian';

interface IncredibleOffersProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const IncredibleOffers: React.FC<IncredibleOffersProps> = ({
  products,
  onSelectProduct,
  onAddToCart
}) => {
  const incredibleProducts = products.filter(p => p.isIncredibleOffer);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Countdown timer logic (e.g. 14 hours 25 min remaining)
  const [secondsLeft, setSecondsLeft] = useState(14 * 3600 + 25 * 60 + 45);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 12 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const countdown = formatCountdown(secondsLeft);

  return (
    <div id="incredible-offers" className="max-w-7xl mx-auto px-4 my-8">
      <div className="bg-gradient-to-br from-red-600 to-red-500 rounded-3xl p-6 sm:p-8 shadow-xl text-white">
        <div className="flex flex-col lg:flex-row items-center gap-6">
          {/* Left Title Box & Countdown */}
          <div className="flex flex-col items-center text-center lg:w-52 shrink-0">
            <div className="flex flex-col items-center gap-1 mb-2">
              <Sparkles className="w-7 h-7 text-yellow-300 animate-pulse mb-1" />
              <h2 className="text-2xl sm:text-3xl font-black leading-tight tracking-tight">
                پیشنهاد<br />شگفت‌انگیز
              </h2>
            </div>
            <div className="w-12 h-1 bg-white/30 rounded-full my-3" />
            <p className="text-xs text-red-100 font-medium mb-4 max-w-xs">
              تخفیف‌های ویژه روزانه با ضمانت اصالت کالا
            </p>

            {/* Countdown timer badge */}
            <div className="flex items-center gap-1 bg-black/25 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/20 shadow-inner">
              <Timer className="w-4 h-4 text-yellow-300 ml-1" />
              <div className="flex items-center gap-1 font-mono font-black text-sm dir-ltr">
                <span className="bg-white text-gray-900 px-2 py-0.5 rounded-lg shadow-xs">{countdown.seconds}</span>
                <span>:</span>
                <span className="bg-white text-gray-900 px-2 py-0.5 rounded-lg shadow-xs">{countdown.minutes}</span>
                <span>:</span>
                <span className="bg-white text-gray-900 px-2 py-0.5 rounded-lg shadow-xs">{countdown.hours}</span>
              </div>
            </div>
          </div>

          {/* Horizontal Product Cards Carousel */}
          <div className="flex-1 w-full relative group/carousel">
            {/* Scroll Left Button */}
            <button
              onClick={() => handleScroll('left')}
              className="hidden lg:flex absolute -left-3 top-1/2 -translate-y-1/2 z-20 bg-white text-gray-800 p-2.5 rounded-full shadow-xl border border-gray-100 hover:bg-gray-50 transition-all cursor-pointer"
              title="قبلی"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>

            {/* Scroll Right Button */}
            <button
              onClick={() => handleScroll('right')}
              className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 bg-white text-gray-800 p-2.5 rounded-full shadow-xl border border-gray-100 hover:bg-gray-50 transition-all cursor-pointer"
              title="بعدی"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>

            <div ref={scrollRef} className="w-full overflow-x-auto pb-2 no-scrollbar scroll-smooth">
              <div className="flex items-center gap-4">
              {incredibleProducts.map(product => (
                <div
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="w-56 sm:w-64 bg-white rounded-3xl p-4 text-gray-800 shadow-sm hover:shadow-xl transition-all cursor-pointer shrink-0 flex flex-col justify-between group relative border border-gray-100"
                >
                  <div className="aspect-square bg-gray-50 rounded-2xl mb-3 flex items-center justify-center relative overflow-hidden p-3 border border-gray-50">
                    <img
                      src={product.image}
                      alt={product.title}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2 right-2 bg-red-500 text-white text-[11px] font-black px-2.5 py-0.5 rounded-lg shadow-sm dir-ltr">
                      ٪{toPersianDigits(product.discountPercent)}
                    </span>
                  </div>

                  <h3 className="text-xs font-bold text-gray-700 line-clamp-2 h-9 mb-3 leading-relaxed">
                    {product.title}
                  </h3>

                  <div className="mt-auto pt-2 border-t border-gray-50">
                    <div className="flex items-center justify-between text-[11px] text-gray-400 line-through mb-1">
                      <span>{formatPrice(product.originalPrice, false)}</span>
                      <span className="text-[10px]">تومان</span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-red-500 text-white text-[11px] font-black px-2 py-0.5 rounded-lg">
                        {toPersianDigits(product.discountPercent)}٪
                      </span>
                      <div className="text-left">
                        <span className="text-lg font-black text-gray-900 tracking-tight">
                          {formatPrice(product.price, false)}
                        </span>
                        <span className="text-[10px] text-gray-500 font-bold mr-1">تومان</span>
                      </div>
                    </div>

                    {/* Stock progress bar */}
                    <div className="mt-2">
                      <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-red-500 h-full rounded-full" 
                          style={{ width: `${Math.min(100, (product.stock / 25) * 100)}%` }} 
                        />
                      </div>
                      <span className="text-[10px] text-gray-400 mt-1 block text-right font-medium">
                        موجودی در انبار: {toPersianDigits(product.stock)} عدد
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};
