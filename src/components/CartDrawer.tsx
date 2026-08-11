import React from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingCart, 
  ArrowLeft, 
  ShieldCheck, 
  Truck,
  Sparkles
} from 'lucide-react';
import { CartItem } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  if (!isOpen) return null;

  const totalOriginalPrice = cartItems.reduce(
    (acc, item) => acc + item.product.originalPrice * item.quantity,
    0
  );
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const totalDiscount = totalOriginalPrice - totalPrice;
  const shippingFee = totalPrice > 500000 ? 0 : 49000;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex justify-end animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl relative animate-in slide-in-from-left duration-300">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-2 font-black text-base text-gray-800">
            <ShoppingCart className="w-5 h-5 text-digi-red" />
            <span>سبد خرید شما ({toPersianDigits(cartItems.length)})</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-400">
              <ShoppingCart className="w-16 h-16 stroke-1 text-gray-300 mb-4 animate-bounce" />
              <h3 className="font-extrabold text-sm text-gray-700 mb-1">سبد خرید شما خالی است!</h3>
              <p className="text-xs text-gray-400 max-w-xs">
                می‌توانید برای مشاهده محصولات بیشتر به صفحه اصلی مراجعه کنید.
              </p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.product.id}
                className="bg-gray-50/80 rounded-2xl p-3 border border-gray-100 space-y-3 relative group"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-cover rounded-xl border border-gray-200 bg-white"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-gray-800 line-clamp-2 leading-relaxed">
                      {item.product.title}
                    </h4>
                    {item.selectedColor && (
                      <span className="inline-flex items-center gap-1.5 text-[10px] text-gray-500 mt-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/10"
                          style={{ backgroundColor: item.selectedColor.hex }}
                        />
                        {item.selectedColor.name}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Quantity Controls & Price */}
                <div className="flex items-center justify-between pt-2 border-t border-gray-200/60">
                  <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 p-1 shadow-xs">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      className="p-1 hover:bg-gray-100 rounded-lg text-gray-700 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-extrabold text-gray-800 px-2">
                      {toPersianDigits(item.quantity)}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                      className="p-1 hover:bg-gray-100 rounded-lg text-gray-700 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-left">
                    {item.product.discountPercent > 0 && (
                      <span className="text-[10px] text-gray-400 line-through block">
                        {formatPrice(item.product.originalPrice * item.quantity, false)}
                      </span>
                    )}
                    <span className="text-xs font-black text-gray-900">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-white shadow-lg space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-gray-500">
                <span>قیمت کالاها ({toPersianDigits(cartItems.length)})</span>
                <span>{formatPrice(totalOriginalPrice)}</span>
              </div>
              {totalDiscount > 0 && (
                <div className="flex justify-between text-digi-red font-bold">
                  <span>سود شما از خرید</span>
                  <span>{formatPrice(totalDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500">
                <span>هزینه ارسال</span>
                <span className={shippingFee === 0 ? 'text-emerald-600 font-bold' : ''}>
                  {shippingFee === 0 ? 'رایگان (پاشاپلاس)' : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-black text-gray-900 pt-2 border-t border-gray-100">
                <span>مبلغ قابل پرداخت</span>
                <span>{formatPrice(totalPrice + shippingFee)}</span>
              </div>
            </div>

            <button
              onClick={onProceedToCheckout}
              className="w-full bg-digi-red hover:bg-red-600 text-white font-extrabold text-sm py-3 px-4 rounded-2xl transition-all shadow-lg hover:shadow-red-200 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>تایید و تکمیل سفارش</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
