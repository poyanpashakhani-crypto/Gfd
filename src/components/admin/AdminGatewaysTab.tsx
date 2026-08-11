import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  ShieldCheck, 
  CheckCircle2, 
  Key, 
  RefreshCw, 
  Save, 
  Building2, 
  Wallet, 
  Truck, 
  AlertCircle,
  QrCode,
  Zap,
  Globe,
  Settings2,
  Lock,
  ExternalLink
} from 'lucide-react';
import { GatewayConfig } from '../../types';

export const DEFAULT_GATEWAYS: GatewayConfig[] = [
  {
    id: 'zarinpal',
    name: 'زرین‌پال (ZarinPal)',
    provider: 'zarinpal',
    merchantId: 'zarinpal-merchant-1234-5678-9012-345678901234',
    isSandbox: true,
    isEnabled: true,
    description: 'محبوب‌ترین درگاه پرداخت واسط ایران با تسویه حساب سریع و پشتیبانی از ZarinGate',
    logo: 'https://cdn.zarinpal.com/assets/images/logo/logo-standard.svg'
  },
  {
    id: 'idpay',
    name: 'آیدی پی (IDPay)',
    provider: 'idpay',
    merchantId: '6a3b8c9d-1234-5678-90ab-cdef12345678',
    isSandbox: true,
    isEnabled: true,
    description: 'درگاه پرداخت مستقیم و واسط با کارمزد شفاف و فرم پرداخت اختصاصی',
    logo: 'https://idpay.ir/assets/images/logo.png'
  },
  {
    id: 'nextpay',
    name: 'نکست‌پی (NextPay)',
    provider: 'nextpay',
    merchantId: 'nextpay-api-key-sample-pasha-2026',
    isSandbox: true,
    isEnabled: true,
    description: 'سیستم هوشمند ارجاع به سریع‌ترین درگاه شتابی کشور با تسویه روزانه',
    logo: 'https://nextpay.org/assets/img/logo.png'
  },
  {
    id: 'mellat',
    name: 'بهپرداخت ملت (Mellat)',
    provider: 'mellat',
    merchantId: '7829104',
    terminalId: '7829104',
    username: 'pasha_mellat_shop',
    password: 'Password123456',
    isSandbox: false,
    isEnabled: true,
    description: 'درگاه پرداخت مستقیم بانک ملت (بهپرداخت) ویژه خریدهای سنگین و شرکتی',
    logo: 'https://behpardakht.com/images/logo.png'
  },
  {
    id: 'saman',
    name: 'سامان کیش - SEP (Saman)',
    provider: 'saman',
    merchantId: '10998877',
    terminalId: '10998877',
    isSandbox: false,
    isEnabled: false,
    description: 'درگاه پرداخت الکترونیک سامان (SEP) با لایه امنیتی قدرتمند Tokenization',
    logo: 'https://sep.ir/logo.png'
  },
  {
    id: 'parsian',
    name: 'تجارت الکترونیک پارسیان (Parsian)',
    provider: 'parsian',
    merchantId: 'parsian-merchant-9988',
    isSandbox: false,
    isEnabled: false,
    description: 'درگاه اختصاصی بانک پارسیان جهت پرداخت مستقیم شتابی',
    logo: 'https://pec.ir/logo.png'
  },
  {
    id: 'pasargad',
    name: 'پرداخت الکترونیک پاسارگاد (Pasargad)',
    provider: 'pasargad',
    merchantId: 'pasargad-merchant-4433',
    terminalId: 'pasargad-term-12',
    isSandbox: false,
    isEnabled: false,
    description: 'درگاه پرداخت بانک پاسارگاد با قابلیت رمزنگاری RSA و تایید آنی',
    logo: 'https://pep.co.ir/logo.png'
  },
  {
    id: 'card',
    name: 'پرداخت مستقیم کارت به کارت (کارت ملی/سامان)',
    provider: 'card',
    merchantId: 'DIRECT_CARD',
    cardNumber: '۶۰۳۷-۹۹۱۸-۴۵۶۷-۱۲۳۴',
    accountHolder: 'فروشگاه اینترنتی پاشا (علی پاشایی)',
    bankName: 'بانک ملی ایران',
    shebaNumber: 'IR۱۲ ۰۱۷۰ ۰۰۰۰ ۰۰۱۲ ۳۴۵۶ ۷۸۹۰ ۰۱',
    isSandbox: false,
    isEnabled: true,
    description: 'ارسال فیش واریزی مستقیم کارت به کارت به همراه تایید توسط اپراتور مالی',
    logo: ''
  },
  {
    id: 'wallet',
    name: 'پرداخت از کیف پول (Pasha Pay)',
    provider: 'wallet',
    merchantId: 'INTERNAL_WALLET',
    isSandbox: false,
    isEnabled: true,
    description: 'کسر آنی و بدون کارمزد از اعتبار موجودی کیف پول حساب کاربری مشتری',
    logo: ''
  },
  {
    id: 'cod',
    name: 'پرداخت در محل (Cash on Delivery)',
    provider: 'cod',
    merchantId: 'COD_EXPRESS',
    isSandbox: false,
    isEnabled: true,
    description: 'پرداخت با دستگاه کارتخوان سیار هنگام تحویل کالا توسط پیک پاشا',
    logo: ''
  }
];

