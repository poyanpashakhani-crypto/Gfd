import React, { useState } from 'react';
import { Users, User, ShieldCheck, Wallet, Phone, Mail, Plus } from 'lucide-react';
import { UserProfile } from '../../types';
import { formatPrice, toPersianDigits } from '../../utils/persian';

interface AdminUsersTabProps {
  user: UserProfile;
  onUpdateUserWallet: (newBalance: number) => void;
}

export const AdminUsersTab: React.FC<AdminUsersTabProps> = ({
  user,
  onUpdateUserWallet
}) => {
  const [chargeAmount, setChargeAmount] = useState<number>(1000000);

  const sampleUsers = [
    {
      id: 'u-1',
      name: user.name,
      phone: user.phone,
      email: user.email,
      role: 'مدیر ارشد سیستم',
      walletBalance: user.walletBalance,
      ordersCount: 4,
      status: 'فعال'
    },
    {
      id: 'u-2',
      name: 'رضا محمدی',
      phone: '09121112233',
      email: 'reza@example.com',
      role: 'مشتری ویژه (پاشاپلاس)',
      walletBalance: 12500000,
      ordersCount: 12,
      status: 'فعال'
    },
    {
      id: 'u-3',
      name: 'سارا احمدی',
      phone: '09358889900',
      email: 'sara@example.com',
      role: 'فروشنده همکار',
      walletBalance: 45000000,
      ordersCount: 8,
      status: 'فعال'
    }
  ];

  const handleChargeWallet = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUserWallet(user.walletBalance + chargeAmount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-red-500" />
            <span>مدیریت کاربران و مشتریان</span>
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            مدیریت حساب‌های کاربری، سطح دسترسی و شارژ کیف پول اعضا.
          </p>
        </div>
      </div>

      {/* Quick Wallet Charge Card */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-3xl p-6 shadow-md border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-yellow-400" />
            <h3 className="font-extrabold text-sm">شارژ فوری کیف پول آنلاین پاشا</h3>
          </div>
          <span className="text-xs font-mono font-bold text-emerald-400">
            موجودی حساب فعلی: {formatPrice(user.walletBalance)}
          </span>
        </div>

        <form onSubmit={handleChargeWallet} className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex-1 w-full">
            <input
              type="number"
              value={chargeAmount}
              onChange={(e) => setChargeAmount(Number(e.target.value))}
              placeholder="مبلغ شارژ (تومان)..."
              className="w-full bg-slate-800 border border-slate-700 text-white text-xs rounded-2xl p-3 outline-none font-bold"
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-2xl text-xs transition-all shadow-md cursor-pointer shrink-0"
          >
            افزایش اعتبار کیف پول
          </button>
        </form>
      </div>

      {/* Users Datatable */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-100">
              <tr>
                <th className="p-4">نام و نام خانوادگی</th>
                <th className="p-4">شماره تماس</th>
                <th className="p-4">نقش کاربری</th>
                <th className="p-4">اعتبار کیف پول</th>
                <th className="p-4">تعداد سفارش</th>
                <th className="p-4">وضعیت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sampleUsers.map(u => (
                <tr key={u.id} className="hover:bg-gray-50/60 transition-colors">
                  <td className="p-4 font-bold text-gray-800 flex items-center gap-2">
                    <div className="w-8 h-8 bg-red-50 text-red-500 rounded-xl flex items-center justify-center font-black">
                      <User className="w-4 h-4" />
                    </div>
                    <span>{u.name}</span>
                  </td>
                  <td className="p-4 font-mono text-gray-600">{toPersianDigits(u.phone)}</td>
                  <td className="p-4">
                    <span className="bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-lg text-[10px] font-bold border border-indigo-100">
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4 font-black text-gray-900">{formatPrice(u.walletBalance)}</td>
                  <td className="p-4 font-bold">{toPersianDigits(u.ordersCount)} خرید</td>
                  <td className="p-4">
                    <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-md text-[10px] font-bold">
                      {u.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
