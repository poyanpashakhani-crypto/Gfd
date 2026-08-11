import React, { useState } from 'react';
import { Settings, Image as ImageIcon, Plus, Trash2, Store, Truck, ShieldAlert, Share2, Phone, Mail, MapPin, CheckCircle2, Save, Loader2 } from 'lucide-react';
import { Banner, ContactSettings } from '../../types';
import { hashPassword } from '../../utils/crypto';

interface AdminSettingsTabProps {
  banners: Banner[];
  onAddBanner: (banner: Banner) => void;
  onDeleteBanner: (bannerId: string) => void;
  onUpdateAdminPassword?: (newPassHash: string) => void;
  contactSettings?: ContactSettings;
  onUpdateContactSettings?: (settings: ContactSettings) => void;
}

export const AdminSettingsTab: React.FC<AdminSettingsTabProps> = ({
  banners,
  onAddBanner,
  onDeleteBanner,
  onUpdateAdminPassword,
  contactSettings,
  onUpdateContactSettings
}) => {
  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');
  const [tag, setTag] = useState('ویژه پاشا');

  const [newAdminPass, setNewAdminPass] = useState('');
  const [passSuccessMsg, setPassSuccessMsg] = useState('');
  const [passErrorMsg, setPassErrorMsg] = useState('');

  // Contact & Social Media Form State
  const [localContact, setLocalContact] = useState<ContactSettings>(() => contactSettings || {
    phone: '۰۹۱۹۷۹۴۸۰۴۲',
    mobile: '۰۹۱۹۷۲۵۴۰۷۸',
    whatsapp: '989197948042',
    telegram: 'pashashop_support',
    instagram: 'pashashop_official',
    eitaa: 'pashashop',
    rubika: 'pashashop',
    bale: 'pashashop',
    email: 'support@pashashop.ir',
    address: 'تهران، خیابان ولیعصر، نرسیده به میدان ونک، مجتمع تجاری پاشا، طبقه ۴',
    workingHours: 'شنبه تا چهارشنبه: ۹:۰۰ الی ۱۸:۰۰ | پنجشنبه‌ها: ۹:۰۰ الی ۱۴:۰۰'
  });
  const [contactSuccessMsg, setContactSuccessMsg] = useState('');

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateContactSettings) {
      onUpdateContactSettings(localContact);
    }
    localStorage.setItem('pasha_contact_settings', JSON.stringify(localContact));
    setContactSuccessMsg('اطلاعات تماس و شبکه‌های اجتماعی با موفقیت بروزرسانی شد!');
    setTimeout(() => setContactSuccessMsg(''), 4000);
  };

  const [isSavingPass, setIsSavingPass] = useState(false);

  const handlePasswordSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassSuccessMsg('');
    setPassErrorMsg('');

    const trimmed = newAdminPass.trim();
    if (!trimmed || trimmed.length < 4) {
      setPassErrorMsg('رمز عبور باید حداقل ۴ کاراکتر باشد.');
      return;
    }

    setIsSavingPass(true);
    try {
      const passHash = await hashPassword(trimmed);
      if (onUpdateAdminPassword) {
        onUpdateAdminPassword(passHash);
      }
      setPassSuccessMsg('رمز عبور پنل مدیریت با الگوریتم SHA-256 رمزنگاری و روی دیتابیس ابری (Cloud DB) برای تمام دستگاه‌ها بروزرسانی شد!');
      setNewAdminPass('');
    } catch (err) {
      console.error('Error saving admin password:', err);
      setPassErrorMsg('خطا در ذخیره‌سازی رمز عبور در دیتابیس ابری.');
    } finally {
      setIsSavingPass(false);
      setTimeout(() => setPassSuccessMsg(''), 5000);
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !image.trim()) return;

    onAddBanner({
      id: 'hero-' + Date.now(),
      title,
      image,
      link: '#catalog',
      tag
    });
    setTitle('');
    setImage('');
  };

  return (
    <div className="space-y-6">
      {/* Download Build Dist.zip Box */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-3xl p-6 border border-blue-800 shadow-md space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600/50 flex items-center justify-center border border-blue-400/30">
              <Store className="w-5 h-5 text-blue-200" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">دانلود نسخه آماده انتشار روی هاست (پکیج dist.zip)</h3>
              <p className="text-xs text-blue-200 mt-0.5">
                شامل تمامی کدهای کامپایل‌شده، فایل .htaccess، تصاویر، sitemap و فایل‌های ساختاری هاست cPanel / DirectAdmin
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              fetch('/dist.zip')
                .then(res => {
                  if (!res.ok) throw new Error('فایل یافت نشد');
                  return res.blob();
                })
                .then(blob => {
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'pashashop_dist.zip';
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                  window.URL.revokeObjectURL(url);
                })
                .catch(err => {
                  alert('در حال دانلود مستقیم فایل زیپ...');
                  window.open('/dist.zip', '_blank');
                });
            }}
            className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-black px-6 py-3 rounded-2xl transition-all shadow-lg hover:shadow-xl cursor-pointer flex items-center gap-2 text-xs shrink-0"
          >
            <Truck className="w-4 h-4 text-slate-950" />
            <span>دانلود پکیج dist.zip</span>
          </button>
        </div>

        <div className="bg-blue-950/80 rounded-2xl p-3 border border-blue-800/60 text-[11px] text-blue-200 space-y-1">
          <p className="font-bold text-amber-300">راهنمای آپلود روی هاست سی‌پنل / دایرکت ادمین:</p>
          <p>۱. فایل <code className="text-white font-mono bg-blue-900/60 px-1 py-0.5 rounded">pashashop_dist.zip</code> را دانلود و در پوشه <code className="text-white font-mono bg-blue-900/60 px-1 py-0.5 rounded">public_html</code> هاست اکستراکت (Extract) کنید.</p>
          <p>۲. فایل <code className="text-white font-mono bg-blue-900/60 px-1 py-0.5 rounded">.htaccess</code> درون پوشه قرار دارد و تنظیمات SPA و SEO را به صورت خودکار اعمال می‌کند.</p>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
        <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
          <Settings className="w-5 h-5 text-red-500" />
          <span>تنظیمات عمومی و مدیریت بنرهای اسلایدر اصلی</span>
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          افزودن و تغییر اسلایدهای اصلی صفحه نخست و تنظیمات پویا.
        </p>
      </div>

      {/* Banner Add Form */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
        <h3 className="font-black text-sm text-gray-900 flex items-center gap-2">
          <Plus className="w-4 h-4 text-red-500" />
          <span>افزودن بنر جدید به اسلایدر صفحه اصلی</span>
        </h3>

        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block font-bold text-gray-700 mb-1">عنوان بنر</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثلا: جشنواره تابستانی تکنولوژی با تخفیف ۵۰٪"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-bold"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">لینک تصویر بنر</label>
            <input
              type="text"
              required
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-mono"
            />
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">تگ بالایی بنر</label>
            <input
              type="text"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-bold"
            />
          </div>

          <div className="md:col-span-3">
            <button
              type="submit"
              className="bg-red-500 hover:bg-red-600 text-white font-black px-6 py-2.5 rounded-2xl transition-all shadow-sm cursor-pointer"
            >
              افزودن بنر به اسلایدر
            </button>
          </div>
        </form>
      </div>

      {/* Existing Banners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {banners.map(b => (
          <div key={b.id} className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm flex gap-4 relative group">
            <img src={b.image} alt={b.title} className="w-32 h-24 object-cover rounded-2xl border border-gray-100" />
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-md font-bold">
                  {b.tag}
                </span>
                <h4 className="font-bold text-xs text-gray-800 mt-2 line-clamp-2">{b.title}</h4>
              </div>

              <button
                onClick={() => onDeleteBanner(b.id)}
                className="self-end p-2 bg-red-50 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-colors cursor-pointer text-xs flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>حذف بنر</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Social Media & Contact Info Settings Card */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-emerald-600" />
              <span>تنظیمات اطلاعات تماس و شبکه‌های اجتماعی (پشتیبانی و تماس سریع)</span>
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              تنظیم شماره تلفن‌ها، آیدی ایتا، روبیکا، تلگرام، واتساپ، بله، اینستاگرام، آدرس و ساعت کاری
            </p>
          </div>
          {contactSuccessMsg && (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center gap-1.5 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4" />
              {contactSuccessMsg}
            </span>
          )}
        </div>

        <form onSubmit={handleSaveContact} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-bold">
          <div>
            <label className="block text-gray-700 mb-1">شماره تلفن ثابت پشتیبانی</label>
            <input
              type="text"
              value={localContact.phone}
              onChange={(e) => setLocalContact(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="۰۲۱-۶۶۱۲۳۴۵۶"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-mono focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">شماره همراه پشتیبانی / واتساپ</label>
            <input
              type="text"
              value={localContact.mobile}
              onChange={(e) => setLocalContact(prev => ({ ...prev, mobile: e.target.value, whatsapp: prev.whatsapp || e.target.value }))}
              placeholder="۰۹۱۲۳۴۵۶۷۸۹"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-mono focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">شماره یا آیدی واتساپ (WhatsApp)</label>
            <input
              type="text"
              value={localContact.whatsapp}
              onChange={(e) => setLocalContact(prev => ({ ...prev, whatsapp: e.target.value }))}
              placeholder="989123456789"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-mono focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">آیدی / کانال تلگرام (Telegram)</label>
            <input
              type="text"
              value={localContact.telegram}
              onChange={(e) => setLocalContact(prev => ({ ...prev, telegram: e.target.value }))}
              placeholder="pashashop_support"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-mono focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">آیدی / کانال ایتا (Eitaa)</label>
            <input
              type="text"
              value={localContact.eitaa}
              onChange={(e) => setLocalContact(prev => ({ ...prev, eitaa: e.target.value }))}
              placeholder="pashashop"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-mono focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">آیدی / کانال روبیکا (Rubika)</label>
            <input
              type="text"
              value={localContact.rubika}
              onChange={(e) => setLocalContact(prev => ({ ...prev, rubika: e.target.value }))}
              placeholder="pashashop"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-mono focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">آیدی / کانال بله (Bale)</label>
            <input
              type="text"
              value={localContact.bale}
              onChange={(e) => setLocalContact(prev => ({ ...prev, bale: e.target.value }))}
              placeholder="pashashop"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-mono focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">پیج اینستاگرام (Instagram)</label>
            <input
              type="text"
              value={localContact.instagram}
              onChange={(e) => setLocalContact(prev => ({ ...prev, instagram: e.target.value }))}
              placeholder="pashashop_official"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-mono focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">ایمیل پشتیبانی</label>
            <input
              type="email"
              value={localContact.email}
              onChange={(e) => setLocalContact(prev => ({ ...prev, email: e.target.value }))}
              placeholder="support@pashashop.ir"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-mono focus:border-emerald-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-700 mb-1">آدرس دقیق دفتر مرکزی / فروشگاه</label>
            <input
              type="text"
              value={localContact.address}
              onChange={(e) => setLocalContact(prev => ({ ...prev, address: e.target.value }))}
              placeholder="تهران، خیابان ولیعصر..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">ساعات کاری و پاسخگویی</label>
            <input
              type="text"
              value={localContact.workingHours}
              onChange={(e) => setLocalContact(prev => ({ ...prev, workingHours: e.target.value }))}
              placeholder="شنبه تا چهارشنبه ۹ تا ۱۸"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none focus:border-emerald-500"
            />
          </div>

          <div className="md:col-span-3 pt-2">
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3 rounded-2xl transition-all shadow-md cursor-pointer flex items-center gap-2 text-xs"
            >
              <Save className="w-4 h-4" />
              <span>ذخیره تنظیمات اطلاعات تماس و شبکه‌های اجتماعی</span>
            </button>
          </div>
        </form>
      </div>

      {/* Admin Password & Security Settings Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-md border border-slate-800 space-y-4">
        <h3 className="font-extrabold text-sm text-amber-400 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-amber-400" />
          <span>امنیت پنل مدیریت و آدرس اختصاصی (/admin یا #admin)</span>
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          ورود به پنل مدیریت با وارد کردن عبارات <code className="text-amber-300 font-mono">/admin</code> یا <code className="text-amber-300 font-mono">#admin</code> در انتهای آدرس دامنه در دسترس است و با رمز عبور حفاظت می‌شود.
        </p>

        <form onSubmit={handlePasswordSave} className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700 space-y-3 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700/60 pb-3">
            <div>
              <span className="text-slate-400 block font-bold">آدرس مستقیم ورود مدیریت:</span>
              <code className="text-emerald-400 font-mono font-bold text-xs">https://pasha-shop.ir/#admin</code>
            </div>
            <span className="text-[11px] text-amber-300 font-bold bg-amber-950/60 border border-amber-800/50 px-2.5 py-1 rounded-lg">
              🔑 تغییر مستقیم رمز عبور ادمین
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={newAdminPass}
              onChange={(e) => setNewAdminPass(e.target.value)}
              placeholder="رمز عبور جدید را وارد کنید..."
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              disabled={isSavingPass}
              className="bg-amber-500 hover:bg-amber-600 disabled:bg-slate-700 text-slate-900 font-extrabold px-5 py-2 rounded-xl transition-all cursor-pointer shadow-xs whitespace-nowrap flex items-center justify-center gap-2"
            >
              {isSavingPass ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-slate-900" />
                  <span>در حال رمزنگاری و ثبت در Cloud DB...</span>
                </>
              ) : (
                <span>ذخیره رمز جدید در Cloud DB</span>
              )}
            </button>
          </div>

          {passSuccessMsg && (
            <div className="bg-emerald-950/80 text-emerald-300 border border-emerald-800 p-2.5 rounded-xl font-bold text-xs">
              ✅ {passSuccessMsg}
            </div>
          )}

          {passErrorMsg && (
            <div className="bg-red-950/80 text-red-300 border border-red-800 p-2.5 rounded-xl font-bold text-xs">
              ⚠️ {passErrorMsg}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
