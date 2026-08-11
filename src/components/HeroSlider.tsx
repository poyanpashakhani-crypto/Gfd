import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { HERO_BANNERS } from '../data/banners';
import { Banner } from '../types';

interface HeroSliderProps {
  banners?: Banner[];
  onBannerClick?: (tag: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ banners, onBannerClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeBanners = (banners && banners.length > 0) ? banners : HERO_BANNERS;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeBanners.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? activeBanners.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
  };

  const currentBanner = activeBanners[currentIndex] || activeBanners[0];

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 my-4">
      <div className="relative h-64 sm:h-80 md:h-[400px] bg-slate-900 rounded-3xl overflow-hidden shadow-md border-4 border-white group flex items-center">
        <img
          src={currentBanner.image}
          alt={currentBanner.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 ease-out scale-100 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-slate-950/90 via-slate-900/60 to-transparent z-10 flex flex-col justify-center p-8 sm:p-12 md:p-16">
          {currentBanner.tag && (
            <span className="inline-block bg-yellow-400 text-slate-900 text-[10px] font-black px-3.5 py-1 rounded-full w-fit mb-3 uppercase tracking-wider shadow-sm">
              {currentBanner.tag}
            </span>
          )}
          <h2 className="text-white font-black text-2xl sm:text-4xl md:text-5xl max-w-2xl leading-tight tracking-tight drop-shadow-md">
            {currentBanner.title}
          </h2>
          <div className="mt-6">
            <button
              onClick={() => onBannerClick?.(currentBanner.tag || '')}
              className="bg-white text-indigo-900 hover:bg-slate-100 font-bold text-xs sm:text-sm px-8 py-3 rounded-2xl transition-all shadow-xl hover:scale-105 cursor-pointer"
            >
              اکنون بخرید | مشاهده محصولات
            </button>
          </div>
        </div>

        {/* Arrow controls */}
        <button
          onClick={handlePrev}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-xl backdrop-blur-xs opacity-80 lg:opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-xl backdrop-blur-xs opacity-80 lg:opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Dots indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-black/40 backdrop-blur-xs px-3 py-1.5 rounded-full border border-white/10">
          {activeBanners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                currentIndex === idx ? 'w-6 bg-white' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

