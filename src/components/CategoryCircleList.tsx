import React from 'react';
import { CATEGORIES } from '../data/categories';
import { 
  Smartphone, 
  Laptop, 
  Home, 
  Shirt, 
  Sparkles, 
  ShoppingBag, 
  BookOpen, 
  Dumbbell 
} from 'lucide-react';

interface CategoryCircleListProps {
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone className="w-6 h-6 text-blue-600" />,
  Laptop: <Laptop className="w-6 h-6 text-purple-600" />,
  Home: <Home className="w-6 h-6 text-amber-600" />,
  Shirt: <Shirt className="w-6 h-6 text-emerald-600" />,
  Sparkles: <Sparkles className="w-6 h-6 text-pink-600" />,
  ShoppingBag: <ShoppingBag className="w-6 h-6 text-rose-600" />,
  BookOpen: <BookOpen className="w-6 h-6 text-indigo-600" />,
  Dumbbell: <Dumbbell className="w-6 h-6 text-teal-600" />
};

export const CategoryCircleList: React.FC<CategoryCircleListProps> = ({
  selectedCategory,
  onSelectCategory
}) => {
  return (
    <div id="category-list" className="max-w-7xl mx-auto px-4 my-8">
      <h3 className="text-sm font-black text-gray-900 tracking-tight mb-4 text-right">
        خرید بر اساس دسته‌بندی
      </h3>
      <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-4 text-center">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                onSelectCategory(cat.id);
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center p-3 transition-all duration-300 border ${
                  isSelected
                    ? 'bg-red-50 border-red-500 scale-105 shadow-sm'
                    : 'bg-white hover:bg-gray-50 border-gray-100 shadow-xs hover:shadow-md group-hover:scale-105'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <span
                className={`text-xs mt-2.5 font-bold line-clamp-1 transition-colors ${
                  isSelected ? 'text-red-500 font-black' : 'text-gray-700 group-hover:text-gray-900'
                }`}
              >
                {cat.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
