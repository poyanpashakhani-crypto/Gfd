import React from 'react';
import { X, Heart, ShoppingCart, Trash2, ArrowLeft } from 'lucide-react';
import { Product } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onAddToCart,
  onSelectProduct
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-gray-100 relative animate-in zoom-in-95 duration-200 p-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-50 text-digi-red rounded-2xl flex items-center justify-center">
              <Heart className="w-5 h-5 fill-digi-red" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-gray-900">لیست علاقه‌مندی‌های من</h3>
              <p className="text-xs text-gray-500">{toPersianDigits(wishlistProducts.length)} کالا ذخیره شده</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-12 text-gray-400 space-y-3">
            <Heart className="w-12 h-12 mx-auto stroke-1" />
            <p className="text-xs font-bold">لیست علاقه‌مندی‌های شما خالی است!</p>
            <p className="text-[11px]">با کلیک روی آیکون قلب در کارت محصولات، آن‌ها را ذخیره کنید.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {wishlistProducts.map(prod => (
              <div
                key={prod.id}
                className="bg-gray-50 rounded-2xl p-3 border border-gray-200 flex items-center justify-between gap-3 hover:border-red-200 transition-all"
              >
                <div
                  onClick={() => {
                    onSelectProduct(prod);
                    onClose();
                  }}
                  className="flex items-center gap-3 cursor-pointer flex-1"
                >
                  <img src={prod.image} alt={prod.title} referrerPolicy="no-referrer" className="w-16 h-16 object-contain rounded-xl bg-white p-1 border border-gray-100" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 line-clamp-1">{prod.title}</h4>
                    <span className="text-xs font-black text-digi-red block mt-1">{formatPrice(prod.price)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onAddToCart(prod)}
                    className="bg-digi-red hover:bg-red-600 text-white text-xs font-bold py-2 px-3 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">افزودن به سبد</span>
                  </button>

                  <button
                    onClick={() => onRemoveFromWishlist(prod.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                    title="حذف از لیست"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
