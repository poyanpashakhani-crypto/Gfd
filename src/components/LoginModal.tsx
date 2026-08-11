import React, { useState } from 'react';
import { X, Smartphone, User, MapPin, CheckCircle2, UserPlus, LogIn, KeyRound } from 'lucide-react';
import { UserProfile } from '../types';
import { toPersianDigits } from '../utils/persian';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: UserProfile;
  onLoginSuccess: (name: string, phone: string, profile?: Partial<UserProfile>) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  user,
  onLoginSuccess
}) => {
  if (!isOpen) return null;

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [step, setStep] = useState<'input' | 'otp'>('input');
  
  // Login State
  const [phone, setPhone] = useState(user?.phone || '');
  const [otp, setOtp] = useState('');

  // Register State
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regCity, setRegCity] = useState('');
  const [regAddress, setRegAddress] = useState('');

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setStep('otp');
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const existingName = (user?.name && user.name !== 'مهمان' && user.name !== 'کاربر پاشا') ? user.name : 'کاربر پاشا';
    onLoginSuccess(existingName, phone, {
      name: existingName,
      phone: phone,
      isLoggedIn: true
    });
    onClose();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regPhone.trim()) return;

    onLoginSuccess(regName.trim(), regPhone.trim(), {
      name: regName.trim(),
      phone: regPhone.trim(),
      city: regCity.trim() || 'تهران',
      address: regAddress.trim() || 'تهران، خیابان اصلی',
      isLoggedIn: true
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 dir-rtl">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 relative animate-in zoom-in-95 duration-150">
        <button 
          onClick={onClose} 
          className="absolute top-4 left-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="text-center mb-5">
          <div className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-3 font-black text-xl shadow-xs">
            پاشا
          </div>
          <h3 className="font-extrabold text-base text-gray-900">
            {mode === 'login' 
              ? (step === 'input' ? 'ورود سریع با شماره موبایل' : 'تایید کد پیامک شده')
              : 'ثبت‌نام کاربر جدید در پاشا'}
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            {mode === 'login'
              ? (step === 'input' ? 'جهت ورود، شماره موبایل خود را وارد کنید' : `کد ارسال شده به ${toPersianDigits(phone)} را وارد کنید`)
              : 'مشخصات خود را جهت ساخت حساب کاربری تکمیل کنید'}
          </p>
        </div>

        {/* Toggle Mode Tabs */}
        <div className="flex bg-gray-100 p-1 rounded-2xl mb-5 text-xs font-bold">
          <button
            onClick={() => {
              setMode('login');
              setStep('input');
            }}
            className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'login' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <LogIn className="w-4 h-4 text-red-500" />
            <span>ورود مشترکین</span>
          </button>
          <button
            onClick={() => setMode('register')}
            className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'register' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <UserPlus className="w-4 h-4 text-emerald-600" />
            <span>ثبت‌نام کاربر جدید</span>
          </button>
        </div>

        {/* Mode Forms */}
        {mode === 'login' ? (
          step === 'input' ? (
            <form onSubmit={handleSendCode} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">شماره موبایل</label>
                <div className="relative">
                  <Smartphone className="w-5 h-5 text-gray-400 absolute right-3 top-3" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3 pr-10 pl-4 font-bold text-sm outline-none focus:border-red-400 dir-ltr text-right"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-digi-red hover:bg-red-600 text-white font-extrabold text-xs py-3.5 rounded-2xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <span>دریافت کد تایید یکبار مصرف</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">کد تایید ۴ رقمی</label>
                <div className="relative">
                  <KeyRound className="w-5 h-5 text-gray-400 absolute right-3 top-3" />
                  <input
                    type="text"
                    maxLength={4}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="۱۲۳۴"
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3 pr-10 pl-4 font-mono font-bold text-lg tracking-widest outline-none focus:border-red-400 dir-ltr text-center"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-digi-red hover:bg-red-600 text-white font-extrabold text-xs py-3.5 rounded-2xl transition-all shadow-md cursor-pointer"
              >
                تایید و ورود به حساب کاربری
              </button>
              <button
                type="button"
                onClick={() => setStep('input')}
                className="w-full text-center text-xs font-bold text-gray-400 hover:text-gray-600 py-1"
              >
                ویرایش شماره موبایل
              </button>
            </form>
          )
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-gray-700 mb-1">نام و نام خانوادگی *</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute right-3 top-3" />
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="مثلا: رضا احمدی"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pr-9 pl-3 font-bold outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">شماره موبایل *</label>
              <div className="relative">
                <Smartphone className="w-4 h-4 text-gray-400 absolute right-3 top-3" />
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pr-9 pl-3 font-bold outline-none focus:border-emerald-500 dir-ltr text-right"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-gray-700 mb-1">شهر</label>
                <input
                  type="text"
                  value={regCity}
                  onChange={(e) => setRegCity(e.target.value)}
                  placeholder="تهران، شیراز..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 font-bold outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1">کد پستی (اختیاری)</label>
                <input
                  type="text"
                  placeholder="۱۲۳۴۵۶۷۸۹۰"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 font-bold outline-none focus:border-emerald-500 dir-ltr text-right"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">آدرس تحویل سفارشات</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-gray-400 absolute right-3 top-3" />
                <input
                  type="text"
                  value={regAddress}
                  onChange={(e) => setRegAddress(e.target.value)}
                  placeholder="خیابان، پلاک، واحد..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pr-9 pl-3 font-bold outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-2xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 mt-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>تکمیل ثبت‌نام و ساخت حساب</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
