import React, { useState } from 'react';
import { 
  X, 
  Server, 
  CheckCircle2, 
  Copy, 
  FileCode, 
  Download, 
  ExternalLink,
  ShieldAlert,
  Terminal,
  Folder
} from 'lucide-react';

interface CPanelExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CPanelExportModal: React.FC<CPanelExportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [copied, setCopied] = useState(false);

  const htaccessCode = `<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>`;

  const handleCopyHtaccess = () => {
    navigator.clipboard.writeText(htaccessCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-gray-100 relative animate-in zoom-in-95 duration-200 my-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 text-purple-700 rounded-2xl flex items-center justify-center font-bold">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-gray-900">راهنمای آپلود مستقیم در عمومی سی‌پنل (cPanel)</h3>
              <p className="text-xs text-emerald-600 font-bold mt-0.5">پروژه کاملاً استاتیک SPA - بدون نیاز به Node.js</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-5 my-6 text-xs text-gray-700 leading-relaxed">
          {/* Rule Compliance Banner */}
          <div className="bg-purple-50 rounded-2xl p-4 border border-purple-200/80 space-y-2">
            <div className="flex items-center gap-2 text-purple-900 font-black text-xs">
              <CheckCircle2 className="w-4 h-4 text-purple-700" />
              <span>پاسخ به قوانین اصلی شما:</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-purple-800 pr-2">
              <li><b>قانون ۱:</b> پروژه کاملاً بدون نیاز به Node.js روی هاست ساخته شده است (Static SPA).</li>
              <li><b>قانون ۲:</b> با دستور <code className="bg-purple-100 px-1.5 py-0.5 rounded font-mono">npm run build</code> تمامی فایل‌ها (HTML, JS, CSS) کامپایل و در پوشه <code className="bg-purple-100 px-1.5 py-0.5 rounded font-mono">dist</code> آماده قرارگیری مستقیم در هاست می‌شوند.</li>
            </ul>
          </div>

          {/* Steps */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-gray-900 text-xs text-right">مراحل نصب ۳ مرحله‌ای روی cPanel:</h4>

            <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 space-y-1">
              <span className="font-bold text-gray-900 block">۱. ساخت فایل‌های Build:</span>
              <p className="text-gray-600">
                در محیط توسعه دستور زیر اجرا می‌شود تا پوشه <code className="bg-gray-200 px-1 py-0.5 rounded font-mono">dist</code> ایجاد گردد:
              </p>
              <div className="bg-slate-900 text-slate-100 p-2 rounded-xl font-mono text-[11px] dir-ltr text-left flex items-center justify-between">
                <span>npm run build</span>
                <span className="text-emerald-400 text-[10px]">✔ Generate static files</span>
              </div>
            </div>

            <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 space-y-1">
              <span className="font-bold text-gray-900 block">۲. انتقال به سی‌پنل (cPanel File Manager):</span>
              <p className="text-gray-600">
                محتویات داخل پوشه <code className="bg-gray-200 px-1 py-0.5 rounded font-mono">dist</code> را زیپ کرده و در پوشه <code className="bg-gray-200 px-1 py-0.5 rounded font-mono">public_html</code> هاست سی‌پنل خود آپلود و Extract کنید.
              </p>
            </div>

            <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 block">۳. ساخت فایل htaccess. (جهت روتینگ SPA):</span>
                <button
                  onClick={handleCopyHtaccess}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-1 px-2.5 rounded-lg text-[10px] flex items-center gap-1 cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copied ? 'کپی شد!' : 'کپی کد .htaccess'}</span>
                </button>
              </div>
              <p className="text-gray-600">
                برای جلوگیری از ارور ۴۰۴ هنگام رفرش صفحات، یک فایل به نام <code className="bg-gray-200 px-1 py-0.5 rounded font-mono">.htaccess</code> در <code className="bg-gray-200 px-1 py-0.5 rounded font-mono">public_html</code> ایجاد کرده و کد زیر را درون آن قرار دهید:
              </p>
              <pre className="bg-slate-900 text-slate-100 p-3 rounded-xl font-mono text-[10px] dir-ltr text-left overflow-x-auto">
                {htaccessCode}
              </pre>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <a
            href="/dist.zip"
            download="pasha-store-dist.zip"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2.5 px-5 rounded-2xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>دانلود مستقیم فایل pasha-store-dist.zip</span>
          </a>
          
          <button
            onClick={onClose}
            className="bg-gray-900 hover:bg-black text-white text-xs font-bold py-2.5 px-5 rounded-2xl transition-colors cursor-pointer"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
};
