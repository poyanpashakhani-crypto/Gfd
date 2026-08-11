import React, { useState } from 'react';
import { AdminSidebar, AdminTab } from './AdminSidebar';
import { AdminDashboardTab } from './AdminDashboardTab';
import { AdminProductsTab } from './AdminProductsTab';
import { AdminOrdersTab } from './AdminOrdersTab';
import { AdminUsersTab } from './AdminUsersTab';
import { AdminSettingsTab } from './AdminSettingsTab';
import { AdminAITab } from './AdminAITab';
import { AdminSEOTab } from './AdminSEOTab';
import { AdminFinanceTab } from './AdminFinanceTab';
import { AdminSocialAITab } from './AdminSocialAITab';
import { AdminGatewaysTab } from './AdminGatewaysTab';
import { Product, Order, UserProfile, Banner, CompetitorData, AILearningMemory, OrderStatus, ContactSettings } from '../../types';
import { Bell, Search, ShieldCheck, Sparkles, Store, User, Menu, CreditCard } from 'lucide-react';

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  user: UserProfile;
  banners: Banner[];
  competitors: CompetitorData[];
  memories: AILearningMemory[];
  contactSettings?: ContactSettings;
  onUpdateContactSettings?: (settings: ContactSettings) => void;
  onUpdateProductsBatch: (updater: (prev: Product[]) => Product[]) => void;
  onUpdateOrdersBatch: (updater: (prev: Order[]) => Order[]) => void;
  onUpdateProduct: (product: Product) => void;
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onUpdateUserWallet: (newBalance: number) => void;
  onAddBanner: (banner: Banner) => void;
  onDeleteBanner: (bannerId: string) => void;
  onAddMemory: (memory: AILearningMemory) => void;
  onExitAdmin: () => void;
  onUpdateAdminPassword?: (newPass: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  products,
  orders,
  user,
  banners,
  competitors,
  memories,
  contactSettings,
  onUpdateContactSettings,
  onUpdateProductsBatch,
  onUpdateOrdersBatch,
  onUpdateProduct,
  onAddProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onUpdateUserWallet,
  onAddBanner,
  onDeleteBanner,
  onAddMemory,
  onExitAdmin,
  onUpdateAdminPassword
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  const [apiKey, setApiKey] = useState<string>(() => {
    return localStorage.getItem('PASHA_GEMINI_API_KEY') || '';
  });

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('PASHA_GEMINI_API_KEY', key);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-vazir flex dir-rtl text-slate-800">
      {/* WordPress Admin Inspired Collapsible & Sliding Sidebar */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onExitAdmin={onExitAdmin}
        hasApiKey={Boolean(apiKey)}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Container */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen transition-all duration-300">
        {/* Admin Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
          <div className="flex items-center gap-3">
            {/* Hamburger button for mobile menu toggle */}
            <button
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              title="باز کردن منوی مدیریت"
            >
              <Menu className="w-5 h-5 text-slate-900" />
            </button>

            <span className="text-xs font-black text-slate-900 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 truncate">
              {activeTab === 'dashboard' ? 'داشبورد عمومی' :
               activeTab === 'products' ? 'مدیریت کاتالوگ محصولات' :
               activeTab === 'orders' ? 'مدیریت سفارش‌ها' :
               activeTab === 'users' ? 'کاربران و مشتریان' :
               activeTab === 'gateways' ? 'تنظیمات درگاه‌های پرداخت' :
               activeTab === 'finance' ? 'مالی و گزارش درآمد' :
               activeTab === 'ai_center' ? 'مرکز هوش مصنوعی' : 'تنظیمات سایت'}
            </span>
            <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-400 font-bold">
              <span>سیستم مدیریت محتوا و فروش پاشا</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Quick Gateways Settings */}
            <button
              onClick={() => setActiveTab('gateways')}
              className="hidden sm:flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-xl text-xs font-extrabold border border-emerald-200 transition-all cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
              <span>درگاه‌های پرداخت</span>
            </button>

            {/* Quick Go to AI Center */}
            <button
              onClick={() => setActiveTab('ai_center')}
              className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-xl text-xs font-extrabold border border-indigo-200 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
              <span className="hidden xs:inline">هوش مصنوعی</span>
            </button>

            {/* Back to Store Button */}
            <button
              onClick={onExitAdmin}
              className="flex items-center gap-1.5 bg-red-50 hover:bg-red-500 text-red-600 hover:text-white px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer border border-red-200"
            >
              <Store className="w-4 h-4" />
              <span className="hidden sm:inline">فروشگاه</span>
            </button>

            <div className="h-6 w-px bg-slate-200 hidden sm:block" />

            {/* User Avatar */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold text-xs">
                مدیر
              </div>
              <div className="hidden md:flex flex-col text-right">
                <span className="text-xs font-extrabold text-slate-900">{user.name}</span>
                <span className="text-[10px] text-emerald-600 font-bold">مدیر ارشد پاشا</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto max-w-7xl w-full mx-auto space-y-6">
          {activeTab === 'dashboard' && (
            <AdminDashboardTab
              products={products}
              orders={orders}
              memories={memories}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onOpenAddProduct={() => {
                setActiveTab('products');
                setIsAddProductModalOpen(true);
              }}
            />
          )}

          {activeTab === 'products' && (
            <AdminProductsTab
              products={products}
              onUpdateProduct={onUpdateProduct}
              onAddProduct={onAddProduct}
              onDeleteProduct={onDeleteProduct}
              isAddModalOpen={isAddProductModalOpen}
              setIsAddModalOpen={setIsAddProductModalOpen}
            />
          )}

          {activeTab === 'orders' && (
            <AdminOrdersTab
              orders={orders}
              onUpdateOrderStatus={onUpdateOrderStatus}
            />
          )}

          {activeTab === 'users' && (
            <AdminUsersTab
              user={user}
              onUpdateUserWallet={onUpdateUserWallet}
            />
          )}

          {activeTab === 'gateways' && (
            <AdminGatewaysTab />
          )}

          {activeTab === 'finance' && (
            <AdminFinanceTab
              orders={orders}
              products={products}
            />
          )}

          {activeTab === 'social_ai' && (
            <AdminSocialAITab
              products={products}
            />
          )}

          {activeTab === 'settings' && (
            <AdminSettingsTab
              banners={banners}
              onAddBanner={onAddBanner}
              onDeleteBanner={onDeleteBanner}
              onUpdateAdminPassword={onUpdateAdminPassword}
              contactSettings={contactSettings}
              onUpdateContactSettings={onUpdateContactSettings}
            />
          )}

          {activeTab === 'seo' && (
            <AdminSEOTab products={products} />
          )}

          {activeTab === 'ai_center' && (
            <AdminAITab
              products={products}
              orders={orders}
              competitors={competitors}
              memories={memories}
              onUpdateProductsBatch={onUpdateProductsBatch}
              onUpdateOrdersBatch={onUpdateOrdersBatch}
              onAddMemory={onAddMemory}
              onAddProduct={onAddProduct}
              hasApiKey={Boolean(apiKey)}
              apiKey={apiKey}
              onSaveApiKey={handleSaveApiKey}
            />
          )}
        </main>
      </div>
    </div>
  );
};

