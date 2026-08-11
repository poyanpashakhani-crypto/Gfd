import React from 'react';
import { Star, Truck, ShieldCheck, Plus, Check, Heart } from 'lucide-react';
import { Product } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isInCart?: boolean;
  isWishlisted?: boolean;
  onToggleWishlist?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart,
  isInCart,
  isWishlisted,
  onToggleWishlist
}) => {
  return (
    <div 
      onClick={() => onSelect(product)}
      className="bg-white rounded-3xl p-4 border border-gray-100 hover:border-red-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group cursor-pointer relative"
    >
      {/* Top badges & rating */}
      <div className="flex items-center justify-between mb-3">
        {product.isIncredibleOffer ? (
          <span className="bg-red-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-lg shadow-xs">
            پیشنهاد ویژه
          </span>
        ) : product.badges?.[0] ? (
          <span className="bg-gray-100 text-gray-700 text-[10px] font-bold px-2 py-0.5 rounded-lg">
            {product.badges[0]}
          </span>
        ) : <span />}

        {/* Rating */}
        <div className="flex items-center gap-1 text-[11px] font-extrabold text-gray-600 bg-gray-50 px-2 py-0.5 rounded-lg">
          <span>{toPersianDigits(product.rating)}</span>
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
        </div>
      </div>

      {/* Product Image Container following geometric nested border radius */}
      <div className="aspect-square bg-gray-50 rounded-2xl mb-3 flex items-center justify-center relative overflow-hidden p-3 border border-gray-50">
        {onToggleWishlist && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            className={`absolute top-2 left-2 z-10 p-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
              isWishlisted ? 'bg-white text-red-500 shadow-md' : 'bg-black/10 text-gray-500 hover:text-red-500 hover:bg-white'
            }`}
            title="افزودن به علاقه‌مندی‌ها"
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-red-500' : ''}`} />
          </button>
        )}
        <img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Title */}
      <h3 className="text-xs font-bold text-gray-700 line-clamp-2 h-9 mb-2 leading-relaxed">
        {product.title}
      </h3>

      {/* Express Shipping Indicator */}
      <div className="flex items-center gap-1.5 text-[11px] text-gray-500 mb-3">
        <Truck className="w-3.5 h-3.5 text-emerald-600" />
        <span className="text-[10px] font-medium">ارسال سریع پاشا</span>
      </div>

      {/* Price & Add button footer */}
      <div className="pt-3 border-t border-gray-50 flex items-center justify-between mt-auto">
        {/* Quick Add Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className={`p-2.5 rounded-2xl transition-all cursor-pointer ${
            isInCart
              ? 'bg-emerald-500 text-white shadow-xs'
              : 'bg-red-50 hover:bg-red-500 text-red-500 hover:text-white'
          }`}
          title={isInCart ? 'در سبد خرید وجود دارد' : 'افزودن به سبد'}
        >
          {isInCart ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </button>

        {/* Price column */}
        <div className="text-left">
          {product.discountPercent > 0 && (
            <div className="flex items-center justify-end gap-1.5 mb-1">
              <span className="text-[11px] text-gray-400 line-through font-medium">
                {formatPrice(product.originalPrice, false)}
              </span>
              <span className="bg-red-500 text-white text-[11px] font-black px-2 py-0.5 rounded-lg dir-ltr">
                ٪{toPersianDigits(product.discountPercent)}
              </span>
            </div>
          )}
          <div className="flex items-center gap-1 justify-end">
            <span className="text-lg font-black text-gray-900 tracking-tight">
              {formatPrice(product.price, false)}
            </span>
            <span className="text-[10px] text-gray-500 font-bold">تومان</span>
          </div>
        </div>
      </div>
    </div>
  );
};
