import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  Sparkles, 
  Check, 
  X, 
  Percent, 
  DollarSign, 
  Tag,
  ArrowUpDown,
  Image as ImageIcon
} from 'lucide-react';
import { Product } from '../../types';
import { CATEGORIES } from '../../data/categories';
import { formatPrice, toPersianDigits } from '../../utils/persian';

interface AdminProductsTabProps {
  products: Product[];
  onUpdateProduct: (product: Product) => void;
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  isAddModalOpen: boolean;
  setIsAddModalOpen: (open: boolean) => void;
}

export const AdminProductsTab: React.FC<AdminProductsTabProps> = ({
  products,
  onUpdateProduct,
  onAddProduct,
  onDeleteProduct,
  isAddModalOpen,
  setIsAddModalOpen
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // Quick edit temporary form state
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editStock, setEditStock] = useState<number>(0);
  const [editDiscount, setEditDiscount] = useState<number>(0);

  // New product form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('mobile');
  const [newBrand, setNewBrand] = useState('Samsung');
  const [newPrice, setNewPrice] = useState(15000000);
  const [newStock, setNewStock] = useState(10);
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80');
  const [newDesc, setNewDesc] = useState('توضیحات تکمیلی محصول پاشا');

  const filteredProducts = products.filter(p => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return p.title.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
    }
    return true;
  });

  const handleStartEdit = (p: Product) => {
    setEditingProductId(p.id);
    setEditPrice(p.price);
    setEditStock(p.stock);
    setEditDiscount(p.discountPercent);
  };

  const handleSaveEdit = (p: Product) => {
    const originalPrice = editDiscount > 0 ? Math.round(editPrice / (1 - editDiscount / 100)) : editPrice;
    onUpdateProduct({
      ...p,
      price: editPrice,
      originalPrice,
      discountPercent: editDiscount,
      stock: editStock
    });
    setEditingProductId(null);
  };

  const handleToggleIncredible = (p: Product) => {
    onUpdateProduct({
      ...p,
      isIncredibleOffer: !p.isIncredibleOffer
    });
  };

  const handleCreateProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newProd: Product = {
      id: 'p-' + Date.now(),
      title: newTitle,
      price: newPrice,
      originalPrice: newPrice,
      discountPercent: 0,
      rating: 4.8,
      reviewsCount: 1,
      image: newImage,
      images: [newImage],
      category: newCategory,
      brand: newBrand,
      isIncredibleOffer: false,
      stock: newStock,
      seller: {
        name: 'پاشا',
        rating: 5,
        satisfaction: 100
      },
      guarantee: '۱۸ ماه گارانتی رسمی پاشا',
      colors: [{ name: 'مشکی', hex: '#000000' }],
      specs: [{ label: 'اصالت کالا', value: 'تضمین شده' }],
      description: newDesc,
      badges: ['ارسال اکسپرس', 'پاشاپلاس']
    };

    onAddProduct(newProd);
    setIsAddModalOpen(false);
    setNewTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Header & Quick Controls */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
            <Package className="w-5 h-5 text-red-500" />
            <span>مدیریت محصولات و موجودی</span>
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            امکان تغییر سریع قیمت، موجودی انبار، درصد تخفیف و افزودن به شگفت‌انگیز.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold px-5 py-2.5 rounded-2xl text-xs transition-all shadow-sm cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>افزودن کالا به فروشگاه</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center gap-4">
        {/* Search */}
        <div className="relative flex-1 w-full">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو بر اساس نام محصول یا برند..."
            className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-xs rounded-xl py-2.5 pr-10 pl-4 outline-none focus:border-red-500"
          />
          <Search className="w-4 h-4 text-gray-400 absolute right-3.5 top-3" />
        </div>

        {/* Category Select */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-gray-50 border border-gray-200 text-gray-800 text-xs rounded-xl py-2.5 px-4 outline-none focus:border-red-500 font-bold"
        >
          <option value="all">همه دسته‌بندی‌ها</option>
          {CATEGORIES.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Products Datatable */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-100">
              <tr>
                <th className="p-4">تصویر</th>
                <th className="p-4">عنوان کالا</th>
                <th className="p-4">دسته‌بندی / برند</th>
                <th className="p-4">قیمت (تومان)</th>
                <th className="p-4">موجودی</th>
                <th className="p-4">شگفت‌انگیز</th>
                <th className="p-4">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map(p => {
                const isEditing = editingProductId === p.id;
                return (
                  <tr key={p.id} className="hover:bg-gray-50/60 transition-colors">
                    {/* Image */}
                    <td className="p-4">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-12 h-12 object-contain bg-gray-50 rounded-xl border border-gray-100"
                      />
                    </td>

                    {/* Title */}
                    <td className="p-4 font-bold text-gray-800 max-w-xs">
                      <p className="line-clamp-2">{p.title}</p>
                    </td>

                    {/* Category / Brand */}
                    <td className="p-4 text-gray-500">
                      <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-lg text-[10px] font-bold">
                        {p.brand}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="p-4 font-black">
                      {isEditing ? (
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            value={editPrice}
                            onChange={(e) => setEditPrice(Number(e.target.value))}
                            className="w-28 bg-gray-50 border border-red-300 rounded-lg p-1 text-xs font-bold"
                          />
                        </div>
                      ) : (
                        <span className="text-gray-900">{formatPrice(p.price)}</span>
                      )}
                    </td>

                    {/* Stock */}
                    <td className="p-4">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editStock}
                          onChange={(e) => setEditStock(Number(e.target.value))}
                          className="w-16 bg-gray-50 border border-red-300 rounded-lg p-1 text-xs font-bold"
                        />
                      ) : (
                        <span className={`px-2 py-1 rounded-lg text-[11px] font-extrabold ${
                          p.stock <= 5 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {toPersianDigits(p.stock)} عدد
                        </span>
                      )}
                    </td>

                    {/* Incredible Offer Toggle */}
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleIncredible(p)}
                        className={`px-3 py-1.5 rounded-xl text-[10px] font-black cursor-pointer transition-all ${
                          p.isIncredibleOffer
                            ? 'bg-red-500 text-white shadow-xs'
                            : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                      >
                        {p.isIncredibleOffer ? 'فعال' : 'غیرفعال'}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      {isEditing ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleSaveEdit(p)}
                            className="p-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors cursor-pointer"
                            title="ذخیره"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setEditingProductId(null)}
                            className="p-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors cursor-pointer"
                            title="انصراف"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleStartEdit(p)}
                            className="p-2 bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-500 rounded-xl transition-colors cursor-pointer"
                            title="ویرایش سریع"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDeleteProduct(p.id)}
                            className="p-2 bg-gray-100 text-gray-700 hover:bg-red-100 hover:text-red-600 rounded-xl transition-colors cursor-pointer"
                            title="حذف"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="font-black text-base text-gray-900">افزودن کالا به فروشگاه پاشا</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProductSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">نام و عنوان کامل محصول</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="مثلا: گوشی موبایل آیفون ۱۶ پرو مکس ۲۵۶ گیگابایت"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none focus:border-red-500 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">دسته‌بندی</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-bold"
                  >
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">نام برند</label>
                  <input
                    type="text"
                    required
                    value={newBrand}
                    onChange={(e) => setNewBrand(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">قیمت فروش (تومان)</label>
                  <input
                    type="number"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">موجودی اولیه انبار</label>
                  <input
                    type="number"
                    required
                    value={newStock}
                    onChange={(e) => setNewStock(Number(e.target.value))}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">لینک تصویر محصول</label>
                <input
                  type="text"
                  required
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">توضیحات معرفی محصول</label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 text-white font-black py-3 rounded-2xl transition-all shadow-md cursor-pointer"
              >
                ثبت و اضافه کردن به لیست محصولات
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
