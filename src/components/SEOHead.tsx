import React, { useEffect, useState } from 'react';
import { Search, Code2, CheckCircle2, Globe, Eye, Copy, Check, Sparkles, X } from 'lucide-react';
import { Product } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';

interface SEOHeadProps {
  selectedProduct?: Product | null;
  isOpen: boolean;
  onClose: () => void;
  allProducts: Product[];
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  selectedProduct,
  isOpen,
  onClose,
  allProducts
}) => {
  const [copied, setCopied] = useState(false);

  // Generate Google Schema Org JSON-LD
  const generateProductSchema = (product: Product) => {
    return {
      '@context': 'https://schema.org/',
      '@type': 'Product',
      'name': product.title,
      'image': [product.image, ...(product.images || [])],
      'description': product.description,
      'sku': product.id,
      'brand': {
        '@type': 'Brand',
        'name': product.brand || 'پاشا'
      },
      'offers': {
        '@type': 'Offer',
        'url': `https://pasha-shop.ir/product/${product.id}`,
        'priceCurrency': 'IRT',
        'price': product.price,
        'priceValidUntil': '2026-12-31',
        'itemCondition': 'https://schema.org/NewCondition',
        'availability': product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        'seller': {
          '@type': 'Organization',
          'name': 'فروشگاه اینترنتی پاشا'
        }
      },
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': product.rating,
        'reviewCount': product.reviewsCount || 12,
        'bestRating': '5',
        'worstRating': '1'
      }
    };
  };

  const generateOrganizationSchema = () => {
    return {
      '@context': 'https://schema.org',
      '@type': 'OnlineStore',
      'name': 'فروشگاه اینترنتی پاشا',
      'alternateName': 'Pasha Online Shop',
      'url': 'https://pasha-shop.ir',
      'logo': 'https://pasha-shop.ir/logo.png',
      'sameAs': [
        'https://instagram.com/pashashop',
        'https://telegram.me/pashashop'
      ],
      'potentialAction': {
        '@type': 'SearchAction',
        'target': 'https://pasha-shop.ir/search?q={search_term_string}',
        'query-input': 'required name=search_term_string'
      }
    };
  };

  const activeSchema = selectedProduct
    ? generateProductSchema(selectedProduct)
    : generateOrganizationSchema();

  const jsonLdString = JSON.stringify(activeSchema, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonLdString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 relative animate-in zoom-in-95 duration-200 p-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
                <span>موتور سئو و اسکیمای گوگل (JSON-LD Microdata)</span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                  Google Rich Results Ready
                </span>
              </h3>
              <p className="text-xs text-gray-500">مشاهده ظاهر وب‌سایت در نتایج گوگل و کدهای ساختاریافته</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Google Search Result Preview Card */}
        <div className="mb-6 space-y-3">
          <h4 className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-blue-600" />
            پیش‌نمایش زنده در نتایج گوگل (Google Rich Snippet Simulator):
          </h4>
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs font-sans text-right space-y-1 dir-rtl">
            <div className="flex items-center gap-2 text-[11px] text-gray-600">
              <span className="font-bold text-gray-800">فروشگاه اینترنتی پاشا</span>
              <span>›</span>
              <span className="text-gray-500">
                {selectedProduct ? `محصولات / ${selectedProduct.brand}` : 'صفحه اصلی'}
              </span>
            </div>
            <h3 className="text-blue-800 hover:underline font-bold text-sm cursor-pointer line-clamp-1">
              {selectedProduct ? `${selectedProduct.title} - بهترین قیمت و خرید اینترنتی | پاشا` : 'فروشگاه اینترنتی پاشا - خرید آنلاین کالای دیجیتال و لوازم خانگی'}
            </h3>
            <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
              {selectedProduct
                ? `${selectedProduct.description} - ارسال اکسپرس زیر ۳ ساعت، تضمین اصالت کالا و گارانتی معتبر در فروشگاه پاشا.`
                : 'خرید جدیدترین گوشی‌های موبایل، لپ‌تاپ، لوازم جانبی و لوازم خانگی با تضمین بهترین قیمت و ارسال اکسپرس در فروشگاه پاشا.'}
            </p>

            {selectedProduct && (
              <div className="pt-2 flex items-center gap-4 text-xs font-bold text-gray-700 border-t border-gray-100 mt-2">
                <span className="text-emerald-700">قیمت: {formatPrice(selectedProduct.price)}</span>
                <span className="text-amber-600">امتیاز: ★ {toPersianDigits(selectedProduct.rating)} ({toPersianDigits(selectedProduct.reviewsCount || 15)} رای)</span>
                <span className="text-blue-600">وضعیت: موجود در انبار پاشا</span>
              </div>
            )}
          </div>
        </div>

        {/* JSON-LD Schema Code Inspector */}
        <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl relative font-mono text-xs overflow-x-auto border border-slate-800">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-3 text-slate-400 font-sans text-[11px]">
            <span className="flex items-center gap-1">
              <Code2 className="w-3.5 h-3.5 text-emerald-400" />
              کد استاندارد Schema.org (تگ script application/ld+json):
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-white px-2.5 py-1 rounded-lg transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'کپی شد!' : 'کپی کد JSON-LD'}</span>
            </button>
          </div>
          <pre className="text-[11px] leading-relaxed text-emerald-300 max-h-60 overflow-y-auto dir-ltr text-left">
            {jsonLdString}
          </pre>
        </div>
      </div>
    </div>
  );
};
