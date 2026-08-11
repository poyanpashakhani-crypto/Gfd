import React, { useState } from 'react';
import { 
  X, 
  FileCode, 
  Copy, 
  Check, 
  ExternalLink, 
  Globe, 
  Layers, 
  CheckCircle2, 
  Download
} from 'lucide-react';
import { Product } from '../types';
import { INITIAL_ARTICLES } from '../data/articles';
import { INITIAL_DID_YOU_KNOW } from '../data/didYouKnow';
import { INITIAL_LANDING_PAGES } from '../data/landingPages';

interface SitemapModalProps {
  isOpen: boolean;
  onClose: () => void;
  allProducts: Product[];
  onNavigate: (route: string) => void;
}

export const SitemapModal: React.FC<SitemapModalProps> = ({
  isOpen,
  onClose,
  allProducts,
  onNavigate
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'visual' | 'xml'>('visual');

  if (!isOpen) return null;

  const baseUrl = window.location.origin + window.location.pathname;

  const urls = [
    { loc: `${baseUrl}`, priority: '1.0', changefreq: 'daily', title: 'صفحه اصلی فروشگاه' },
    { loc: `${baseUrl}#catalog`, priority: '0.9', changefreq: 'daily', title: 'کاتالوگ و لیست تمام محصولات' },
    { loc: `${baseUrl}#blog`, priority: '0.8', changefreq: 'weekly', title: 'اتاق خبر و مجله تخصصی' },
    { loc: `${baseUrl}#did-you-know`, priority: '0.8', changefreq: 'weekly', title: 'آیا می‌دانید؟ (FAQ)' },
    
    // Programmatic Landing Pages
    ...INITIAL_LANDING_PAGES.map(lp => ({
      loc: `${baseUrl}#topic/${lp.slug}`,
      priority: '0.9',
      changefreq: 'weekly',
      title: `لندینگ هدفمند: ${lp.targetKeyword}`
    })),

    // Product pages
    ...allProducts.map(p => ({
      loc: `${baseUrl}#product/${p.id}`,
      priority: '0.8',
      changefreq: 'daily',
      title: `کالا: ${p.title}`
    })),

    // Articles
    ...INITIAL_ARTICLES.map(a => ({
      loc: `${baseUrl}#blog/${a.slug}`,
      priority: '0.7',
      changefreq: 'monthly',
      title: `مقاله: ${a.title}`
    })),

    // Did you know
    ...INITIAL_DID_YOU_KNOW.map(d => ({
      loc: `${baseUrl}#did-you-know/${d.slug}`,
      priority: '0.7',
      changefreq: 'monthly',
      title: `پرسش: ${d.question}`
    }))
  ];

  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(xmlContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 font-vazir">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-gray-100">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
              <FileCode className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="font-black text-base sm:text-lg">نقشه کامل ساختار و مسیرهای دسترسی صفحات سایت</h2>
              <p className="text-xs text-slate-400">راهنمای دقیق ناوبری، دسترسی سریع به کالاها، دسته‌بندی‌ها و مجله تخصصی پاشا</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action & Tab bar */}
        <div className="flex items-center justify-between px-6 py-3 bg-slate-50 border-b border-gray-200 text-xs font-bold">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('visual')}
              className={`py-2 px-4 rounded-xl transition-colors cursor-pointer ${
                activeTab === 'visual' ? 'bg-red-500 text-white shadow-xs' : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              نمای ساختاری ({urls.length} آدرس)
            </button>
            <button
              onClick={() => setActiveTab('xml')}
              className={`py-2 px-4 rounded-xl transition-colors cursor-pointer ${
                activeTab === 'xml' ? 'bg-red-500 text-white shadow-xs' : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              کد خروجی XML
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-4 rounded-xl transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'کپی شد' : 'کپی فایل sitemap.xml'}</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'visual' && (
            <div className="space-y-2">
              {urls.map((u, i) => (
                <div
                  key={i}
                  className="bg-gray-50 hover:bg-red-50/50 p-3 rounded-2xl border border-gray-200 hover:border-red-300 transition-all flex items-center justify-between gap-4 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <span className="font-extrabold text-gray-900 block truncate">{u.title}</span>
                    <span className="font-mono text-gray-500 text-[11px] truncate block">{u.loc}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="bg-emerald-100 text-emerald-800 font-mono text-[10px] font-bold py-0.5 px-2 rounded-md">
                      P: {u.priority}
                    </span>
                    <button
                      onClick={() => {
                        const route = u.loc.split('#')[1] ? `#${u.loc.split('#')[1]}` : '#catalog';
                        onNavigate(route);
                        onClose();
                      }}
                      className="bg-white hover:bg-red-500 hover:text-white border border-gray-200 p-1.5 rounded-lg text-gray-700 transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'xml' && (
            <pre className="bg-slate-900 text-emerald-400 p-4 rounded-2xl text-xs font-mono overflow-x-auto border border-slate-800 leading-relaxed max-h-96">
              {xmlContent}
            </pre>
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
