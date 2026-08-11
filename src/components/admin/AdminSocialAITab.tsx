import React, { useState } from 'react';
import { Share2, Sparkles, Copy, Check, Instagram, Send, MessageSquare, RefreshCw, Zap, Image, Smartphone } from 'lucide-react';
import { Product } from '../../types';
import { formatPrice, toPersianDigits } from '../../utils/persian';

interface AdminSocialAITabProps {
  products: Product[];
}

export const AdminSocialAITab: React.FC<AdminSocialAITabProps> = ({ products }) => {
  const [selectedProductId, setSelectedProductId] = useState<string>(products[0]?.id || '');
  const [platform, setPlatform] = useState<'instagram' | 'telegram' | 'story' | 'sms'>('instagram');
  const [tone, setTone] = useState<'exciting' | 'professional' | 'discount'>('exciting');
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const selectedProduct = products.find(p => p.id === selectedProductId) || products[0];

  const handleGenerateContent = () => {
    if (!selectedProduct) return;
    setIsGenerating(true);

    setTimeout(() => {
      let result = '';
      const priceStr = formatPrice(selectedProduct.price);
      const discountStr = selectedProduct.discountPercent > 0 ? `🔥 تخفیف ویژه ${toPersianDigits(selectedProduct.discountPercent)}٪` : '';

      if (platform === 'instagram') {
        result = `📌 ${selectedProduct.title}\n\n` +
          `✨ مشخصات برجسته:\n` +
          `• برند اصیل: ${selectedProduct.brand}\n` +
          `• گارانتی معتبر ۱۸ ماهه شرکتی پاشا\n` +
          `• ارسال اکسپرس کمتر از ۳ ساعت در تهران ⚡\n\n` +
          `${discountStr ? `${discountStr}\n` : ''}` +
          `💰 قیمت فوق‌العاده: ${priceStr}\n\n` +
          `🛒 جهت سفارش فوری و مشاوره به دایرکت پیام دهید یا از لینک بیو وارد سایت پاشا شوید:\n` +
          `🌐 pasha-shop.ir/product/${selectedProduct.id}\n\n` +
          `#${selectedProduct.brand.replace(/\s+/g, '_')} #فروشگاه_پاشا #خرید_آنلاین #${selectedProduct.category.replace(/\s+/g, '_')} #تخفیف_ویژه #کالای_دیجیتال`;
      } else if (platform === 'telegram') {
        result = `🚀 **پیشنهاد ویژه کانال پاشا شاپ**\n\n` +
          `📦 **${selectedProduct.title}**\n\n` +
          `💡 ${selectedProduct.description}\n\n` +
          `💵 **قیمت با تخفیف:** ${priceStr}\n` +
          `🚚 **ارسال فوری به سراسر کشور**\n\n` +
          `🔗 **لینک ثبت سفارش مستقیم:**\n` +
          `https://pasha-shop.ir/product/${selectedProduct.id}\n\n` +
          `📞 **پشتیبانی ۲۴ ساعته تلگرام:** @PashaShopSupport`;
      } else if (platform === 'story') {
        result = `🔥 **تخفیف داغ امروز استوری!** 🔥\n\n` +
          `کالای خیره‌کننده: **${selectedProduct.title}**\n\n` +
          `⚡ فقط تا پایان امشب با قیمت **${priceStr}**\n` +
          `برای خرید فوری، لینک زیر رو بکشید بالا یا روی استیکر لینک کلیک کنید! 🎯`;
      } else if (platform === 'sms') {
        result = `فروشگاه پاشا: پیشنهاد محدود! ${selectedProduct.title} با قیمت ویژه ${priceStr} و ارسال رایگان. خرید از لینک: pasha-shop.ir/p/${selectedProduct.id} لغو11`;
      }

      setGeneratedContent(result);
      setIsGenerating(false);
    }, 800);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-800 to-slate-900 text-white rounded-3xl p-6 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center font-black">
            <Share2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg">هوش مصنوعی تولید محتوای شبکه‌های اجتماعی پاشا</h2>
            <p className="text-xs text-purple-200">تولید هوشمند پست اینستاگرام، تلگرام، استوری و پیامک تبلیغاتی محصولات</p>
          </div>
        </div>
        <div className="bg-amber-400 text-slate-900 font-extrabold text-xs px-3 py-1.5 rounded-xl shadow-sm flex items-center gap-1">
          <Sparkles className="w-4 h-4 fill-slate-900" />
          <span>AI Social Marketer</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form Settings */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-3">
            ۱. انتخاب محصول و پلتفرم هدف
          </h3>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">انتخاب محصول کاتالوگ:</label>
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 font-bold focus:outline-none focus:border-purple-600"
            >
              {products.map(p => (
                <option key={p.id} value={p.id}>
                  {p.title} - ({formatPrice(p.price)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">پلتفرم شبکه اجتماعی:</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPlatform('instagram')}
                className={`p-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  platform === 'instagram' ? 'bg-pink-600 text-white border-pink-600 shadow-xs' : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <Instagram className="w-4 h-4" />
                <span>پست اینستاگرام</span>
              </button>

              <button
                type="button"
                onClick={() => setPlatform('telegram')}
                className={`p-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  platform === 'telegram' ? 'bg-sky-500 text-white border-sky-500 shadow-xs' : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <Send className="w-4 h-4" />
                <span>کانال تلگرام</span>
              </button>

              <button
                type="button"
                onClick={() => setPlatform('story')}
                className={`p-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  platform === 'story' ? 'bg-amber-500 text-white border-amber-500 shadow-xs' : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <Image className="w-4 h-4" />
                <span>متن استوری</span>
              </button>

              <button
                type="button"
                onClick={() => setPlatform('sms')}
                className={`p-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  platform === 'sms' ? 'bg-slate-900 text-white border-slate-900 shadow-xs' : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>پیامک تبلیغاتی</span>
              </button>
            </div>
          </div>

          <button
            onClick={handleGenerateContent}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-extrabold text-xs py-3 rounded-2xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-4"
          >
            {isGenerating ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
            )}
            <span>{isGenerating ? 'در حال نگارش هوشمند...' : 'تولید کاپشن و متن محتوا با AI'}</span>
          </button>
        </div>

        {/* Right Output View */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>نتیجه تولید شده توسط هوش بازاریابی پاشا</span>
              </h3>

              {generatedContent && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer border border-purple-200"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'کپی شد!' : 'کپی کپشن'}</span>
                </button>
              )}
            </div>

            {selectedProduct && (
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 flex items-center gap-3">
                <img src={selectedProduct.image} alt="" className="w-12 h-12 object-contain bg-white rounded-xl p-1 border border-slate-200" />
                <div>
                  <h4 className="font-bold text-xs text-slate-900">{selectedProduct.title}</h4>
                  <span className="text-xs font-black text-purple-700">{formatPrice(selectedProduct.price)}</span>
                </div>
              </div>
            )}

            <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl font-mono text-xs leading-relaxed whitespace-pre-wrap min-h-[180px] border border-slate-800">
              {generatedContent || 'روی دکمه «تولید کاپشن و متن محتوا با AI» کلیک کنید تا متون متناسب با پلتفرم ساخته شوند...'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
