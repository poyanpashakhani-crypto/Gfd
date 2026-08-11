import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  Headphones, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Award, 
  ChevronUp,
  Server,
  X,
  FileText,
  HelpCircle,
  Newspaper,
  Briefcase,
  Lock,
  BookOpen
} from 'lucide-react';

interface FooterProps {
  onOpenCPanelModal?: () => void;
  onOpenAdmin?: () => void;
  onOpenSitemapModal?: () => void;
  onOpenOrderTracker?: () => void;
  onOpenComparison?: () => void;
  onOpenPriceAlert?: () => void;
  onOpenContactModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  onOpenAdmin, 
  onOpenSitemapModal,
  onOpenOrderTracker,
  onOpenComparison,
  onOpenPriceAlert,
  onOpenContactModal
}) => {
  const [modalContent, setModalContent] = useState<{ title: string; body: string } | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInfo = (title: string, body: string, e: React.MouseEvent) => {
    e.preventDefault();
    setModalContent({ title, body });
  };

  return (
    <footer className="bg-white border-t border-gray-200 mt-16 pt-8 pb-12 text-gray-700">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top bar with back to top button */}
        <div className="flex items-center justify-between pb-8 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center text-white font-extrabold text-sm shadow-md">
              پاشا
            </div>
            <span className="text-xl font-black text-red-500">pasha</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-xl transition-colors cursor-pointer"
          >
            <span>بازگشت به بالا</span>
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>

        {/* Contact info row */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-600 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-red-500" />
            <span>تلفن پشتیبانی: ۰۲۱ - ۶۱۹۳۰۰۰۰</span>
          </div>
          <div>۷ روز هفته، ۲۴ ساعته پاسخگوی شما هستیم</div>
        </div>

        {/* Feature Badges */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 py-8 border-b border-gray-100 text-center">
          <div className="flex flex-col items-center gap-2">
            <Truck className="w-8 h-8 text-gray-600" />
            <span className="text-xs font-bold text-gray-800">امکان تحویل اکسپرس</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Headphones className="w-8 h-8 text-gray-600" />
            <span className="text-xs font-bold text-gray-800">۲۴ ساعته، ۷ روز هفته</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-gray-600" />
            <span className="text-xs font-bold text-gray-800">امکان پرداخت در محل</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <RotateCcw className="w-8 h-8 text-gray-600" />
            <span className="text-xs font-bold text-gray-800">۷ روز ضمانت بازگشت</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Award className="w-8 h-8 text-gray-600" />
            <span className="text-xs font-bold text-gray-800">ضمانت اصل بودن کالا</span>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 text-xs">
          <div>
            <h4 className="font-extrabold text-gray-900 mb-4">با پاشا</h4>
            <ul className="space-y-2.5 text-gray-600">
              <li>
                <a 
                  href="#blog"
                  className="hover:text-red-500 font-bold text-gray-800 transition-colors block text-right"
                >
                  اتاق خبر و مجله پاشا
                </a>
              </li>
              <li>
                <button 
                  onClick={(e) => handleOpenInfo('فروش در پاشا', 'اگر تامین‌کننده یا تولیدکننده کالا هستید، می‌توانید با ثبت نام در مرکز فروشندگان پاشا، محصولات خود را به میلیون‌ها خریدار در سراسر کشور عرضه نمایید.', e)}
                  className="hover:text-red-500 cursor-pointer text-right"
                >
                  فروش در پاشا
                </button>
              </li>
              <li>
                <button 
                  onClick={(e) => handleOpenInfo('فرصت‌های شغلی', 'جهت پیوستن به تیم متخصصین پاشا در حوزه‌های برنامه نویسی، مارکتینگ و پشتیبانی می‌توانید رزومه خود را به آدرس hr@pasha.com ارسال کنید.', e)}
                  className="hover:text-red-500 cursor-pointer text-right"
                >
                  فرصت‌های شغلی
                </button>
              </li>
              {onOpenSitemapModal && (
                <li>
                  <button onClick={onOpenSitemapModal} className="text-emerald-700 hover:text-emerald-900 font-extrabold cursor-pointer text-right flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    <span>نقشه کامل راهنما و دسترسی صفحات</span>
                  </button>
                </li>
              )}
              {onOpenAdmin && (
                <li>
                  <button onClick={onOpenAdmin} className="text-red-500 hover:underline font-bold cursor-pointer text-right">
                    ورود به پنل مدیریت سایت
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-gray-900 mb-4">خدمات مشتریان</h4>
            <ul className="space-y-2.5 text-gray-600">
              <li>
                <a 
                  href="#did-you-know"
                  className="hover:text-red-500 font-bold text-gray-800 transition-colors block text-right"
                >
                  آیا می‌دانید؟ (پرسش‌های متداول)
                </a>
              </li>
              {onOpenContactModal && (
                <li>
                  <button onClick={onOpenContactModal} className="hover:text-emerald-600 font-extrabold text-emerald-700 cursor-pointer text-right flex items-center gap-1">
                    <span>ارتباط با پشتیبانی و شبکه‌های اجتماعی</span>
                  </button>
                </li>
              )}
              {onOpenOrderTracker && (
                <li>
                  <button onClick={onOpenOrderTracker} className="hover:text-emerald-600 font-extrabold text-emerald-700 cursor-pointer text-right">
                    سامانه پیگیری زنده سفارشات
                  </button>
                </li>
              )}
              {onOpenComparison && (
                <li>
                  <button onClick={onOpenComparison} className="hover:text-blue-600 font-extrabold text-blue-700 cursor-pointer text-right">
                    جدول مقایسه هوشمند محصولات
                  </button>
                </li>
              )}
              {onOpenPriceAlert && (
                <li>
                  <button onClick={onOpenPriceAlert} className="hover:text-amber-600 font-extrabold text-amber-700 cursor-pointer text-right">
                    ثبت هشدار افت قیمت پیامکی
                  </button>
                </li>
              )}
              <li>
                <button 
                  onClick={(e) => handleOpenInfo('رویه‌های بازگرداندن کالا', 'تمامی کالاهای خریداری شده از پاشا شامل ۷ روز ضمانت تعویض بی‌قید و شرط در صورت وجود هرگونه مغایرت یا آسیب‌دیدگی فیزیکی می‌باشند.', e)}
                  className="hover:text-red-500 cursor-pointer text-right"
                >
                  رویه‌های بازگرداندن کالا
                </button>
              </li>
              <li>
                <button 
                  onClick={(e) => handleOpenInfo('شرایط استفاده و حریم خصوصی', 'اطلاعات کاربران نزد پاشا با پروتکل‌های امنیتی SSL محفوظ است و صرفاً جهت پردازش دقیق سفارشات استفاده می‌گردد.', e)}
                  className="hover:text-red-500 cursor-pointer text-right"
                >
                  شرایط استفاده و حریم خصوصی
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-gray-900 mb-4">راهنمای خرید از پاشا</h4>
            <ul className="space-y-2.5 text-gray-600">
              <li>
                <button 
                  onClick={(e) => handleOpenInfo('نحوه ثبت سفارش', 'کافیست کالای مورد نظر خود را به سبد خرید اضافه کرده، آدرس تحویل را تعیین و از طریق یکی از درگاه‌های پرداخت شتاب، سفارش را نهایی کنید.', e)}
                  className="hover:text-red-500 cursor-pointer text-right"
                >
                  نحوه ثبت سفارش
                </button>
              </li>
              <li>
                <button 
                  onClick={(e) => handleOpenInfo('رویه ارسال سفارش', 'ارسال درون شهری تهران ظرف ۳ ساعت با پاشا اکسپرس و سفارشات سایر استان‌ها ظرف ۲۴ تا ۴۸ ساعت کاری با پست پیشتاز تحویل می‌گردند.', e)}
                  className="hover:text-red-500 cursor-pointer text-right"
                >
                  رویه ارسال سفارش
                </button>
              </li>
              <li>
                <button 
                  onClick={(e) => handleOpenInfo('شیوه‌های پرداخت', 'امکان پرداخت آنلاین با تمام کارت‌های عضو شتاب، کارت به کارت مستقیم، کارتخوان در محل و پرداخت از طریق کیف پول الکترونیکی فراهم است.', e)}
                  className="hover:text-red-500 cursor-pointer text-right"
                >
                  شیوه‌های پرداخت
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-gray-900 mb-4">نمادهای اعتماد الکترونیکی</h4>
            <div className="flex items-center gap-3">
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-3 text-center text-[10px] font-bold text-gray-600 flex-1 shadow-2xs">
                نماد اعتماد الکترونیکی (اینماد)
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-3 text-center text-[10px] font-bold text-gray-600 flex-1 shadow-2xs">
                نشان ملی ثبت (ساماندهی)
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Notice */}
        <div className="pt-8 border-t border-gray-100 text-center text-[11px] text-gray-400 space-y-1">
          <p>برای استفاده از مطالب پاشا، داشتن «هدف غیرتجاری» و ذکر «منبع» کافیست.</p>
          <p>کلیه حقوق این سایت متعلق به فروشگاه اینترنتی پاشا می‌باشد.</p>
        </div>
      </div>

      {/* Info Modal */}
      {modalContent && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 animate-in zoom-in-95 my-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <h3 className="font-extrabold text-sm text-gray-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-red-500" />
                <span>{modalContent.title}</span>
              </h3>
              <button
                onClick={() => setModalContent(null)}
                className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-gray-700 leading-relaxed mb-6">
              {modalContent.body}
            </p>

            <button
              onClick={() => setModalContent(null)}
              className="w-full bg-gray-900 hover:bg-black text-white text-xs font-bold py-2.5 rounded-xl cursor-pointer"
            >
              متوجه شدم
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};

