import React, { useState } from 'react';
import { Gift, X, Sparkles, Trophy, Wallet, CheckCircle2, RotateCw } from 'lucide-react';
import { SpinReward, UserProfile } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';

interface PashaClubModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onUpdateWallet: (newBalance: number) => void;
}

export const PashaClubModal: React.FC<PashaClubModalProps> = ({
  isOpen,
  onClose,
  user,
  onUpdateWallet
}) => {
  if (!isOpen) return null;

  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [wonReward, setWonReward] = useState<SpinReward | null>(null);
  const [hasSpunToday, setHasSpunToday] = useState(false);

  const rewards: SpinReward[] = [
    { id: '1', title: '۱۰۰ هزار تومان کد تخفیف', type: 'coupon', value: '۱۰۰,۰۰۰ تومان', code: 'PASHA100', color: '#ef4444' },
    { id: '2', title: '۵۰ هزار تومان شارژ هدیه کیف پول', type: 'wallet', value: '۵۰,۰۰۰ تومان', color: '#10b981' },
    { id: '3', title: '۲۰٪ تخفیف خرید پاشاپلاس', type: 'coupon', value: '۲۰٪ تخفیف', code: 'PASHA20', color: '#3b82f6' },
    { id: '4', title: '۵۰۰ امتیاز باشگاه مشتریان', type: 'points', value: '۵۰۰ امتیاز', color: '#8b5cf6' },
    { id: '5', title: 'ارسال رایگان سفارش بعدی', type: 'coupon', value: 'ارسال رایگان', code: 'FREEPOST', color: '#f59e0b' },
    { id: '6', title: 'شانس مجدد فردا', type: 'none', value: 'پوچ', color: '#64748b' }
  ];

  const handleSpin = () => {
    if (isSpinning || hasSpunToday) return;

    setIsSpinning(true);
    setWonReward(null);

    // Randomize winner index
    const randomIndex = Math.floor(Math.random() * rewards.length);
    const selected = rewards[randomIndex];

    // Calculate rotation angle
    const degreesPerSlice = 360 / rewards.length;
    const extraTurns = 5 * 360;
    const targetDegree = extraTurns + (360 - randomIndex * degreesPerSlice - degreesPerSlice / 2);

    setRotation(targetDegree);

    setTimeout(() => {
      setIsSpinning(false);
      setHasSpunToday(true);
      setWonReward(selected);

      // Apply wallet reward if won
      if (selected.type === 'wallet') {
        onUpdateWallet(user.walletBalance + 50000);
      }
    }, 4000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 relative animate-in zoom-in-95 duration-200 p-6 text-center">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="text-right">
              <h3 className="font-extrabold text-base text-gray-900">باشگاه مشتریان و گردونه شانس پاشا</h3>
              <p className="text-xs text-gray-500">هر روز یک چرخش رایگان و جوایز نقدی کیف پول</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Tier Status */}
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-2xl p-4 mb-6 flex items-center justify-between text-right shadow-md">
          <div>
            <span className="text-[11px] text-amber-100 block">سطح فعلی حساب کاربری:</span>
            <h4 className="font-black text-sm">سطح طلایی پاشاپلاس ★★★</h4>
          </div>
          <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-xl font-bold text-xs">
            امتیاز شما: {toPersianDigits(1250)}
          </div>
        </div>

        {/* Wheel Visualization Container */}
        <div className="relative w-64 h-64 mx-auto mb-6 flex items-center justify-center">
          {/* Wheel Top Pointer Indicator */}
          <div className="absolute -top-3 z-20 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-slate-900 drop-shadow-md"></div>

          {/* Rotating Canvas/SVG Disk */}
          <div
            className="w-full h-full rounded-full border-4 border-slate-900 overflow-hidden relative shadow-xl transition-transform duration-[4000ms] cubic-bezier(0.15, 0.9, 0.3, 1)"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            {rewards.map((rew, idx) => {
              const angle = (360 / rewards.length) * idx;
              return (
                <div
                  key={rew.id}
                  className="absolute w-1/2 h-1/2 top-0 right-0 origin-bottom-left flex items-center justify-center text-[10px] font-black text-white p-2 text-center"
                  style={{
                    backgroundColor: rew.color,
                    transform: `rotate(${angle}deg)`
                  }}
                >
                  <span className="transform -rotate-45 leading-tight">{rew.title}</span>
                </div>
              );
            })}
          </div>

          {/* Center Spin Button */}
          <button
            onClick={handleSpin}
            disabled={isSpinning || hasSpunToday}
            className={`absolute z-20 w-16 h-16 rounded-full border-4 border-white shadow-2xl font-black text-xs flex flex-col items-center justify-center transition-all cursor-pointer ${
              hasSpunToday
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-slate-900 hover:bg-black text-amber-400 hover:scale-105 active:scale-95'
            }`}
          >
            {isSpinning ? (
              <RotateCw className="w-5 h-5 animate-spin text-white" />
            ) : hasSpunToday ? (
              <span>انجام شد</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mb-0.5" />
                <span>چرخش</span>
              </>
            )}
          </button>
        </div>

        {/* Won Reward Alert Card */}
        {wonReward && (
          <div className="bg-emerald-50 text-emerald-800 p-4 rounded-2xl border border-emerald-200 mb-4 animate-in zoom-in-90 duration-300">
            <h4 className="font-extrabold text-sm mb-1 flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              تبریک! شما برنده شدید:
            </h4>
            <p className="font-black text-base text-emerald-700">{wonReward.title}</p>
            {wonReward.code && (
              <div className="mt-2 inline-block bg-white px-3 py-1 rounded-xl font-mono text-xs font-bold border border-emerald-300 text-slate-900">
                کد تخفیف: {wonReward.code}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
