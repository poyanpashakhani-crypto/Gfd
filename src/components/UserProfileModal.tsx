import React, { useState } from 'react';
import { 
  X, 
  User, 
  Wallet, 
  PackageCheck, 
  Clock, 
  Truck, 
  CheckCircle2, 
  PlusCircle, 
  MapPin, 
  Phone, 
  Mail,
  ShieldCheck,
  CreditCard
} from 'lucide-react';
import { UserProfile, Order, OrderStatus } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  orders: Order[];
  onUpdateWallet: (newBalance: number) => void;
  onLogout?: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  orders,
  onUpdateWallet,
  onLogout
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'orders' | 'wallet' | 'info'>('orders');
  const [topupSuccess, setTopupSuccess] = useState<string | null>(null);

  const handleChargeWallet = (amount: number) => {
    onUpdateWallet(user.walletBalance + amount);
    setTopupSuccess(`مبلغ ${formatPrice(amount)} به کیف پول پاشاپی اضافه شد!`);
    setTimeout(() => setTopupSuccess(null), 3000);
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return <span className="bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1"><Clock className="w-3 h-3" /> در انتظار پرداخت</span>;
      case 'processing':
        return <span className="bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1"><PackageCheck className="w-3 h-3" /> در حال پردازش انبار</span>;
      case 'shipped':
        return <span className="bg-purple-100 text-purple-800 px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1"><Truck className="w-3 h-3" /> تحویل به پیک اکسپرس</span>;
      case 'delivered':
        return <span className="bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> تحویل داده شد</span>;
      default:
        return <span className="bg-gray-100 text-gray-800 px-2.5 py-1 rounded-full text-[11px] font-bold">لغو شده</span>;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 relative animate-in zoom-in-95 duration-200 p-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-lg">
              {user.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
                <span>{user.name}</span>
                <span className="bg-emerald-100 text-emerald-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> کاربر پاشاپلاس
                </span>
              </h3>
              <p className="text-xs text-gray-500 font-mono dir-ltr text-right">{user.phone}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {onLogout && user.isLoggedIn && (
              <button
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="px-3 py-1.5 bg-red-50 hover:bg-red-500 text-red-600 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer border border-red-200"
              >
                خروج از حساب
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex items-center gap-3 border-b border-gray-100 pb-3 mb-6">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'orders' ? 'bg-digi-red text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <PackageCheck className="w-4 h-4" />
            <span>سفارش‌ها و پیگیری ({toPersianDigits(orders.length)})</span>
          </button>

          <button
            onClick={() => setActiveTab('wallet')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'wallet' ? 'bg-digi-red text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Wallet className="w-4 h-4" />
            <span>کیف پول پاشاپی</span>
          </button>

          <button
            onClick={() => setActiveTab('info')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'info' ? 'bg-digi-red text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <User className="w-4 h-4" />
            <span>اطلاعات کاربری</span>
          </button>
        </div>

        {/* Tab 1: Orders History & Live Tracking */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <PackageCheck className="w-12 h-12 mx-auto stroke-1 mb-2" />
                <p className="text-xs font-bold">هیچ سفارشی هنوز ثبت نشده است.</p>
              </div>
            ) : (
              orders.map(order => (
                <div key={order.id} className="bg-gray-50 rounded-2xl p-4 border border-gray-200 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-3">
                    <div>
                      <span className="text-xs font-bold text-gray-800 ml-2">کد پیگیری:</span>
                      <span className="text-xs font-extrabold text-digi-red font-mono">{order.trackingCode}</span>
                    </div>
                    <div>{getStatusBadge(order.status)}</div>
                  </div>

                  {/* Order items gallery */}
                  <div className="flex items-center gap-2 overflow-x-auto py-1">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="bg-white p-1.5 rounded-xl border border-gray-100 shrink-0 flex items-center gap-2">
                        <img src={item.product.image} alt="" className="w-10 h-10 object-contain" />
                        <div className="text-[11px]">
                          <p className="font-bold text-gray-800 max-w-[120px] truncate">{item.product.title}</p>
                          <span className="text-gray-400">{toPersianDigits(item.quantity)} عدد</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Footer */}
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-gray-200 text-gray-600">
                    <span>تاریخ ثبت: {order.createdAt}</span>
                    <div className="font-black text-gray-900">
                      مبلغ کل: <span className="text-digi-red">{formatPrice(order.totalPrice)}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Wallet Top-up */}
        {activeTab === 'wallet' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block mb-1">موجودی کیف پول پاشاپی</span>
                <div className="text-2xl font-black">{formatPrice(user.walletBalance)}</div>
                <span className="text-[11px] text-emerald-400 font-bold block mt-2">
                  قابلیت پرداخت آنلاین سریع با ۱ کلیک بدون رمز دوم
                </span>
              </div>
              <Wallet className="w-16 h-16 text-slate-700 stroke-1" />
            </div>

            {topupSuccess && (
              <div className="bg-emerald-50 text-emerald-700 p-3 rounded-2xl text-xs font-bold border border-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>{topupSuccess}</span>
              </div>
            )}

            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
              <h4 className="text-xs font-extrabold text-gray-900 flex items-center gap-1.5">
                <PlusCircle className="w-4 h-4 text-digi-red" />
                شارژ سریع حساب کاربری:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => handleChargeWallet(200000)}
                  className="bg-white hover:bg-red-50 text-gray-800 hover:text-digi-red p-3 rounded-xl border border-gray-200 font-bold text-xs transition-all cursor-pointer shadow-xs text-center"
                >
                  + ۲۰۰,۰۰۰ تومان
                </button>
                <button
                  onClick={() => handleChargeWallet(500000)}
                  className="bg-white hover:bg-red-50 text-gray-800 hover:text-digi-red p-3 rounded-xl border border-gray-200 font-bold text-xs transition-all cursor-pointer shadow-xs text-center"
                >
                  + ۵۰۰,۰۰۰ تومان
                </button>
                <button
                  onClick={() => handleChargeWallet(1000000)}
                  className="bg-white hover:bg-red-50 text-gray-800 hover:text-digi-red p-3 rounded-xl border border-gray-200 font-bold text-xs transition-all cursor-pointer shadow-xs text-center"
                >
                  + ۱,۰۰۰,۰۰۰ تومان
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: User Info */}
        {activeTab === 'info' && (
          <div className="space-y-4 text-xs">
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <span className="text-gray-500 font-medium">نام و نام خانوادگی:</span>
                <span className="font-bold text-gray-900">{user.name}</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <span className="text-gray-500 font-medium">شماره موبایل:</span>
                <span className="font-bold text-gray-900 dir-ltr">{user.phone}</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                <span className="text-gray-500 font-medium">ایمیل ثبت شده:</span>
                <span className="font-bold text-gray-900 dir-ltr">{user.email}</span>
              </div>
              <div className="flex items-start justify-between">
                <span className="text-gray-500 font-medium">آدرس تحویل:</span>
                <span className="font-bold text-gray-900 text-left max-w-xs">{user.address}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
