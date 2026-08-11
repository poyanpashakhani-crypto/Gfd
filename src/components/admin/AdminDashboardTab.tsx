import React from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Package, 
  Users, 
  ArrowUpRight, 
  AlertTriangle, 
  Bot, 
  Plus, 
  Sparkles,
  BarChart3,
  CheckCircle2,
  Clock,
  Layers
} from 'lucide-react';
import { Product, Order, AILearningMemory } from '../../types';
import { formatPrice, toPersianDigits } from '../../utils/persian';

interface AdminDashboardTabProps {
  products: Product[];
  orders: Order[];
  memories: AILearningMemory[];
  onNavigateTab: (tab: 'products' | 'orders' | 'ai_center') => void;
  onOpenAddProduct: () => void;
}

export const AdminDashboardTab: React.FC<AdminDashboardTabProps> = ({
  products,
  orders,
  memories,
  onNavigateTab,
  onOpenAddProduct
}) => {
  const totalSales = orders.reduce((acc, o) => acc + (o.status !== 'canceled' ? o.totalPrice : 0), 0);
  const totalOrders = orders.length;
  const lowStockProducts = products.filter(p => p.stock <= 5);
  const incredibleOffersCount = products.filter(p => p.isIncredibleOffer).length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-right">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>مدیریت هوشمند فروشگاه پاشا</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black">خوش آمدید، مدیر سیستم!</h2>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
            سیستم در وضعیت پایدار است. دستیار هوش مصنوعی آماده دریافت دستورات متنی و صوتی برای تغییر قیمت‌ها، مدیریت انبار و تحلیل بازار است.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            onClick={onOpenAddProduct}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-2xl font-bold text-xs transition-all shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>افزودن محصول جدید</span>
          </button>
          <button
            onClick={() => onNavigateTab('ai_center')}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-3 rounded-2xl font-bold text-xs transition-all backdrop-blur-xs cursor-pointer"
          >
            <Bot className="w-4 h-4 text-yellow-300" />
            <span>دستور هوش مصنوعی</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Sales */}
        <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-extrabold text-gray-500">فروش کل فروشگاه</span>
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-gray-900 tracking-tight">
                {formatPrice(totalSales, false)}
              </span>
              <span className="text-xs text-gray-500 font-bold">تومان</span>
            </div>
            <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>۱۲٪ افزایش نسبت به ماه قبل</span>
            </span>
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-extrabold text-gray-500">تعداد سفارش‌ها</span>
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-2xl font-black text-gray-900 tracking-tight">
              {toPersianDigits(totalOrders)}
            </span>
            <span className="text-xs text-gray-500 block font-medium">سفارش ثبت شده</span>
          </div>
        </div>

        {/* Products Count */}
        <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-extrabold text-gray-500">تنوع محصولات</span>
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-2xl font-black text-gray-900 tracking-tight">
              {toPersianDigits(products.length)}
            </span>
            <span className="text-xs text-gray-500 block font-medium">
              {toPersianDigits(incredibleOffersCount)} کالا در شگفت‌انگیز
            </span>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-extrabold text-gray-500">هشدار انبار (موجودی کم)</span>
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-2xl font-black text-amber-600 tracking-tight">
              {toPersianDigits(lowStockProducts.length)}
            </span>
            <span className="text-xs text-gray-500 block font-medium">کالا نیازمند شارژ موجودی</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Orders & AI Memory */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders Table (2 Cols) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-red-500" />
              <h3 className="font-extrabold text-sm text-gray-900">آخرین سفارش‌های خریداران</h3>
            </div>
            <button
              onClick={() => onNavigateTab('orders')}
              className="text-xs font-bold text-red-500 hover:text-red-600"
            >
              مشاهده همه سفارش‌ها
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="text-gray-400 border-b border-gray-100">
                  <th className="pb-3 font-bold">کد پیگیری</th>
                  <th className="pb-3 font-bold">مشتری</th>
                  <th className="pb-3 font-bold">مبلغ</th>
                  <th className="pb-3 font-bold">وضعیت</th>
                  <th className="pb-3 font-bold">زمان</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.slice(0, 5).map(ord => (
                  <tr key={ord.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3 font-mono font-bold text-gray-800">{ord.trackingCode}</td>
                    <td className="py-3 font-bold text-gray-800">{ord.customerName}</td>
                    <td className="py-3 font-black text-gray-900">{formatPrice(ord.totalPrice)}</td>
                    <td className="py-3">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black ${
                        ord.status === 'delivered' ? 'bg-emerald-100 text-emerald-700' :
                        ord.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                        ord.status === 'processing' ? 'bg-amber-100 text-amber-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {ord.status === 'delivered' ? 'تحویل شده' :
                         ord.status === 'shipped' ? 'ارسال شده' :
                         ord.status === 'processing' ? 'درحال پردازش' : 'معوقه'}
                      </span>
                    </td>
                    <td className="py-3 text-gray-400 text-[11px]">{ord.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Memory & Insights (1 Col) */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-6 shadow-md space-y-4 border border-slate-800">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-yellow-400" />
              <h3 className="font-extrabold text-sm">حافظه هوشمند سیستم</h3>
            </div>
            <span className="text-[10px] bg-yellow-400/20 text-yellow-300 border border-yellow-400/30 px-2 py-0.5 rounded-md font-bold">
              یادگیری فعال
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            قوانین و الگوهای کلیدی استخراج شده توسط هوش مصنوعی برای بهینه‌سازی فروش:
          </p>

          <div className="space-y-3">
            {memories.map(mem => (
              <div key={mem.id} className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700/80 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-yellow-300">{mem.key}</span>
                  <span className="text-[10px] text-slate-400">{mem.createdAt}</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{mem.value}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigateTab('ai_center')}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-2xl text-xs transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span>ورود به اتاق فرمان هوش مصنوعی</span>
          </button>
        </div>
      </div>
    </div>
  );
};
