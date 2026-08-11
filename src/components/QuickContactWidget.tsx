import React, { useState } from 'react';
import { 
  PhoneCall, 
  MessageCircle, 
  Send, 
  Instagram, 
  X, 
  Headphones, 
  MapPin, 
  Mail, 
  Clock, 
  ChevronUp, 
  CheckCircle2,
  ExternalLink,
  MessageSquareText
} from 'lucide-react';
import { ContactSettings } from '../types';
import { toPersianDigits } from '../utils/persian';

interface QuickContactWidgetProps {
  contactSettings: ContactSettings;
  onOpenContactModal: () => void;
}

export const QuickContactWidget: React.FC<QuickContactWidgetProps> = ({
  contactSettings,
  onOpenContactModal
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const getCleanNumber = (val: string) => val.replace(/[^0-9+]/g, '');

  const whatsappUrl = contactSettings.whatsapp.startsWith('http') 
    ? contactSettings.whatsapp 
    : `https://wa.me/${getCleanNumber(contactSettings.whatsapp || contactSettings.mobile)}`;

  const telegramUrl = contactSettings.telegram.startsWith('http')
    ? contactSettings.telegram
    : `https://t.me/${contactSettings.telegram.replace('@', '')}`;

  const instagramUrl = contactSettings.instagram.startsWith('http')
    ? contactSettings.instagram
    : `https://instagram.com/${contactSettings.instagram.replace('@', '')}`;

  const eitaaUrl = contactSettings.eitaa.startsWith('http')
    ? contactSettings.eitaa
    : `https://eitaa.com/${contactSettings.eitaa.replace('@', '')}`;

  const rubikaUrl = contactSettings.rubika.startsWith('http')
    ? contactSettings.rubika
    : `https://rubika.ir/${contactSettings.rubika.replace('@', '')}`;

  const baleUrl = contactSettings.bale.startsWith('http')
    ? contactSettings.bale
    : `https://ble.ir/${contactSettings.bale.replace('@', '')}`;

  return (
    <div className="fixed bottom-6 left-6 z-40 dir-rtl">
      {/* Expanded Quick Contact Menu */}
      {isOpen && (
        <div className="mb-4 bg-white/95 backdrop-blur-md rounded-3xl p-4 shadow-2xl border border-gray-100 max-w-xs w-72 animate-in slide-in-from-bottom-5 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                <Headphones className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-extrabold text-xs text-gray-900">پشتیبانی و تماس سریع</h4>
                <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  پاسخگویی آنلاین پاشا
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2 text-xs font-bold">
            {/* Direct Call */}
            {contactSettings.phone && (
              <a
                href={`tel:${getCleanNumber(contactSettings.phone)}`}
                className="flex items-center justify-between p-2.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
                    <PhoneCall className="w-3.5 h-3.5" />
                  </div>
                  <span>تماس تلفنی مستقیم</span>
                </div>
                <span className="text-[11px] font-mono dir-ltr">{toPersianDigits(contactSettings.phone)}</span>
              </a>
            )}

            {/* WhatsApp */}
            {contactSettings.whatsapp && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-2xl bg-green-50 hover:bg-green-100 text-green-800 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-green-500 text-white flex items-center justify-center font-black">
                    💬
                  </div>
                  <span>پشتیبانی واتساپ</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-green-600" />
              </a>
            )}

            {/* Telegram */}
            {contactSettings.telegram && (
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-800 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-sky-500 text-white flex items-center justify-center">
                    <Send className="w-3.5 h-3.5" />
                  </div>
                  <span>کانال / تلگرام پاشا</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-sky-600" />
              </a>
            )}

            {/* Eitaa */}
            {contactSettings.eitaa && (
              <a
                href={eitaaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-800 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold">
                    ایتا
                  </div>
                  <span>کانال ایتا پاشا</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-amber-600" />
              </a>
            )}

            {/* Rubika */}
            {contactSettings.rubika && (
              <a
                href={rubikaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-2xl bg-purple-50 hover:bg-purple-100 text-purple-800 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold">
                    روبیکا
                  </div>
                  <span>صفحه روبیکا</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-purple-600" />
              </a>
            )}

            {/* Instagram */}
            {contactSettings.instagram && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-2xl bg-pink-50 hover:bg-pink-100 text-pink-800 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center">
                    <Instagram className="w-3.5 h-3.5" />
                  </div>
                  <span>اینستاگرام</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-pink-600" />
              </a>
            )}

            {/* Complete Contact Modal button */}
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenContactModal();
              }}
              className="w-full mt-2 p-2.5 bg-gray-900 hover:bg-black text-white rounded-2xl text-center text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <MessageSquareText className="w-4 h-4 text-emerald-400" />
              <span>مشاهده کامل اطلاعات تماس و آدرس</span>
            </button>
          </div>
        </div>
      )}

      {/* Trigger Floating Action Button */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className={`flex items-center gap-2.5 px-4 py-3 rounded-full text-white font-black text-xs shadow-2xl transition-all duration-300 transform active:scale-95 cursor-pointer ${
          isOpen ? 'bg-gray-900 hover:bg-black ring-4 ring-gray-200' : 'bg-emerald-600 hover:bg-emerald-700 ring-4 ring-emerald-100'
        }`}
      >
        <div className="relative">
          <Headphones className="w-5 h-5 animate-bounce" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-emerald-600"></span>
        </div>
        <span className="hidden sm:inline">تماس سریع و پشتیبانی</span>
        {isOpen ? <X className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
      </button>
    </div>
  );
};
