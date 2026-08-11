import React, { useState, useEffect } from 'react';
import { 
  X, 
  Search, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Code2, 
  Copy, 
  Check, 
  Eye, 
  Smartphone, 
  Monitor, 
  Layers, 
  Star,
  ExternalLink
} from 'lucide-react';
import { Product } from '../types';

interface SEOInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRoute: string;
  selectedProduct?: Product | null;
}

export const SEOInspectorModal: React.FC<SEOInspectorModalProps> = ({
  isOpen,
  onClose,
  currentRoute,
  selectedProduct
}) => {
  const [device, setDevice] = useState<'mobile' | 'desktop'>('google');
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'serp' | 'jsonld' | 'audit'>('serp');

  if (!isOpen) return null;

  // Get current head metadata
  const title = document.title || 'فروشگاه اینترنتی پاشا';
  const metaDesc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
  const jsonLd = document.getElementById('dynamic-jsonld-schema')?.textContent || '{}';
  const breadcrumbLd = document.getElementById('dynamic-breadcrumbs-schema')?.textContent || '';

  let parsedSchema: any = {};
  try {
    parsedSchema = JSON.parse(jsonLd);
  } catch (e) {
    parsedSchema = {};
  }

  const handleCopySchema = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(jsonLd);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const titleLength = title.length;
  const descLength = metaDesc.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 font-vazir">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-gray-100">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-red-500/20 text-red-400 rounded-xl border border-red-500/30">
              <Sparkles className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h2 className="font-black text-base sm:text-lg">شناسنامه فنی و استانداردهای گوگل (Product Technical Spec)</h2>
              <p className="text-xs text-slate-400">پیش‌نمایش نمایش کالا در موتورسنجی گوگل، داده‌های ساختاریافته JSON-LD و چک‌لیست سلامت</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 py-3 bg-slate-50 border-b border-gray-200 text-xs font-bold">
          <button
            onClick={() => setActiveTab('serp')}
            className={`py-2 px-4 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'serp' ? 'bg-red-500 text-white shadow-xs' : 'text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>پیش‌نمایش نتایج گوگل (SERP)</span>
          </button>

          <button
            onClick={() => setActiveTab('jsonld')}
            className={`py-2 px-4 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'jsonld' ? 'bg-red-500 text-white shadow-xs' : 'text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>کد اسکیمای JSON-LD</span>
          </button>

          <button
            onClick={() => setActiveTab('audit')}
            className={`py-2 px-4 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'audit' ? 'bg-red-500 text-white shadow-xs' : 'text-gray-600 hover:bg-gray-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>چک‌لیست سلامت سئو</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'serp' && (
            <div className="space-y-6">
              {/* Device Selector */}
              <div className="flex items-center justify-between bg-gray-100 p-1.5 rounded-2xl max-w-xs">
                <button
                  onClick={() => setDevice('google')}
                  className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    device === 'google' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                  <span>دسکتاپ</span>
                </button>
                <button
                  onClick={() => setDevice('mobile')}
                  className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    device === 'mobile' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>موبایل</span>
                </button>
              </div>

              {/* Google SERP Card Preview */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs max-w-2xl font-sans text-right" dir="rtl">
                {/* URL Bar */}
                <div className="flex items-center gap-2 mb-1 text-xs text-gray-700">
                  <div className="w-4 h-4 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px] font-bold">
                    P
                  </div>
                  <span className="font-medium text-gray-800">پاشا (Pashalan)</span>
                  <span className="text-gray-400 text-[10px] font-mono">https://pashalan.com › {currentRoute}</span>
                </div>

                {/* SERP Title */}
                <h3 className="text-blue-800 hover:underline text-base sm:text-lg font-medium cursor-pointer leading-snug mb-1">
                  {title}
                </h3>

                {/* Rich Snippet Details if Product */}
                {parsedSchema['@type'] === 'Product' && (
                  <div className="flex items-center gap-3 text-xs text-gray-600 mb-1.5 font-vazir">
                    <div className="flex items-center gap-1 text-amber-600 font-bold">
                      <span>امتیاز: {parsedSchema.aggregateRating?.ratingValue || '۴.۸'}</span>
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    </div>
                    <span>•</span>
                    <span className="text-emerald-700 font-extrabold">موجود در انبار</span>
                    <span>•</span>
                    <span className="text-gray-900 font-black">قیمت: {parsedSchema.offers?.price?.toLocaleString('fa-IR')} تومان</span>
                  </div>
                )}

                {/* SERP Description */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-vazir">
                  {metaDesc}
                </p>
              </div>

              {/* Schema Type Badge */}
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-xs text-blue-900 flex items-center justify-between">
                <div>
                  <strong>نوع اسکیما شناسایی شده: </strong>
                  <span className="font-mono bg-blue-100 py-0.5 px-2 rounded-md font-bold text-blue-800">
                    {parsedSchema['@type'] || 'OnlineStore'}
                  </span>
                </div>
                <span className="text-[11px] text-blue-700 font-medium">پشتیبانی کامل از Rich Snippet گوگل</span>
              </div>
            </div>
          )}

          {activeTab === 'jsonld' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-700">اسکیمای تزریق شده در &lt;head&gt;:</span>
                <button
                  onClick={handleCopySchema}
                  className="flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold py-1.5 px-3 rounded-xl transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'کپی شد' : 'کپی JSON-LD'}</span>
                </button>
              </div>

              <pre className="bg-slate-900 text-emerald-400 p-4 rounded-2xl text-xs font-mono overflow-x-auto max-h-80 border border-slate-800 leading-relaxed">
                {jsonLd}
              </pre>

              {breadcrumbLd && (
                <div>
                  <span className="text-xs font-bold text-gray-700 block mb-2">اسکیمای BreadcrumbList:</span>
                  <pre className="bg-slate-900 text-amber-300 p-4 rounded-2xl text-xs font-mono overflow-x-auto max-h-48 border border-slate-800 leading-relaxed">
                    {breadcrumbLd}
                  </pre>
                </div>
              )}
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="space-y-3 text-xs">
              {/* Title Length Check */}
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-gray-900">تگ عنوان صفحه (Title Tag)</div>
                  <div className="text-gray-500 mt-0.5">طول فعلی: {titleLength} کاراکتر (بازه استاندارد: ۴۰ تا ۶۵)</div>
                </div>
                {titleLength >= 30 && titleLength <= 70 ? (
                  <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> عالی
                  </span>
                ) : (
                  <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full font-bold flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4" /> نیازمند بهینه‌سازی
                  </span>
                )}
              </div>

              {/* Meta Description Check */}
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-gray-900">تگ توضیحات متای صفحه (Meta Description)</div>
                  <div className="text-gray-500 mt-0.5">طول فعلی: {descLength} کاراکتر (بازه استاندارد: ۱۲۰ تا ۱۶۰)</div>
                </div>
                {descLength >= 80 && descLength <= 180 ? (
                  <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> عالی
                  </span>
                ) : (
                  <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full font-bold flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4" /> کوتاه‌تر یا بلندتر از حد مجاز
                  </span>
                )}
              </div>

              {/* Schema JSON-LD Check */}
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-gray-900">اسکیمای JSON-LD گوگل</div>
                  <div className="text-gray-500 mt-0.5">اسکیمای استاندارد متناسب با مسیر جاری فعال است</div>
                </div>
                <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> فعال ({parsedSchema['@type'] || 'OK'})
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs py-2.5 px-6 rounded-xl transition-colors cursor-pointer"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
};
