import React from 'react';
import { Filter, RotateCcw, Check, Sparkles, Box } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { FilterState } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';

interface FilterSidebarProps {
  filter: FilterState;
  onFilterChange: (newFilter: Partial<FilterState>) => void;
  onResetFilter: () => void;
  availableBrands: string[];
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filter,
  onFilterChange,
  onResetFilter,
  availableBrands
}) => {
  return (
    <aside className="w-full lg:w-64 shrink-0 bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-6 h-fit sticky top-28">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2 text-gray-900 font-black text-sm">
          <Filter className="w-4 h-4 text-red-500" />
          <span>فیلترهای پیشرفته</span>
        </div>
        <button
          onClick={onResetFilter}
          className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 font-bold cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>حذف فیلترها</span>
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="text-xs font-extrabold text-gray-800 mb-3">دسته‌بندی‌ها</h4>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pl-1">
          <button
            onClick={() => onFilterChange({ category: 'all' })}
            className={`w-full text-right text-xs py-2 px-3 rounded-xl transition-colors cursor-pointer ${
              filter.category === 'all'
                ? 'bg-red-50 text-digi-red font-bold'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            همه دسته‌بندی‌ها
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => onFilterChange({ category: cat.id })}
              className={`w-full text-right text-xs py-2 px-3 rounded-xl transition-colors cursor-pointer flex items-center justify-between ${
                filter.category === cat.id
                  ? 'bg-red-50 text-digi-red font-bold'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-3 pt-3 border-t border-gray-100">
        {/* In-Stock Only */}
        <label className="flex items-center justify-between cursor-pointer py-1">
          <span className="text-xs font-bold text-gray-700 flex items-center gap-2">
            <Box className="w-4 h-4 text-emerald-600" />
            فقط کالاهای موجود
          </span>
          <input
            type="checkbox"
            checked={filter.inStockOnly}
            onChange={(e) => onFilterChange({ inStockOnly: e.target.checked })}
            className="w-4 h-4 accent-digi-red rounded cursor-pointer"
          />
        </label>

        {/* Incredible Offers Only */}
        <label className="flex items-center justify-between cursor-pointer py-1">
          <span className="text-xs font-bold text-gray-700 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            پیشنهاد شگفت‌انگیز
          </span>
          <input
            type="checkbox"
            checked={filter.incredibleOffersOnly}
            onChange={(e) => onFilterChange({ incredibleOffersOnly: e.target.checked })}
            className="w-4 h-4 accent-digi-red rounded cursor-pointer"
          />
        </label>
      </div>

      {/* Brand Selector */}
      {availableBrands.length > 0 && (
        <div className="pt-3 border-t border-gray-100">
          <h4 className="text-xs font-extrabold text-gray-800 mb-3">برندها</h4>
          <div className="space-y-2 max-h-36 overflow-y-auto pl-1">
            <button
              onClick={() => onFilterChange({ brand: 'all' })}
              className={`w-full text-right text-xs py-1.5 px-3 rounded-lg cursor-pointer ${
                filter.brand === 'all' ? 'bg-red-50 text-digi-red font-bold' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              همه برندها
            </button>
            {availableBrands.map(b => (
              <button
                key={b}
                onClick={() => onFilterChange({ brand: b })}
                className={`w-full text-right text-xs py-1.5 px-3 rounded-lg cursor-pointer ${
                  filter.brand === b ? 'bg-red-50 text-digi-red font-bold' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price Range Slider */}
      <div className="pt-3 border-t border-gray-100">
        <h4 className="text-xs font-extrabold text-gray-800 mb-3">محدوده قیمت (تومان)</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-[11px] text-gray-500 font-bold">
            <span>تا: {formatPrice(filter.maxPrice)}</span>
          </div>
          <input
            type="range"
            min={50000}
            max={80000000}
            step={500000}
            value={filter.maxPrice}
            onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
            className="w-full accent-digi-red cursor-pointer"
          />
        </div>
      </div>
    </aside>
  );
};
