import React, { useState } from 'react';
import { ShieldCheck, Lock, Eye, EyeOff, AlertCircle, X, Loader2 } from 'lucide-react';
import { verifyPassword } from '../utils/crypto';
import { getAdminPasswordHashFromFirestore } from '../lib/firestoreService';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  currentPasswordHash: string;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  currentPasswordHash
}) => {
  if (!isOpen) return null;

  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim()) {
      setErrorMsg('لطفاً رمز عبور را وارد کنید.');
      return;
    }

    setErrorMsg('');
    setIsVerifying(true);

    try {
      // Always pull fresh hash from Firestore for zero-latency multi-device sync
      const latestCloudHash = await getAdminPasswordHashFromFirestore();
      const targetHash = latestCloudHash || currentPasswordHash;

      const isValid = await verifyPassword(passwordInput, targetHash);
      if (isValid) {
        setPasswordInput('');
        onSuccess();
      } else {
        setErrorMsg('رمز عبور وارد شده اشتباه است!');
      }
    } catch (err) {
      console.error('Error during admin authentication:', err);
      setErrorMsg('خطا در بررسی رمز عبور. لطفاً مجدداً تلاش نمایید.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-gray-100 p-6 relative animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-slate-900 text-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md">
            <Lock className="w-7 h-7" />
          </div>
          <h3 className="font-black text-lg text-slate-900">ورود امن به پنل مدیریت پاشا</h3>
          <p className="text-xs text-gray-500 mt-1">
            جهت دسترسی به کاتالوگ، سفارشات و آمار، رمز عبور مدیریت را وارد کنید.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">رمز عبور مدیر کل:</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="رمز عبور مدیریت..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 font-mono focus:outline-none focus:border-slate-900"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="bg-red-50 text-red-700 p-3 rounded-xl text-xs font-bold flex items-center gap-2 border border-red-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isVerifying}
            className="w-full bg-slate-900 hover:bg-black disabled:bg-slate-700 text-white font-extrabold text-xs py-3 rounded-2xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
          >
            {isVerifying ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                <span>در حال بررسی رمز...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>ورود به پنل مدیریت</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
