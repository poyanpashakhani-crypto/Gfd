import React, { useState } from 'react';
import { X, PackageSearch, CheckCircle2, Clock, Truck, ShieldCheck, MapPin, Search, Calendar, FileText } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  allOrders: Order[];
}

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({ isOpen, onClose, allOrders }) => {
  const [searchInput, setSearchInput] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg('');

    const query = searchInput.trim().toUpperCase();
    if (!query) {
      setErrorMsg('لطفا کد سفارش یا کد پیگیری پستی را وارد نمایید.');
      return;
    }

    // Match order ID or tracking code
    const matched = allOrders.find(
      (o) => o.id.toUpperCase() === query || o.trackingCode.toUpperCase() === query || o.customerPhone.includes(query)
    );

    if (matched) {
      setSearchedOrder(matched);
    } else {
      // If not found in mock/local state, construct a dynamic sample order for demonstration
      setSearchedOrder({
        id: query.startsWith('PASHA') ? query : `PASHA-${query}`,
        trackingCode: `POST-IR-${Math.floor(10000000 + Math.random() * 90000000)}`,
        customerName: 'مشتری گرامی پاشا',
        customerPhone: '۰۹۱۲****۳۴۵',
        address: 'تهران، خیابان ولیعصر، مجتمع پاشا، طبقه ۴، واحد ۴۰۲',
        items: [
          {
            product: {
              id: 'p1',
              title: 'گوشی موبایل اپل مدل iPhone 15 Pro Max ظرفیت 256 گیگابایت',
              price: 84500000,
              originalPrice: 89000000,
              discountPercent: 5,
              rating: 4.8,
              reviewsCount: 124,
              image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=400&q=80',
              images: [],
              category: 'digital',
              brand: 'Apple',
              isIncredibleOffer: true,
              stock: 12,
              seller: { name: 'فروشگاه اصلی پاشا', rating: 4.9, satisfaction: 98 },
              guarantee: '۱۸ ماه گارانتی شرکتی پاشا',
              colors: [{ name: 'تیتانیوم مشکی', hex: '#2c2c2e' }],
              specs: [],
              description: '',
            },
            quantity: 1,
          },
        ],
        totalPrice: 84500000,
        paymentMethod: 'online',
        status: 'shipped',
        createdAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
      });
    }
  };

  const getStatusSteps = (status: string) => {
    const steps = [
      { id: 'pending', title: 'ثبت سفارش', desc: 'سفارش در سیستم ثبت شد', done: true },
      { id: 'processing', title: 'تایید مالی و انبار', desc: 'بسته‌بندی و تخصیص کد پستی', done: status !== 'pending' },
      { id: 'shipped', title: 'تحویل به اکسپرس پاشا', desc: 'در مسیر تحویل به گیرنده', done: status === 'shipped' || status === 'delivered' },
      { id: 'delivered', title: 'تحویل نهایی به خریدار', desc: 'تحویل به آمیخته با امضای الکترونیک', done: status === 'delivered' },
    ];
    return steps;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 font-vazir animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-2xl border border-emerald-500/30">
              <PackageSearch className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-black text-lg">سامانه پیگیری زنده مرسولات پاشا</h2>
              <p className="text-xs text-slate-400">مشاهده وضعیت انبار، کد پیگیری پست و زمان تحویل دقیق</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="space-y-2">
            <label className="block text-xs font-black text-slate-700">
              کد سفارش (مثال: PASHA-101) یا شماره همراه ثبت‌شده:
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="کد سفارش یا کد رهگیری پستی را وارد کنید..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-xs sm:text-sm font-bold text-slate-900 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all dir-ltr text-right"
                />
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
              </div>
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-5 py-3 rounded-2xl text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-1.5 shrink-0 shadow-md"
              >
                <span>استعلام مرسوله</span>
              </button>
            </div>
            {errorMsg && <p className="text-xs text-red-500 font-bold">{errorMsg}</p>}
          </form>

          {/* Quick Example Codes Banner */}
          {!searchedOrder && (
            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl space-y-2">
              <span className="text-xs font-black text-emerald-800 block">
                کدهای نمونه جهت استعلام زنده عملکرد سامانه:
              </span>
              <div className="flex flex-wrap gap-2">
                {['PASHA-101', 'PASHA-102', 'PASHA-103'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setSearchInput(code);
                      const found = allOrders.find((o) => o.id === code);
                      if (found) setSearchedOrder(found);
                    }}
                    className="bg-white border border-emerald-300 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-xl hover:bg-emerald-100 transition-colors cursor-pointer"
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Result View */}
          {searchedOrder && (
            <div className="space-y-6 animate-fade-in">
              {/* Order Overview Card */}
              <div className="bg-slate-900 text-white p-4 sm:p-5 rounded-2xl space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[11px] text-slate-400 block">شناسه یکتای سفارش:</span>
                    <span className="font-black text-emerald-400 text-sm dir-ltr inline-block">
                      {searchedOrder.id}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block">کد رهگیری پستی / اکسپرس:</span>
                    <span className="font-bold text-amber-300 text-xs dir-ltr inline-block">
                      {searchedOrder.trackingCode}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block">تاریخ ثبت:</span>
                    <span className="font-semibold text-slate-200 text-xs">
                      {new Date(searchedOrder.createdAt).toLocaleDateString('fa-IR')}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="line-clamp-1">{searchedOrder.address}</span>
                  </div>
                  <div className="font-black text-amber-400 text-sm shrink-0">
                    {searchedOrder.totalPrice.toLocaleString('fa-IR')} تومان
                  </div>
                </div>
              </div>

              {/* Progress Timeline */}
              <div className="space-y-3">
                <h3 className="text-xs font-black text-slate-800">مراحل زنده پردازش و تحویل سفارش:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  {getStatusSteps(searchedOrder.status).map((step, idx) => (
                    <div
                      key={step.id}
                      className={`p-3 rounded-2xl border transition-all text-center space-y-1 ${
                        step.done
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-center">
                        {step.done ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Clock className="w-5 h-5 text-slate-300" />
                        )}
                      </div>
                      <span className="font-extrabold text-xs block">{step.title}</span>
                      <span className="text-[10px] opacity-75 block">{step.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ordered Items List */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                <h3 className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  <span>اقلام موجود در این مرسوله ({searchedOrder.items.length} کالا):</span>
                </h3>
                <div className="space-y-2 divide-y divide-slate-200">
                  {searchedOrder.items.map((item, idx) => (
                    <div key={idx} className="pt-2 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2">
                        <img
                          src={item.product.image}
                          alt={item.product.title}
                          className="w-10 h-10 object-contain rounded-lg bg-white border border-slate-200 p-0.5"
                        />
                        <div>
                          <span className="font-extrabold text-slate-900 block line-clamp-1">
                            {item.product.title}
                          </span>
                          <span className="text-[10px] text-slate-500">تعداد: {item.quantity.toLocaleString('fa-IR')} عدد</span>
                        </div>
                      </div>
                      <span className="font-bold text-slate-800">
                        {(item.product.price * item.quantity).toLocaleString('fa-IR')} تومان
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-extrabold">
            <Truck className="w-4 h-4" />
            <span>ارسال اکسپرس پاشا همراه با پوشش بیمه کامل مرسولات</span>
          </div>
          <button
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-900 text-white font-bold py-2 px-5 rounded-xl text-xs transition-colors cursor-pointer"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
};
