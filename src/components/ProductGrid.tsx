import React from 'react';
import { ArrowUpDown, SlidersHorizontal, PackageSearch } from 'lucide-react';
import { Product, FilterState } from '../types';
import { ProductCard } from './ProductCard';
import { toPersianDigits } from '../utils/persian';

interface ProductGridProps {
  products: Product[];
  filter: FilterState;
  onFilterChange: (newFilter: Partial<FilterState>) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  cartProductIds: string[];
  wishlistIds?: string[];
  onToggleWishlist?: (productId: string) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  filter,
  onFilterChange,
  onSelectProduct,
  onAddToCart,
  cartProductIds,
  wishlistIds = [],
  onToggleWishlist
}) => {
  const sortOptions: { label: string; value: FilterState['sortBy'] }[] = [
    { label: 'مرتبط‌ترین', value: 'popular' },
    { label: 'پرفروش‌ترین', value: 'bestselling' },
    { label: 'جدیدترین', value: 'newest' },
    { label: 'ارزان‌ترین', value: 'cheapest' },
    { label: 'گران‌ترین', value: 'expensive' }
  ];

  return (
    <div className="flex-1 space-y-4">
      {/* Top Filter & Sort Bar */}
      <div className="bg-white rounded-3xl p-4 border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
        {/* Sort Options */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto no-scrollbar py-1">
          <div className="flex items-center gap-1.5 text-xs text-gray-500 font-extrabold ml-2 shrink-0">
            <ArrowUpDown className="w-4 h-4 text-red-500" />
            <span>مرتب‌سازی:</span>
          </div>
          {sortOptions.map(opt => (
            <button
              key={opt.value}
              onClick={() => onFilterChange({ sortBy: opt.value })}
              className={`text-xs px-3.5 py-2 rounded-2xl whitespace-nowrap transition-colors cursor-pointer font-bold ${
                filter.sortBy === opt.value
                  ? 'bg-red-500 text-white shadow-xs'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Item Count */}
        <div className="text-xs text-gray-500 font-bold shrink-0 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
          <span>{toPersianDigits(products.length)} کالا</span>
        </div>
      </div>

      {/* Grid List */}
      {products.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 flex flex-col items-center justify-center my-6">
          <PackageSearch className="w-16 h-16 text-gray-300 mb-4 animate-bounce" />
          <h3 className="text-base font-extrabold text-gray-800 mb-2">کالایی با این مشخصات یافت نشد</h3>
          <p className="text-xs text-gray-500 max-w-sm">
            پیشنهاد می‌کنیم عبارت جستجو را تغییر دهید یا فیلترهای اعمال شده را بازنشانی کنید.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
              isInCart={cartProductIds.includes(product.id)}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      )}
    </div>
  );
};
