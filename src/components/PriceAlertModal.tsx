import React, { useState } from 'react';
import { X, Bell, CheckCircle2, ShieldCheck, Mail, Phone, Tag } from 'lucide-react';
import { Product } from '../types';

interface PriceAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
  allProducts: Product[];
}

export const PriceAlertModal: React.FC<PriceAlertModalProps> = ({
  isOpen,
  onClose,
  product,
  allProducts,
}) => {
  const [selectedProductId, setSelectedProductId] = useState<string>(product?.id || '');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [targetPrice, setTargetPrice] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const currentProduct = allProducts.find((p) => p.id === selectedProductId) || product || allProducts[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!phoneOrEmail.trim()) {
      setErrorMsg('لطفا شماره همراه یا ایمیل خود را وارد نمایید.');
      return;
    }

    // Save alert to local state / localStorage
    const savedAlerts = JSON.parse(localStorage.getItem('pasha_price_alerts') || '[]');
    savedAlerts.push({
      productId: currentProduct?.id,
      productTitle: currentProduct?.title,
      phoneOrEmail: phoneOrEmail.trim(),
      targetPrice: targetPrice || currentProduct?.price,
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem('pasha_price_alerts', JSON.stringify(savedAlerts));

    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setPhoneOrEmail('');
    setTargetPrice('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 font-vazir animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-black text-lg">هشدار کاهش قیمت و پیشنهاد شگفت‌انگیز</h2>
              <p className="text-xs text-slate-400">اطلاع‌رسانی آنی پیامکی به محض ارزان شدن کالا</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-5">
          {isSubmitted ? (
            <div className="py-8 text-center space-y-4 animate-fade-in">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-black text-lg text-slate-900">درخواست هشدار با موفقیت فعال شد!</h3>
              <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
                به محض اینکه قیمت محصول <span className="font-bold text-red-600">{currentProduct?.title}</span> شامل
                تخفیف یا ورود به پیشنهاد شگفت‌انگیز شود، پیامک اطلاع‌رسانی ارسال خواهد شد.
              </p>
              <button
                onClick={handleReset}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-6 rounded-xl text-xs transition-colors cursor-pointer"
              >
                متوجه شدم و بستن
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Target Product Selection */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-slate-700">کالای انتخابی:</label>
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 text-xs font-bold text-slate-900 focus:outline-hidden focus:border-amber-500"
                >
                  {allProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.price.toLocaleString('fa-IR')} تومان)
                    </option>
                  ))}
                </select>
              </div>

              {/* Product Card Preview */}
              {currentProduct && (
                <div className="bg-amber-50/70 border border-amber-200 p-3.5 rounded-2xl flex items-center gap-3">
                  <img
                    src={currentProduct.image}
                    alt={currentProduct.title}
                    className="w-14 h-14 object-contain rounded-xl bg-white p-1 border border-amber-200"
                  />
                  <div>
                    <h4 className="font-black text-xs text-slate-900 line-clamp-1">{currentProduct.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-bold text-red-600">
                        قیمت فعلی: {currentProduct.price.toLocaleString('fa-IR')} تومان
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Target Price */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-slate-700">
                  قیمت مدنظر جهت اطلاع‌رسانی (تومان): <span className="text-slate-400 font-normal">(اختیاری)</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    placeholder="مثلا: ۸۰,۰۰۰,۰۰۰"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 pl-10 text-xs font-bold text-slate-900 focus:outline-hidden focus:border-amber-500 dir-ltr text-right"
                  />
                  <Tag className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              {/* Contact Field */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-slate-700">شماره موبایل یا ایمیل شما:</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="۰۹۱۲۱۲۳۴۵۶۷ یا email@example.com"
                    value={phoneOrEmail}
                    onChange={(e) => setPhoneOrEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-2xl p-3 pl-10 text-xs font-bold text-slate-900 focus:outline-hidden focus:border-amber-500 dir-ltr text-right"
                  />
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              {errorMsg && <p className="text-xs text-red-500 font-bold">{errorMsg}</p>}

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-3 px-4 rounded-2xl text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
              >
                <Bell className="w-4 h-4" />
                <span>ثبت هشدار افت قیمت پاشا</span>
              </button>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>اطلاعات شما کاملا محفوظ است</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-600 hover:text-slate-900 font-bold cursor-pointer"
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
};
