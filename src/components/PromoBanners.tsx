import React from 'react';
import { PROMO_GRID_BANNERS } from '../data/banners';

interface PromoBannersProps {
  onSelectCategory: (catId: string) => void;
}

export const PromoBanners: React.FC<PromoBannersProps> = ({ onSelectCategory }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 my-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {PROMO_GRID_BANNERS.map((banner) => (
          <div
            key={banner.id}
            onClick={() => onSelectCategory(banner.link.replace('#', ''))}
            className="relative h-48 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer border-4 border-white bg-white"
          >
            <img
              src={banner.image}
              alt={banner.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent flex items-end p-5">
              <h4 className="text-white font-extrabold text-sm leading-snug drop-shadow-sm">
                {banner.title}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
