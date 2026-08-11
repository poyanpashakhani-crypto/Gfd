import React, { useState } from 'react';
import { 
  X, 
  Phone, 
  PhoneCall, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  Instagram, 
  CheckCircle2, 
  Headphones, 
  ExternalLink,
  MessageSquare,
  Building2,
  Sparkles
} from 'lucide-react';
import { ContactSettings } from '../types';
import { toPersianDigits } from '../utils/persian';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  contactSettings: ContactSettings;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  contactSettings
}) => {
  if (!isOpen) return null;

  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone || !formMessage) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setFormName('');
      setFormPhone('');
      setFormSubject('');
      setFormMessage('');
      setIsSubmitted(false);
      onClose();
    }, 2500);
  };

  const getCleanNumber = (val: string) => val.replace(/[^0-9+]/g, '');

  const socialLinks = [
    {
      name: 'پشتیبانی تلفنی',
      value: contactSettings.phone,
      icon: PhoneCall,
      color: 'bg-emerald-500 text-white',
      hoverColor: 'hover:bg-emerald-600',
      href: `tel:${getCleanNumber(contactSettings.phone)}`,
      actionText: 'تماس مستقیم'
    },
    {
      name: 'موبایل / پشتیبانی',
      value: contactSettings.mobile,
      icon: Phone,
      color: 'bg-teal-600 text-white',
      hoverColor: 'hover:bg-teal-700',
      href: `tel:${getCleanNumber(contactSettings.mobile)}`,
      actionText: 'شماره همراه'
    },
    {
      name: 'واتساپ (WhatsApp)',
      value: contactSettings.whatsapp,
      icon: MessageSquare,
      color: 'bg-green-500 text-white',
      hoverColor: 'hover:bg-green-600',
      href: contactSettings.whatsapp.startsWith('http') ? contactSettings.whatsapp : `https://wa.me/${getCleanNumber(contactSettings.whatsapp)}`,
      actionText: 'چت در واتساپ'
    },
    {
      name: 'تلگرام (Telegram)',
      value: `@${contactSettings.telegram.replace('@', '')}`,
      icon: Send,
      color: 'bg-sky-500 text-white',
      hoverColor: 'hover:bg-sky-600',
      href: contactSettings.telegram.startsWith('http') ? contactSettings.telegram : `https://t.me/${contactSettings.telegram.replace('@', '')}`,
      actionText: 'عضویت و چت'
    },
    {
      name: 'اینستاگرام (Instagram)',
      value: `@${contactSettings.instagram.replace('@', '')}`,
      icon: Instagram,
      color: 'bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white',
      hoverColor: 'opacity-90',
      href: contactSettings.instagram.startsWith('http') ? contactSettings.instagram : `https://instagram.com/${contactSettings.instagram.replace('@', '')}`,
      actionText: 'مشاهده پیج'
    },
    {
      name: 'کانال ایتا (Eitaa)',
      value: `@${contactSettings.eitaa.replace('@', '')}`,
      icon: ExternalLink,
      color: 'bg-amber-500 text-white',
      hoverColor: 'hover:bg-amber-600',
      href: contactSettings.eitaa.startsWith('http') ? contactSettings.eitaa : `https://eitaa.com/${contactSettings.eitaa.replace('@', '')}`,
      actionText: 'کانال ایتا'
    },
    {
      name: 'کانال روبیکا (Rubika)',
      value: `@${contactSettings.rubika.replace('@', '')}`,
      icon: ExternalLink,
      color: 'bg-purple-600 text-white',
      hoverColor: 'hover:bg-purple-700',
      href: contactSettings.rubika.startsWith('http') ? contactSettings.rubika : `https://rubika.ir/${contactSettings.rubika.replace('@', '')}`,
      actionText: 'کانال روبیکا'
    },
    {
      name: 'پشتیبانی بله (Bale)',
      value: `@${contactSettings.bale.replace('@', '')}`,
      icon: ExternalLink,
      color: 'bg-emerald-600 text-white',
      hoverColor: 'hover:bg-emerald-700',
      href: contactSettings.bale.startsWith('http') ? contactSettings.bale : `https://ble.ir/${contactSettings.bale.replace('@', '')}`,
      actionText: 'کانال بله'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 shadow-2xl border border-gray-100 relative my-auto animate-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 left-5 text-gray-400 hover:text-gray-700 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors z-10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
          <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200 shrink-0">
            <Headphones className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
              <span>تماس با ما و مرکز راهنمایی پاشا</span>
              <Sparkles className="w-4 h-4 text-emerald-500" />
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              پاسخگویی سریع، کانال‌های رسمی در شبکه‌های اجتماعی و آدرس دفتر مرکزی
            </p>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column: Social Links & Contact Details */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-sm text-gray-900 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-600" />
              <span>پل‌های ارتباطی و شبکه‌های اجتماعی</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {socialLinks.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <a
                    key={idx}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-50 hover:bg-gray-100 rounded-2xl border border-gray-100 flex items-center justify-between group transition-all"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`w-8 h-8 rounded-xl ${item.color} flex items-center justify-center font-bold text-xs shrink-0 shadow-xs`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-bold text-[11px] text-gray-900 truncate">{item.name}</span>
                        <span className="block text-[10px] text-gray-500 font-mono truncate dir-ltr text-right">{toPersianDigits(item.value)}</span>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-emerald-600 shrink-0" />
                  </a>
                );
              })}
            </div>

            {/* Address & Hours Info Card */}
            <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-emerald-400 block mb-0.5">آدرس دفتر مرکزی:</span>
                  <p className="text-slate-300 leading-relaxed text-[11px]">{contactSettings.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 border-t border-slate-800 pt-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-amber-400 block mb-0.5">ساعات کاری و پاسخگویی:</span>
                  <p className="text-slate-300 text-[11px]">{contactSettings.workingHours}</p>
                </div>
              </div>

              {contactSettings.email && (
                <div className="flex items-center gap-2.5 border-t border-slate-800 pt-2.5 text-[11px]">
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="text-slate-400">ایمیل پشتیبانی:</span>
                  <span className="font-mono text-sky-300">{contactSettings.email}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Send Direct Message Form */}
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200/80 flex flex-col justify-between">
            <div>
              <h3 className="font-extrabold text-sm text-gray-900 mb-1 flex items-center gap-2">
                <Send className="w-4 h-4 text-emerald-600" />
                <span>ارسال پیام مستقیم به مدیران</span>
              </h3>
              <p className="text-[11px] text-gray-500 mb-4">
                فرم زیر را تکمیل کنید تا کارشناسان ما در سریع‌ترین زمان با شما تماس بگیرند.
              </p>

              {isSubmitted ? (
                <div className="bg-emerald-100 text-emerald-800 p-6 rounded-2xl text-center space-y-2 animate-in fade-in">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-extrabold text-sm">پیام شما با موفقیت دریافت شد!</h4>
                  <p className="text-xs text-emerald-700">کارشناسان پشتیبانی پاشا به‌زودی با شما تماس خواهند گرفت.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">نام و نام خانوادگی *</label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="علی محمدی"
                      className="w-full bg-white border border-gray-200 rounded-xl p-2.5 font-bold outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">شماره تماس (موبایل) *</label>
                    <input
                      type="tel"
                      required
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                      className="w-full bg-white border border-gray-200 rounded-xl p-2.5 font-bold text-left dir-ltr outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">موضوع پیام</label>
                    <input
                      type="text"
                      value={formSubject}
                      onChange={(e) => setFormSubject(e.target.value)}
                      placeholder="پیگیری سفارش، مشاوره خرید..."
                      className="w-full bg-white border border-gray-200 rounded-xl p-2.5 font-bold outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">متن پیام یا پرسش *</label>
                    <textarea
                      required
                      rows={3}
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="پیام خود را بنویسید..."
                      className="w-full bg-white border border-gray-200 rounded-xl p-2.5 font-bold outline-none focus:border-emerald-500 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 text-xs"
                  >
                    <Send className="w-4 h-4" />
                    <span>ارسال پیام پشتیبانی</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
