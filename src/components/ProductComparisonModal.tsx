import React, { useState } from 'react';
import { X, Scale, Plus, Trash2, ShoppingCart, Check, Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface ProductComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  allProducts: Product[];
  comparisonProducts: Product[];
  onRemoveProduct: (productId: string) => void;
  onAddProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductComparisonModal: React.FC<ProductComparisonModalProps> = ({
  isOpen,
  onClose,
  allProducts,
  comparisonProducts,
  onRemoveProduct,
  onAddProduct,
  onAddToCart,
  onSelectProduct,
}) => {
  const [selectedProductId, setSelectedProductId] = useState<string>('');

  if (!isOpen) return null;

  // Filter products available to add (not already in comparison)
  const availableProducts = allProducts.filter(
    (p) => !comparisonProducts.some((cp) => cp.id === p.id)
  );

  const handleAddSelected = () => {
    if (!selectedProductId) return;
    const prod = allProducts.find((p) => p.id === selectedProductId);
    if (prod) {
      onAddProduct(prod);
      setSelectedProductId('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 font-vazir animate-fade-in">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-4 sm:p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-red-500/20 text-red-400 rounded-2xl border border-red-500/30">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-black text-lg sm:text-xl">مقایسه هوشمند مشخصات محصولات</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                مقایسه پایاپای قیمت، گارانتی، امتیاز خریداران و مشخصات فنی کالاهای پاشا
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {/* Add Product Selector Bar */}
          {comparisonProducts.length < 3 && (
            <div className="bg-slate-50 border border-slate-200 p-3 sm:p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-slate-700 font-bold text-xs sm:text-sm">
                <Plus className="w-4 h-4 text-red-500" />
                <span>افزودن کالای جدید به لیست مقایسه (حداکثر ۳ کالا):</span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-red-500 flex-1 sm:w-64"
                >
                  <option value="">انتخاب از بین تمام محصولات...</option>
                  {availableProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.price.toLocaleString('fa-IR')} تومان)
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleAddSelected}
                  disabled={!selectedProductId}
                  className="bg-red-500 hover:bg-red-600 disabled:bg-slate-300 text-white font-bold py-2 px-4 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer shrink-0"
                >
                  افزودن
                </button>
              </div>
            </div>
          )}

          {/* Empty State */}
          {comparisonProducts.length === 0 ? (
            <div className="py-12 text-center text-slate-500 space-y-3">
              <Scale className="w-12 h-12 mx-auto text-slate-300" />
              <p className="font-extrabold text-sm sm:text-base text-slate-700">
                هیچ کالایی در جدول مقایسه قرار ندارد.
              </p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                از منوی بالا محصول مورد نظر خود را انتخاب کرده و دکمه افزودن را بزنید تا جزییات تخصصی مقایسه شوند.
              </p>
            </div>
          ) : (
            /* Comparison Table Grid */
            <div className="overflow-x-auto border border-slate-200 rounded-2xl">
              <table className="w-full text-right text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200">
                    <th className="p-3 sm:p-4 font-black text-slate-700 w-1/4">مشخصات / محصول</th>
                    {comparisonProducts.map((prod) => (
                      <th key={prod.id} className="p-3 sm:p-4 font-bold text-slate-900 border-r border-slate-200 align-top">
                        <div className="flex flex-col items-center text-center space-y-2">
                          <button
                            onClick={() => onRemoveProduct(prod.id)}
                            className="self-end p-1 text-slate-400 hover:text-red-500 transition-colors"
                            title="حذف از مقایسه"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <img
                            src={prod.image}
                            alt={prod.title}
                            referrerPolicy="no-referrer"
                            className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl bg-white p-1 border border-slate-200"
                          />
                          <h3
                            onClick={() => {
                              onSelectProduct(prod);
                              onClose();
                            }}
                            className="font-black text-xs sm:text-sm text-slate-900 hover:text-red-500 cursor-pointer line-clamp-2"
                          >
                            {prod.title}
                          </h3>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {/* Row: Price */}
                  <tr className="hover:bg-slate-50/80">
                    <td className="p-3 sm:p-4 font-black text-slate-800 bg-slate-50/50">قیمت فروش پاشا</td>
                    {comparisonProducts.map((p) => (
                      <td key={p.id} className="p-3 sm:p-4 border-r border-slate-200 font-black text-red-600 text-sm sm:text-base">
                        {p.price.toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-500">تومان</span>
                      </td>
                    ))}
                  </tr>

                  {/* Row: Discount / Badge */}
                  <tr className="hover:bg-slate-50/80">
                    <td className="p-3 sm:p-4 font-bold text-slate-800 bg-slate-50/50">پیشنهاد شگفت‌انگیز</td>
                    {comparisonProducts.map((p) => (
                      <td key={p.id} className="p-3 sm:p-4 border-r border-slate-200">
                        {p.isIncredibleOffer ? (
                          <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 text-xs px-2.5 py-1 rounded-full font-black">
                            <Check className="w-3.5 h-3.5" />
                            دارای تخفیف ویژه ({p.discountPercent}٪)
                          </span>
                        ) : (
                          <span className="text-slate-400 text-xs">قیمت استاندارد</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Row: Rating & Satisfaction */}
                  <tr className="hover:bg-slate-50/80">
                    <td className="p-3 sm:p-4 font-bold text-slate-800 bg-slate-50/50">رضایت خریداران</td>
                    {comparisonProducts.map((p) => (
                      <td key={p.id} className="p-3 sm:p-4 border-r border-slate-200">
                        <div className="flex items-center gap-1 font-bold text-amber-600">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                          <span>{p.rating.toLocaleString('fa-IR')} از ۵</span>
                          <span className="text-xs text-slate-400 font-normal">({p.reviewsCount} نظر)</span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Row: Guarantee */}
                  <tr className="hover:bg-slate-50/80">
                    <td className="p-3 sm:p-4 font-bold text-slate-800 bg-slate-50/50">گارانتی و خدمات</td>
                    {comparisonProducts.map((p) => (
                      <td key={p.id} className="p-3 sm:p-4 border-r border-slate-200 text-xs font-semibold text-slate-700">
                        <div className="flex items-center gap-1">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          <span>{p.guarantee || 'گارانتی ۱۸ ماهه رسمی پاشا'}</span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Row: Stock Status */}
                  <tr className="hover:bg-slate-50/80">
                    <td className="p-3 sm:p-4 font-bold text-slate-800 bg-slate-50/50">موجودی انبار مرکزی</td>
                    {comparisonProducts.map((p) => (
                      <td key={p.id} className="p-3 sm:p-4 border-r border-slate-200 text-xs font-bold">
                        {p.stock > 0 ? (
                          <span className="text-emerald-600">موجود در انبار ({p.stock.toLocaleString('fa-IR')} عدد)</span>
                        ) : (
                          <span className="text-red-500">ناموجود</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Dynamic Specs Rows */}
                  <tr className="bg-slate-200/60 font-black text-slate-800">
                    <td colSpan={comparisonProducts.length + 1} className="p-2.5 text-xs text-center">
                      مشخصات تخصصی و ویژگی‌ها
                    </td>
                  </tr>

                  {/* Specs mapping */}
                  {Array.from(
                    new Set(comparisonProducts.flatMap((p) => p.specs?.map((s) => s.label) || []))
                  ).map((specLabel) => (
                    <tr key={specLabel} className="hover:bg-slate-50/80">
                      <td className="p-3 sm:p-4 font-bold text-slate-700 bg-slate-50/50">{specLabel}</td>
                      {comparisonProducts.map((p) => {
                        const val = p.specs?.find((s) => s.label === specLabel)?.value;
                        return (
                          <td key={p.id} className="p-3 sm:p-4 border-r border-slate-200 text-xs">
                            {val ? <span className="font-medium text-slate-900">{val}</span> : <span className="text-slate-400">-</span>}
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  {/* Action Buttons Row */}
                  <tr className="bg-slate-50">
                    <td className="p-3 sm:p-4 font-black text-slate-800">اقدام نهایی</td>
                    {comparisonProducts.map((p) => (
                      <td key={p.id} className="p-3 sm:p-4 border-r border-slate-200">
                        <button
                          onClick={() => {
                            onAddToCart(p);
                            onClose();
                          }}
                          className="w-full bg-red-500 hover:bg-red-600 text-white font-black py-2 px-3 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>افزودن به سبد</span>
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500 font-extrabold">
            فروشگاه پاشا - تضمین دقیق‌ترین مقایسه مشخصات و قیمت‌های بازار
          </span>
          <button
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-900 text-white font-bold py-2 px-5 rounded-xl text-xs transition-colors cursor-pointer"
          >
            بستن پنجره
          </button>
        </div>
      </div>
    </div>
  );
};
