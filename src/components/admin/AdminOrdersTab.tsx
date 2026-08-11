import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  CheckCircle2, 
  Clock, 
  Truck, 
  XCircle, 
  Eye, 
  User, 
  MapPin, 
  Phone, 
  CreditCard,
  X
} from 'lucide-react';
import { Order, OrderStatus } from '../../types';
import { formatPrice, toPersianDigits } from '../../utils/persian';

interface AdminOrdersTabProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

export const AdminOrdersTab: React.FC<AdminOrdersTabProps> = ({
  orders,
  onUpdateOrderStatus
}) => {
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter(o => {
    if (selectedStatus !== 'all' && o.status !== selectedStatus) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return (
        o.trackingCode.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerPhone.includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-red-500" />
            <span>مدیریت سفارش‌ها و ارسال‌ها</span>
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            مشاهده جزییات خریداران، تغییر وضعیت ارسال و پیگیری کد اختصاصی پاشا.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو بر اساس کد پیگیری، نام مشتری یا شماره تماس..."
            className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-xs rounded-xl py-2.5 pr-10 pl-4 outline-none focus:border-red-500"
          />
          <Search className="w-4 h-4 text-gray-400 absolute right-3.5 top-3" />
        </div>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="bg-gray-50 border border-gray-200 text-gray-800 text-xs rounded-xl py-2.5 px-4 outline-none font-bold"
        >
          <option value="all">همه وضعیت‌ها</option>
          <option value="pending">معوقه / جدید</option>
          <option value="processing">درحال پردازش</option>
          <option value="shipped">ارسال شده</option>
          <option value="delivered">تحویل شده</option>
          <option value="canceled">لغو شده</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-100">
              <tr>
                <th className="p-4">کد پیگیری</th>
                <th className="p-4">نام خریدار</th>
                <th className="p-4">شماره تماس</th>
                <th className="p-4">تعداد اقلام</th>
                <th className="p-4">مبلغ کل (تومان)</th>
                <th className="p-4">روش پرداخت</th>
                <th className="p-4">تغییر وضعیت</th>
                <th className="p-4">جزییات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map(ord => (
                <tr key={ord.id} className="hover:bg-gray-50/60 transition-colors">
                  <td className="p-4 font-mono font-black text-gray-800">{ord.trackingCode}</td>
                  <td className="p-4 font-bold text-gray-800">{ord.customerName}</td>
                  <td className="p-4 font-mono text-gray-600">{toPersianDigits(ord.customerPhone)}</td>
                  <td className="p-4 font-bold">
                    {toPersianDigits(ord.items.reduce((acc, i) => acc + i.quantity, 0))} کالا
                  </td>
                  <td className="p-4 font-black text-gray-900">{formatPrice(ord.totalPrice)}</td>
                  <td className="p-4">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-lg text-[10px] font-bold">
                      {ord.paymentMethod === 'wallet' ? 'کیف پول پاشا' : ord.paymentMethod === 'online' ? 'درگاه آنلاین' : 'پرداخت در محل'}
                    </span>
                  </td>
                  <td className="p-4">
                    <select
                      value={ord.status}
                      onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value as OrderStatus)}
                      className={`text-[11px] font-black p-1.5 rounded-xl border border-transparent outline-none cursor-pointer ${
                        ord.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' :
                        ord.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                        ord.status === 'processing' ? 'bg-amber-100 text-amber-800' :
                        ord.status === 'canceled' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <option value="pending">معوقه</option>
                      <option value="processing">درحال پردازش</option>
                      <option value="shipped">ارسال شده به پیک</option>
                      <option value="delivered">تحویل شده</option>
                      <option value="canceled">لغو شده</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => setSelectedOrder(ord)}
                      className="p-2 bg-gray-100 hover:bg-red-50 hover:text-red-500 rounded-xl transition-colors cursor-pointer"
                      title="مشاهده جزییات"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-black text-base text-gray-900">جزییات کامل سفارش {selectedOrder.trackingCode}</h3>
              <button onClick={() => setSelectedOrder(null)} className="p-2 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-gray-50 p-4 rounded-2xl space-y-2 border border-gray-100">
                <div className="flex items-center gap-2 text-gray-700 font-bold">
                  <User className="w-4 h-4 text-red-500" />
                  <span>خریدار: {selectedOrder.customerName}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>تماس: {toPersianDigits(selectedOrder.customerPhone)}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>آدرس تحویل: {selectedOrder.address}</span>
                </div>
              </div>

              <h4 className="font-extrabold text-gray-800 pt-2">اقلام سفارش:</h4>
              <div className="space-y-2">
                {selectedOrder.items.map((it, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <img src={it.product.image} alt="" className="w-10 h-10 object-contain rounded-lg bg-white p-1" />
                      <div>
                        <p className="font-bold text-gray-800 line-clamp-1">{it.product.title}</p>
                        <span className="text-[10px] text-gray-400">تعداد: {toPersianDigits(it.quantity)} عدد</span>
                      </div>
                    </div>
                    <span className="font-black text-gray-900">{formatPrice(it.product.price * it.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between font-black text-sm text-gray-900">
                <span>مبلغ کل پرداختی:</span>
                <span className="text-red-500">{formatPrice(selectedOrder.totalPrice)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