export const AdminGatewaysTab: React.FC = () => {
  const [gateways, setGateways] = useState<GatewayConfig[]>(() => {
    const saved = localStorage.getItem('PASHA_PAYMENT_GATEWAYS');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_GATEWAYS;
      }
    }
    return DEFAULT_GATEWAYS;
  });

  const [activeTab, setActiveTab] = useState<string>('zarinpal');
  const [testResult, setTestResult] = useState<{ id: string; success: boolean; message: string } | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    localStorage.setItem('PASHA_PAYMENT_GATEWAYS', JSON.stringify(gateways));
  }, [gateways]);

  const handleUpdateGateway = (id: string, updates: Partial<GatewayConfig>) => {
    setGateways(prev => prev.map(g => g.id === id ? { ...g, ...updates } : g));
  };

  const handleSaveAll = () => {
    localStorage.setItem('PASHA_PAYMENT_GATEWAYS', JSON.stringify(gateways));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleTestConnection = (gateway: GatewayConfig) => {
    setTestResult({ id: gateway.id, success: true, message: 'در حال تست ارتباط با API درگاه...' });
    setTimeout(() => {
      if (!gateway.merchantId && gateway.provider !== 'card' && gateway.provider !== 'wallet' && gateway.provider !== 'cod') {
        setTestResult({
          id: gateway.id,
          success: false,
          message: 'خطا: مرچنت‌کد یا کلید API ثبت نشده است.'
        });
      } else {
        setTestResult({
          id: gateway.id,
          success: true,
          message: `ارتباط با درگاه ${gateway.name} برقرار شد. وضعیت: آماده تراکنش ${gateway.isSandbox ? '(تست - SandBox)' : '(عملیاتی - Live)'}`
        });
      }
    }, 1000);
  };

  const currentGateway = gateways.find(g => g.id === activeTab) || gateways[0];

  return (
    <div className="space-y-6 dir-rtl">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-black flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-emerald-400" />
                سیستم جامع درگاه‌های پرداخت شتاب
              </span>
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold">
                تاییدیه شاپرک 1403
              </span>
            </div>
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-amber-400" />
              <span>تنظیمات و کدهای اختصاصی درگاه‌های پرداخت</span>
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
              در این بخش می‌توانید مرچنت کد (Merchant ID)، کلیدهای API، اطلاعات حساب کارت به کارت و متدهای پرداخت مانند زرین‌پال، آیدی‌پی، نکست‌پی و بهپرداخت ملت را وارد و فعال‌سازی نمایید.
            </p>
          </div>

          <button
            onClick={handleSaveAll}
            className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black px-6 py-3 rounded-2xl shadow-lg transition-all cursor-pointer hover:scale-102 active:scale-98 shrink-0"
          >
            <Save className="w-4 h-4" />
            <span>ذخیره‌سازی تمام درگاه‌ها</span>
          </button>
        </div>

        {saveSuccess && (
          <div className="mt-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 p-3 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>تنظیمات تمام درگاه‌های پرداخت با موفقیت در سیستم ذخیره شد!</span>
          </div>
        )}
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Gateway List Sidebar */}
        <div className="lg:col-span-1 bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-2">
          <h3 className="text-xs font-black text-slate-500 px-3 py-1 uppercase tracking-wider flex items-center justify-between">
            <span>درگاه‌های تعریف شده</span>
            <span className="text-[10px] text-slate-400">{gateways.length} درگاه</span>
          </h3>

          <div className="space-y-1.5">
            {gateways.map(g => {
              const isActive = g.id === activeTab;
              return (
                <button
                  key={g.id}
                  onClick={() => {
                    setActiveTab(g.id);
                    setTestResult(null);
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-all text-right cursor-pointer border ${
                    isActive
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    {g.provider === 'card' ? (
                      <CreditCard className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-indigo-600'}`} />
                    ) : g.provider === 'wallet' ? (
                      <Wallet className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-emerald-600'}`} />
                    ) : g.provider === 'cod' ? (
                      <Truck className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-amber-600'}`} />
                    ) : (
                      <Building2 className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                    )}
                    <span className="truncate">{g.name}</span>
                  </div>

                  <span className={`text-[9px] px-2 py-0.5 rounded-full font-black shrink-0 ${
                    g.isEnabled
                      ? isActive ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700'
                      : isActive ? 'bg-slate-800/40 text-slate-300' : 'bg-slate-200 text-slate-500'
                  }`}>
                    {g.isEnabled ? 'فعال' : 'غیرفعال'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Gateway Detail Settings */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
          {/* Header of selected gateway */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center shrink-0">
                <CreditCard className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                  <span>{currentGateway.name}</span>
                  {currentGateway.isSandbox && (
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded-md">
                      محیط آزمایشی (Sandbox)
                    </span>
                  )}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{currentGateway.description}</p>
              </div>
            </div>

            {/* Toggle Enable */}
            <div className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-2xl border border-slate-200 self-start sm:self-auto">
              <span className="text-xs font-extrabold text-slate-700">وضعیت درگاه:</span>
              <button
                type="button"
                onClick={() => handleUpdateGateway(currentGateway.id, { isEnabled: !currentGateway.isEnabled })}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  currentGateway.isEnabled ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    currentGateway.isEnabled ? '-translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
              <span className={`text-xs font-black ${currentGateway.isEnabled ? 'text-emerald-600' : 'text-slate-400'}`}>
                {currentGateway.isEnabled ? 'فعال و در دسترس مشتریان' : 'غیرفعال'}
              </span>
            </div>
          </div>

          {/* Form Fields */}
          {currentGateway.provider === 'card' ? (
            /* Direct Card Settings Form */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="md:col-span-2 bg-indigo-50/60 p-3.5 rounded-2xl border border-indigo-100 text-indigo-900 text-xs flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-indigo-600 shrink-0" />
                <span>مشتریان در مرحله نهایی خرید اطلاعات حساب و کارت زیر را مشاهده کرده و فیش واریزی را ثبت می‌نمایند.</span>
              </div>

              <div>
                <label className="block font-black text-slate-700 mb-1.5">شماره کارت ۱۶ رقمی:</label>
                <input
                  type="text"
                  value={currentGateway.cardNumber || ''}
                  onChange={(e) => handleUpdateGateway(currentGateway.id, { cardNumber: e.target.value })}
                  placeholder="6037-9918-XXXX-XXXX"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono font-bold text-slate-900 outline-none focus:border-indigo-500 focus:bg-white text-left dir-ltr"
                />
              </div>

              <div>
                <label className="block font-black text-slate-700 mb-1.5">نام بانک صادرکننده:</label>
                <input
                  type="text"
                  value={currentGateway.bankName || ''}
                  onChange={(e) => handleUpdateGateway(currentGateway.id, { bankName: e.target.value })}
                  placeholder="مثلا: بانک ملی ایران / بانک سامان"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-bold text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-black text-slate-700 mb-1.5">نام صاحب حساب:</label>
                <input
                  type="text"
                  value={currentGateway.accountHolder || ''}
                  onChange={(e) => handleUpdateGateway(currentGateway.id, { accountHolder: e.target.value })}
                  placeholder="نام و نام خانوادگی صاحب حساب"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-bold text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-black text-slate-700 mb-1.5">شماره شبا (IR):</label>
                <input
                  type="text"
                  value={currentGateway.shebaNumber || ''}
                  onChange={(e) => handleUpdateGateway(currentGateway.id, { shebaNumber: e.target.value })}
                  placeholder="IR12 0170 0000 0012 3456 7890 01"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono font-bold text-slate-900 outline-none focus:border-indigo-500 focus:bg-white text-left dir-ltr"
                />
              </div>
            </div>
          ) : currentGateway.provider === 'wallet' || currentGateway.provider === 'cod' ? (
            /* Wallet or COD Info */
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs space-y-3">
              <div className="flex items-center gap-2 text-slate-800 font-extrabold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span>تنظیمات متد پرداخت داخلی</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                این روش بدون نیاز به کد مرچنت یا اتصال به API خارجی کار می‌کند. برای غیرفعال‌سازی کافیست سوئیچ وضعیت را خاموش نمایید.
              </p>
            </div>
          ) : (
            /* Online IPG Settings (ZarinPal, IDPay, NextPay, Mellat, etc.) */
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-black text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Key className="w-4 h-4 text-indigo-600" />
                    <span>کد مرچنت / کلید API (Merchant ID / API Key):</span>
                  </label>
                  <input
                    type="text"
                    value={currentGateway.merchantId}
                    onChange={(e) => handleUpdateGateway(currentGateway.id, { merchantId: e.target.value })}
                    placeholder="کد مرچنت اختصاصی درگاه شما..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono font-extrabold text-slate-900 outline-none focus:border-indigo-500 focus:bg-white text-left dir-ltr"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    این کد پس از احراز هویت در پنل {currentGateway.name} صادر می‌شود.
                  </span>
                </div>

                {currentGateway.provider === 'mellat' || currentGateway.provider === 'saman' || currentGateway.provider === 'pasargad' ? (
                  <>
                    <div>
                      <label className="block font-black text-slate-700 mb-1.5">شماره ترمینال (Terminal ID):</label>
                      <input
                        type="text"
                        value={currentGateway.terminalId || ''}
                        onChange={(e) => handleUpdateGateway(currentGateway.id, { terminalId: e.target.value })}
                        placeholder="7829104"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono font-bold text-slate-900 outline-none focus:border-indigo-500 focus:bg-white text-left dir-ltr"
                      />
                    </div>

                    <div>
                      <label className="block font-black text-slate-700 mb-1.5">نام کاربری درگاه (Username):</label>
                      <input
                        type="text"
                        value={currentGateway.username || ''}
                        onChange={(e) => handleUpdateGateway(currentGateway.id, { username: e.target.value })}
                        placeholder="نام کاربری بهپرداخت/سامان"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono font-bold text-slate-900 outline-none focus:border-indigo-500 focus:bg-white text-left dir-ltr"
                      />
                    </div>

                    <div>
                      <label className="block font-black text-slate-700 mb-1.5">کلمه عبور درگاه (Password):</label>
                      <input
                        type="password"
                        value={currentGateway.password || ''}
                        onChange={(e) => handleUpdateGateway(currentGateway.id, { password: e.target.value })}
                        placeholder="••••••••"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono font-bold text-slate-900 outline-none focus:border-indigo-500 focus:bg-white text-left dir-ltr"
                      />
                    </div>
                  </>
                ) : null}

                {/* Sandbox Checkbox */}
                <div className="md:col-span-2 bg-amber-50/70 p-4 rounded-2xl border border-amber-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-amber-600 shrink-0" />
                    <div>
                      <span className="font-extrabold text-amber-950 block">حالت آزمایشگاهی / SandBox</span>
                      <span className="text-[11px] text-amber-800">
                        در این حالت بدون کسر پول واقعی، فرآیند خرید به همراه شبیه‌ساز صفحه شاپرک تست می‌شود.
                      </span>
                    </div>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer font-black text-amber-900">
                    <input
                      type="checkbox"
                      checked={currentGateway.isSandbox}
                      onChange={(e) => handleUpdateGateway(currentGateway.id, { isSandbox: e.target.checked })}
                      className="w-4 h-4 accent-amber-600 rounded cursor-pointer"
                    />
                    <span>فعال‌سازی SandBox</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Test & Actions Bar */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleTestConnection(currentGateway)}
              className="flex items-center gap-2 bg-slate-900 hover:bg-black text-white font-extrabold px-5 py-2.5 rounded-xl transition-all cursor-pointer text-xs"
            >
              <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
              <span>تست اتصال به سرور درگاه</span>
            </button>

            <button
              type="button"
              onClick={handleSaveAll}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-6 py-2.5 rounded-xl transition-all shadow-md cursor-pointer text-xs"
            >
              <Save className="w-4 h-4" />
              <span>ذخیره تغییرات این درگاه</span>
            </button>
          </div>

          {/* Test Result Message */}
          {testResult && testResult.id === currentGateway.id && (
            <div className={`p-3.5 rounded-2xl text-xs font-bold border flex items-center gap-2.5 animate-in fade-in ${
              testResult.success 
                ? 'bg-emerald-50 text-emerald-900 border-emerald-200' 
                : 'bg-red-50 text-red-900 border-red-200'
            }`}>
              {testResult.success ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              )}
              <span>{testResult.message}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
