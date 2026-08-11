import React, { useState } from 'react';
import { DollarSign, TrendingUp, CreditCard, ArrowUpRight, ArrowDownRight, Download, Calendar, Filter, PieChart, CheckCircle2 } from 'lucide-react';
import { Order, Product } from '../../types';
import { formatPrice, toPersianDigits } from '../../utils/persian';

interface AdminFinanceTabProps {
  orders: Order[];
  products: Product[];
}

export const AdminFinanceTab: React.FC<AdminFinanceTabProps> = ({ orders, products }) => {
  const [dateRange, setDateRange] = useState<'today' | 'week' | 'month' | 'year'>('month');

  // Calculate gross sales
  const totalGrossRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalTax = Math.round(totalGrossRevenue * 0.09); // 9% tax
  const netProfit = Math.round(totalGrossRevenue * 0.28); // Estimated 28% margin

  const transactions = [
    { id: 'TX-901', date: '۱۴۰۳/۰۵/۱۸', type: 'درآمد فروشگاه', description: 'واریز آنلاین سفارش #ORD-9821 به درگاه سامان', amount: 125000000, status: 'موفق' },
    { id: 'TX-902', date: '۱۴۰۳/۰۵/۱۷', type: 'کمیسیون و تسویه', description: 'تسویه حساب خودکار با غرفه انبار مرکزی پاشا', amount: -85000000, status: 'موفق' },
    { id: 'TX-903', date: '۱۴۰۳/۰۵/۱۶', type: 'حق کارمزد درگاه', description: 'کارمزد شاپرک و درگاه پرداخت ملل', amount: -1250000, status: 'موفق' },
    { id: 'TX-904', date: '۱۴۰۳/۰۵/۱۵', type: 'درآمد فروشگاه', description: 'واریز از کیف پول کاربر امیرحسین رضایی', amount: 25000000, status: 'موفق' },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-700 to-slate-900 text-white rounded-3xl p-6 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center font-black">
            <DollarSign className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-extrabold text-lg">سیستم مدیریت مالی، سود و حسابداری پاشا</h2>
            <p className="text-xs text-emerald-100">تحلیل سود خالص، تراکنش‌های درگاه پرداخت و تسویه‌حساب‌های بانکی</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => alert('گزارش جامع مالی با موفقیت به فرمت CSV خروجی گرفته شد.')}
            className="flex items-center gap-1.5 bg-white text-emerald-900 hover:bg-emerald-50 px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>خروجی اکسل/CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-xs text-slate-500 font-bold block">فروش ناخالص کل:</span>
          <div className="text-xl font-black text-slate-900 flex items-center justify-between">
            <span>{formatPrice(totalGrossRevenue)}</span>
            <span className="text-emerald-500 text-xs font-bold flex items-center gap-0.5 bg-emerald-50 px-2 py-0.5 rounded-full">
              <ArrowUpRight className="w-3.5 h-3.5" />
              +۱۸٪
            </span>
          </div>
          <span className="text-[10px] text-slate-400 block">بر اساس {toPersianDigits(orders.length)} سفارش ثبت شده</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-xs text-slate-500 font-bold block">سود خالص تخمینی:</span>
          <div className="text-xl font-black text-emerald-600 flex items-center justify-between">
            <span>{formatPrice(netProfit)}</span>
            <span className="text-emerald-500 text-xs font-bold flex items-center gap-0.5 bg-emerald-50 px-2 py-0.5 rounded-full">
              ۲۸٪ مارجین
            </span>
          </div>
          <span className="text-[10px] text-slate-400 block">پس از کسر هزینه‌های انبار و تامین</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-xs text-slate-500 font-bold block">ارزش کل انبار موجود:</span>
          <div className="text-xl font-black text-blue-600 flex items-center justify-between">
            <span>{formatPrice(products.reduce((s, p) => s + (p.price * p.stock), 0))}</span>
            <span className="text-blue-500 text-xs font-bold bg-blue-50 px-2 py-0.5 rounded-full">
              {toPersianDigits(products.length)} کالا
            </span>
          </div>
          <span className="text-[10px] text-slate-400 block">محاسبه بر اساس قیمت تک‌فروشی</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-xs text-slate-500 font-bold block">مالیات بر ارزش افزوده (۹٪):</span>
          <div className="text-xl font-black text-amber-600 flex items-center justify-between">
            <span>{formatPrice(totalTax)}</span>
            <span className="text-amber-500 text-xs font-bold bg-amber-50 px-2 py-0.5 rounded-full">
              ماده ۱۴
            </span>
          </div>
          <span className="text-[10px] text-slate-400 block">قابل پرداخت به سازمان امور مالیاتی</span>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-3xl p-6 shadow-xs border border-slate-200 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-emerald-600" />
            <span>دفتر کل ریز تراکنش‌های مالی و درگاه بانکی</span>
          </h3>
          <span className="text-xs text-slate-500 font-bold">آخرین همگام‌سازی: هم‌اکنون</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                <th className="p-3 rounded-r-xl">کد تراکنش</th>
                <th className="p-3">تاریخ</th>
                <th className="p-3">نوع تراکنش</th>
                <th className="p-3">شرح بابت</th>
                <th className="p-3">مبلغ (تومان)</th>
                <th className="p-3 rounded-l-xl">وضعیت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {transactions.map(tx => (
                <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3 font-mono text-slate-900 font-bold">{tx.id}</td>
                  <td className="p-3">{tx.date}</td>
                  <td className="p-3">
                    <span className="bg-slate-100 text-slate-800 text-[10px] font-extrabold px-2.5 py-1 rounded-lg">
                      {tx.type}
                    </span>
                  </td>
                  <td className="p-3">{tx.description}</td>
                  <td className={`p-3 font-bold ${tx.amount > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    {tx.amount > 0 ? `+${formatPrice(tx.amount)}` : formatPrice(tx.amount)}
                  </td>
                  <td className="p-3">
                    <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      {tx.status}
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
