import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Bot, 
  Settings, 
  LogOut, 
  Sparkles,
  Store,
  ShieldCheck,
  DollarSign,
  Share2,
  CreditCard,
  ChevronRight,
  ChevronLeft,
  X,
  Menu
} from 'lucide-react';

export type AdminTab = 'dashboard' | 'products' | 'orders' | 'users' | 'finance' | 'gateways' | 'social_ai' | 'seo' | 'ai_center' | 'settings';

interface AdminSidebarProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  onExitAdmin: () => void;
  hasApiKey: boolean;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean | ((prev: boolean) => boolean)) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeTab,
  setActiveTab,
  onExitAdmin,
  hasApiKey,
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'داشبورد مدیریتی', icon: LayoutDashboard, badge: null },
    { id: 'products', label: 'مدیریت محصولات', icon: Package, badge: null },
    { id: 'orders', label: 'مدیریت سفارش‌ها', icon: ShoppingBag, badge: '۴ جدید' },
    { id: 'users', label: 'مشتریان و کاربران', icon: Users, badge: null },
    { id: 'gateways', label: 'درگاه‌های پرداخت (زرین‌پال...)', icon: CreditCard, badge: 'شتاب' },
    { id: 'finance', label: 'مالی و گزارش درآمد', icon: DollarSign, badge: 'جدید' },
    { id: 'social_ai', label: 'تولید محتوای شبکه اجتماعی (AI)', icon: Share2, badge: 'هوشمند' },
    { 
      id: 'ai_center', 
      label: 'مرکز هوش مصنوعی', 
      icon: Bot, 
      badge: hasApiKey ? 'فعال' : 'نیاز به کلید',
      highlight: true 
    },
    { id: 'seo', label: 'سئو و اسکیمای گوگل', icon: Sparkles, badge: 'Rich Results' },
    { id: 'settings', label: 'تنظیمات و بنرها', icon: Settings, badge: null },
  ];

  const handleSelectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {isMobileOpen && (
        <div 
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Main Sidebar Aside */}
      <aside className={`
        fixed lg:static top-0 right-0 bottom-0 z-50
        bg-slate-900 text-slate-100 flex flex-col shrink-0 border-l border-slate-800 min-h-screen
        transition-all duration-300 ease-in-out shadow-2xl lg:shadow-none
        ${isMobileOpen ? 'translate-x-0 w-72' : 'translate-x-full lg:translate-x-0'}
        ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}
      `}>
        {/* Brand & Title Bar */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center font-black text-white text-lg shadow-md shrink-0">
              پاشا
            </div>
            {(!isCollapsed || isMobileOpen) && (
              <div className="truncate animate-in fade-in">
                <h1 className="font-extrabold text-sm text-white flex items-center gap-1.5 truncate">
                  <span>پنل مدیریت</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                </h1>
                <span className="text-[10px] text-slate-400 block truncate">نسخه v6.5-PashaCMS</span>
              </div>
            )}
          </div>

          {/* Desktop Collapse Toggle Button */}
          <button
            onClick={() => setIsCollapsed(prev => !prev)}
            className="hidden lg:flex items-center justify-center w-7 h-7 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors cursor-pointer shrink-0"
            title={isCollapsed ? "باز کردن منوی کشویی" : "جمع کردن منو"}
          >
            {isCollapsed ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>

          {/* Mobile Close Button */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu Items Nav */}
        <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto">
          {(!isCollapsed || isMobileOpen) && (
            <div className="text-[10px] font-extrabold text-slate-400 px-3 py-1 uppercase tracking-wider">
              منوی اصلی سیستم
            </div>
          )}

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id as AdminTab)}
                title={isCollapsed && !isMobileOpen ? item.label : undefined}
                className={`w-full flex items-center ${isCollapsed && !isMobileOpen ? 'justify-center p-3' : 'justify-between px-3.5 py-3'} rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? item.highlight
                      ? 'bg-gradient-to-r from-red-600 to-indigo-600 text-white shadow-lg'
                      : 'bg-red-500 text-white shadow-md'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : item.highlight ? 'text-yellow-400 animate-pulse' : 'text-slate-400'}`} />
                  {(!isCollapsed || isMobileOpen) && (
                    <span className="truncate">{item.label}</span>
                  )}
                </div>

                {(!isCollapsed || isMobileOpen) && item.badge && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-black shrink-0 ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : item.highlight
                      ? hasApiKey ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-slate-800 text-slate-300'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick AI status banner in sidebar */}
        {(!isCollapsed || isMobileOpen) && (
          <div className="p-3.5 m-3 bg-slate-800/60 rounded-2xl border border-slate-700/60 space-y-2 animate-in fade-in">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                مغز هوشمند
              </span>
              <span className={`w-2 h-2 rounded-full ${hasApiKey ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`} />
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {hasApiKey
                ? 'هوش مصنوعی به دیتابیس و تنظیمات درگاه‌های پرداخت دسترسی دارد.'
                : 'برای فعال‌سازی کامل هوش مصنوعی کلید API را وارد کنید.'}
            </p>
            <button
              onClick={() => handleSelectTab('ai_center')}
              className="w-full bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-bold py-1.5 rounded-xl transition-all cursor-pointer"
            >
              تنظیم هوش مصنوعی
            </button>
          </div>
        )}

        {/* Exit Button */}
        <div className="p-3 border-t border-slate-800">
          <button
            onClick={onExitAdmin}
            title={isCollapsed && !isMobileOpen ? "بازگشت به فروشگاه" : undefined}
            className={`w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-red-500/20 text-slate-300 hover:text-red-400 border border-slate-700 hover:border-red-500/40 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer`}
          >
            <Store className="w-4 h-4 shrink-0" />
            {(!isCollapsed || isMobileOpen) && <span>بازگشت به فروشگاه</span>}
          </button>
        </div>
      </aside>
    </>
  );
};
