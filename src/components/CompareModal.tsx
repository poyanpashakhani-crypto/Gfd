import React, { useState } from 'react';
import { X, Scale, Plus, Check, Star, Trash2 } from 'lucide-react';
import { Product } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  allProducts: Product[];
  initialProduct?: Product | null;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  onClose,
  allProducts,
  initialProduct
}) => {
  if (!isOpen) return null;

  const [selectedProducts, setSelectedProducts] = useState<Product[]>(() => {
    if (initialProduct) {
      const others = allProducts.filter(p => p.id !== initialProduct.id);
      return [initialProduct, others[0]].filter(Boolean);
    }
    return allProducts.slice(0, 2);
  });

  const [isSelecting, setIsSelecting] = useState(false);

  const handleAddProduct = (prod: Product) => {
    if (selectedProducts.length >= 3) return;
    if (selectedProducts.find(p => p.id === prod.id)) return;
    setSelectedProducts(prev => [...prev, prod]);
    setIsSelecting(false);
  };

  const handleRemoveProduct = (id: string) => {
    setSelectedProducts(prev => prev.filter(p => p.id !== id));
  };

  // Collect unique spec keys across all selected products
  const specKeys = Array.from(
    new Set(
      selectedProducts.flatMap(p => p.specs?.map(s => s.label) || [])
    )
  );

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 relative animate-in zoom-in-95 duration-200 p-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-100 text-digi-red rounded-2xl flex items-center justify-center">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-gray-900">مقایسه هوشمند مشخصات محصولات</h3>
              <p className="text-xs text-gray-500">مقایسه پایاپای فنی، قیمت و امتیاز تا ۳ محصول همزمان</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Products Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {selectedProducts.map(prod => (
            <div key={prod.id} className="bg-gray-50 rounded-2xl p-4 border border-gray-200 relative flex flex-col items-center text-center">
              <button
                onClick={() => handleRemoveProduct(prod.id)}
                className="absolute top-3 left-3 p-1 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                title="حذف از مقایسه"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <img src={prod.image} alt={prod.title} referrerPolicy="no-referrer" className="w-24 h-24 object-contain mb-3" />
              <h4 className="text-xs font-bold text-gray-900 line-clamp-2 h-8 mb-2">{prod.title}</h4>
              <div className="text-xs font-black text-digi-red mb-1">{formatPrice(prod.price)}</div>
              <div className="flex items-center gap-1 text-[11px] font-bold text-amber-500">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{toPersianDigits(prod.rating)}</span>
              </div>
            </div>
          ))}

          {/* Add product button slot */}
          {selectedProducts.length < 3 && (
            <div className="bg-dashed border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-digi-red transition-all">
              {!isSelecting ? (
                <button
                  onClick={() => setIsSelecting(true)}
                  className="flex flex-col items-center gap-2 text-gray-500 hover:text-digi-red cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Plus className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold">افزودن محصول به مقایسه</span>
                </button>
              ) : (
                <div className="w-full space-y-2">
                  <span className="text-xs font-bold text-gray-800 block mb-2">انتخاب محصول:</span>
                  <div className="max-h-40 overflow-y-auto space-y-1 text-right">
                    {allProducts
                      .filter(p => !selectedProducts.find(sp => sp.id === p.id))
                      .map(p => (
                        <button
                          key={p.id}
                          onClick={() => handleAddProduct(p)}
                          className="w-full text-right p-2 text-xs bg-white hover:bg-red-50 hover:text-digi-red rounded-lg border border-gray-100 flex items-center justify-between transition-all cursor-pointer"
                        >
                          <span className="truncate">{p.title}</span>
                          <Plus className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Comparison Specs Matrix */}
        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200 space-y-4">
          <h4 className="text-xs font-extrabold text-gray-900 border-b border-gray-200 pb-2">جدول مقایسه پارامترهای فنی</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 font-bold">
                  <th className="p-2 text-right w-1/4">ویژگی / مشخصه</th>
                  {selectedProducts.map(p => (
                    <th key={p.id} className="p-2 text-center font-bold text-gray-800">
                      {p.brand}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-2.5 font-bold text-gray-600">قیمت پاشا</td>
                  {selectedProducts.map(p => (
                    <td key={p.id} className="p-2.5 text-center font-black text-digi-red">
                      {formatPrice(p.price)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-gray-600">گارانتی و ضمانت</td>
                  {selectedProducts.map(p => (
                    <td key={p.id} className="p-2.5 text-center text-gray-800">
                      {p.guarantee}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-2.5 font-bold text-gray-600">موجودی انبار</td>
                  {selectedProducts.map(p => (
                    <td key={p.id} className="p-2.5 text-center text-emerald-600 font-bold">
                      {toPersianDigits(p.stock)} عدد موجود
                    </td>
                  ))}
                </tr>
                {specKeys.map(key => (
                  <tr key={key}>
                    <td className="p-2.5 font-bold text-gray-600">{key}</td>
                    {selectedProducts.map(p => {
                      const spec = p.specs?.find(s => s.label === key);
                      return (
                        <td key={p.id} className="p-2.5 text-center text-gray-800">
                          {spec ? spec.value : '—'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
