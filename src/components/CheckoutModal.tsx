import React, { useState, useEffect } from 'react';
import { 
  X, 
  MapPin, 
  CreditCard, 
  Wallet, 
  Truck, 
  CheckCircle2, 
  Building, 
  ShieldCheck,
  Copy,
  Receipt,
  ExternalLink,
  Lock,
  RefreshCw,
  Zap,
  ArrowRight
} from 'lucide-react';
import { CartItem, UserProfile, GatewayConfig } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';
import { DEFAULT_GATEWAYS } from './admin/AdminGatewaysTab';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  user: UserProfile;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  user,
  onOrderComplete
}) => {
  if (!isOpen) return null;

  // Load configured gateways from localStorage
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

  const activeGateways = gateways.filter(g => g.isEnabled);

  const [selectedGatewayId, setSelectedGatewayId] = useState<string>(() => {
    return activeGateways[0]?.id || 'zarinpal';
  });

  const [selectedAddress, setSelectedAddress] = useState('تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۱۲۴');
  const [isSuccess, setIsSuccess] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');
  const [refId, setRefId] = useState('');

  // IPG Simulation Modal
  const [isIPGOpen, setIsIPGOpen] = useState(false);
  const [ipgLoading, setIpgLoading] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cvv2, setCvv2] = useState('');
  const [expMonth, setExpMonth] = useState('12');
  const [expYear, setExpYear] = useState('05');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  // Direct Card Receipt
  const [cardReceiptRef, setCardReceiptRef] = useState('');

  // Coupons
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const rawTotalPrice = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalPrice = Math.max(0, rawTotalPrice - appliedDiscount);

  const selectedGateway = gateways.find(g => g.id === selectedGatewayId) || activeGateways[0] || DEFAULT_GATEWAYS[0];

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (!code) return;
    if (code === 'PASHA100' || code === 'PASHA' || code === 'WELCOME') {
      const discount = 100000;
      setAppliedDiscount(discount);
      setCouponMessage({ type: 'success', text: 'کد تخفیف ۱۰۰,۰۰۰ تومانی با موفقیت اعمال شد!' });
    } else if (code === 'OFF20' || code === 'PASHA20') {
      const discount = Math.round(rawTotalPrice * 0.2);
      setAppliedDiscount(discount);
      setCouponMessage({ type: 'success', text: 'تخفیف ۲۰٪ ویژه پاشاپلاس اعمال شد!' });
    } else {
      setCouponMessage({ type: 'error', text: 'کد تخفیف وارد شده معتبر نیست یا منقضی شده است.' });
    }
  };

  const handleInitiatePayment = () => {
    if (selectedGateway.provider === 'card') {
      if (!cardReceiptRef.trim()) {
        alert('لطفا شماره پیگیری فیش کارت به کارت را وارد کنید.');
        return;
      }
      const orderCode = 'PASHA-' + Math.floor(10000000 + Math.random() * 90000000);
      setTrackingCode(orderCode);
      setRefId(cardReceiptRef.trim());
      setIsSuccess(true);
    } else if (selectedGateway.provider === 'wallet') {
      if (user.walletBalance < totalPrice) {
        alert('موجودی کیف پول شما کافی نیست. لطفا از درگاه بانکی استفاده کنید.');
        return;
      }
      const orderCode = 'PASHA-' + Math.floor(10000000 + Math.random() * 90000000);
      setTrackingCode(orderCode);
      setRefId('WALLET-' + Math.floor(100000 + Math.random() * 900000));
      setIsSuccess(true);
    } else if (selectedGateway.provider === 'cod') {
      const orderCode = 'PASHA-' + Math.floor(10000000 + Math.random() * 90000000);
      setTrackingCode(orderCode);
      setRefId('COD-' + Math.floor(100000 + Math.random() * 900000));
      setIsSuccess(true);
    } else {
      // Online IPG (ZarinPal, IDPay, NextPay, Mellat, etc.)
      setIsIPGOpen(true);
    }
  };

  const handleSendOTP = () => {
    setOtpSent(true);
    setOtpCode('782910');
  };

  const handleCompleteIPGPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIpgLoading(true);

    setTimeout(() => {
      setIpgLoading(false);
      setIsIPGOpen(false);
      const orderCode = 'PASHA-' + Math.floor(10000000 + Math.random() * 90000000);
      const bankRef = 'SHAPARAK-' + Math.floor(1000000000 + Math.random() * 9000000000);
      setTrackingCode(orderCode);
      setRefId(bankRef);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto font-vazir dir-rtl">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-gray-100 relative animate-in zoom-in-95 duration-200 my-8">
        {!isSuccess ? (
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
              <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
                <Receipt className="w-5 h-5 text-digi-red" />
                تکمیل فرآیند خرید و پرداخت
              </h3>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Address Selection */}
            <div className="mb-5 space-y-2">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-digi-red" />
                آدرس تحویل سفارش:
              </label>
              <div className="bg-gray-50 p-3 rounded-2xl border border-gray-200 text-xs text-gray-800 flex items-center justify-between">
                <span className="truncate">{selectedAddress}</span>
                <span className="text-[11px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md shrink-0">تایید شده</span>
              </div>
            </div>

            {/* Coupon Code Input */}
            <div className="mb-5 bg-gray-50 p-3.5 rounded-2xl border border-gray-200">
              <label className="text-xs font-bold text-gray-700 block mb-2">کد تخفیف / کوپن هدیه:</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="مثلاً PASHA100 یا PASHA20"
                  className="flex-1 bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-digi-red font-mono uppercase"
                />
                <button
                  onClick={handleApplyCoupon}
                  type="button"
                  className="bg-slate-900 hover:bg-black text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
                >
                  اعمال کد
                </button>
              </div>
              {couponMessage && (
                <p className={`text-[11px] font-bold mt-2 ${couponMessage.type === 'success' ? 'text-emerald-600' : 'text-red-500'}`}>
                  {couponMessage.text}
                </p>
              )}
            </div>

            {/* Payment Gateway Selector List */}
            <div className="mb-6 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-extrabold text-gray-800 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-indigo-600" />
                  <span>انتخاب درگاه پرداخت الکترونیک:</span>
                </label>
                <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  شبکه شتاب متصل
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 max-h-60 overflow-y-auto p-1">
                {activeGateways.map(gateway => {
                  const isSelected = gateway.id === selectedGatewayId;
                  return (
                    <button
                      key={gateway.id}
                      type="button"
                      onClick={() => setSelectedGatewayId(gateway.id)}
                      className={`w-full p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-between transition-all cursor-pointer text-right ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 shadow-sm ring-1 ring-indigo-500'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
                        }`}>
                          <CreditCard className="w-4 h-4" />
                        </div>

                        <div className="truncate">
                          <span className="font-extrabold block text-xs">{gateway.name}</span>
                          <span className="text-[10px] text-gray-500 font-normal truncate block">
                            {gateway.description}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {gateway.isSandbox && (
                          <span className="text-[9px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-black">
                            تستی
                          </span>
                        )}
                        {isSelected && <CheckCircle2 className="w-5 h-5 text-indigo-600" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Direct Card Extra Input Form */}
              {selectedGateway.provider === 'card' && (
                <div className="mt-3 bg-amber-50/80 p-4 rounded-2xl border border-amber-200 space-y-3 text-xs animate-in fade-in">
                  <div className="font-bold text-amber-950 flex items-center justify-between border-b border-amber-200 pb-2">
                    <span>اطلاعات واریز کارت به کارت:</span>
                    <span className="text-[10px] text-amber-800 font-black">{selectedGateway.bankName || 'بانک ملی'}</span>
                  </div>

                  <div className="space-y-1 text-slate-800 font-mono text-left dir-ltr bg-white p-2.5 rounded-xl border border-amber-200/80">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold">{selectedGateway.cardNumber || '۶۰۳۷-۹۹۱۸-۴۵۶۷-۱۲۳۴'}</span>
                      <span className="text-[10px] font-vazir text-slate-500">شماره کارت</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] text-slate-600 pt-1 border-t border-slate-100">
                      <span>{selectedGateway.accountHolder || 'فروشگاه پاشا'}</span>
                      <span className="font-vazir">صاحب حساب</span>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-amber-950 mb-1">شماره پیگیری / ارجاع فیش واریزی:</label>
                    <input
                      type="text"
                      value={cardReceiptRef}
                      onChange={(e) => setCardReceiptRef(e.target.value)}
                      placeholder="مثلا: 890123"
                      className="w-full bg-white border border-amber-300 rounded-xl p-2.5 text-xs font-mono font-bold outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Total Pay Bar */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <div>
                {appliedDiscount > 0 && (
                  <div className="text-[11px] text-emerald-600 font-bold mb-0.5">
                    تخفیف کوپن: {formatPrice(appliedDiscount)}
                  </div>
                )}
                <span className="text-xs text-gray-500 block">مبلغ قابل پرداخت</span>
                <span className="text-base font-black text-gray-900">{formatPrice(totalPrice)}</span>
              </div>

              <button
                type="button"
                onClick={handleInitiatePayment}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold py-3 px-6 rounded-2xl transition-all shadow-lg cursor-pointer flex items-center gap-2 hover:scale-102 active:scale-98"
              >
                <span>پرداخت و اتصال به درگاه</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
            </div>
          </div>
        ) : (
          /* Order Success State */
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-lg font-black text-gray-900">سفارش شما با موفقیت ثبت و پرداخت شد!</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">
              تراکنش شما توسط درگاه پرداخت شاپرک تایید شد. کالا پس از پردازش توسط سیستم انبار پاشا ارسال می‌گردد.
            </p>

            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 max-w-xs mx-auto text-xs space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>کد پیگیری سفارش:</span>
                <span className="font-extrabold text-gray-900 font-mono">{trackingCode}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>شناسه ارجاع درگاه:</span>
                <span className="font-extrabold text-emerald-700 font-mono">{refId}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>درگاه پردازش‌کننده:</span>
                <span className="font-bold text-gray-900">{selectedGateway.name}</span>
              </div>
              <div className="flex justify-between text-gray-600 pt-1 border-t border-gray-200">
                <span>مبلغ پرداخت شده:</span>
                <span className="font-black text-gray-900">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onOrderComplete();
                onClose();
              }}
              className="bg-gray-900 hover:bg-black text-white text-xs font-bold py-3 px-6 rounded-2xl transition-colors cursor-pointer"
            >
              بازگشت به فروشگاه
            </button>
          </div>
        )}
      </div>

      {/* Simulated IPG Gateway Modal (Shaparak / ZarinPal / Mellat) */}
      {isIPGOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-slate-900 text-slate-100 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-700 animate-in zoom-in-95">
            {/* IPG Header */}
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-amber-500 text-slate-950 rounded-xl flex items-center justify-center font-black text-sm">
                  ش
                </div>
                <div>
                  <h4 className="font-black text-xs text-white">درگاه پرداخت اینترنتی شاپرک ({selectedGateway.name})</h4>
                  <span className="text-[10px] text-slate-400">اتصال امن SSL - Shaparak.ir</span>
                </div>
              </div>

              <button
                onClick={() => setIsIPGOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* IPG Body Form */}
            <form onSubmit={handleCompleteIPGPayment} className="p-6 space-y-4 text-xs">
              <div className="bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block">پذیرنده: فروشگاه آنلاین پاشا</span>
                  <span className="font-extrabold text-amber-400 text-sm">{formatPrice(totalPrice)}</span>
                </div>
                <div className="text-left font-mono text-[10px] text-slate-400 dir-ltr">
                  <span>Terminal: {selectedGateway.terminalId || '891023'}</span>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">شماره کارت ۱۶ رقمی شتاب:</label>
                <input
                  type="text"
                  required
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="6037 - 9918 - 1234 - 5678"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 font-mono font-bold text-white text-center dir-ltr outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">کد CVV2:</label>
                  <input
                    type="password"
                    required
                    maxLength={4}
                    value={cvv2}
                    onChange={(e) => setCvv2(e.target.value)}
                    placeholder="1234"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 font-mono font-bold text-white text-center dir-ltr outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">تاریخ انقضا:</label>
                  <div className="flex gap-1 dir-ltr">
                    <input
                      type="text"
                      maxLength={2}
                      value={expMonth}
                      onChange={(e) => setExpMonth(e.target.value)}
                      placeholder="ماه"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 font-mono font-bold text-white text-center outline-none focus:border-amber-400"
                    />
                    <span className="self-center text-slate-500">/</span>
                    <input
                      type="text"
                      maxLength={2}
                      value={expYear}
                      onChange={(e) => setExpYear(e.target.value)}
                      placeholder="سال"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 font-mono font-bold text-white text-center outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">رمز پویا (SMS / هپ):</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="رمز دریافتی پیامکی"
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl p-3 font-mono font-bold text-white text-center dir-ltr outline-none focus:border-amber-400"
                  />
                  <button
                    type="button"
                    onClick={handleSendOTP}
                    className="bg-slate-800 hover:bg-slate-700 text-amber-400 text-[11px] font-bold px-3 py-2 rounded-xl border border-slate-700 shrink-0 cursor-pointer"
                  >
                    {otpSent ? 'رمز ارسال شد (782910)' : 'دریافت رمز پویا'}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setIsIPGOpen(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-3 px-4 rounded-xl cursor-pointer"
                >
                  انصراف
                </button>

                <button
                  type="submit"
                  disabled={ipgLoading}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-3 px-6 rounded-xl transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2"
                >
                  {ipgLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                      <span>در حال تایید تراکنش...</span>
                    </>
                  ) : (
                    <span>پرداخت نهایی ({formatPrice(totalPrice)})</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
