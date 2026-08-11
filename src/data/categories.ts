import { Category } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'mobile',
    name: 'موبایل و تبلت',
    iconName: 'Smartphone',
    slug: 'mobile',
    subcategories: ['گوشی موبایل سامسونگ', 'گوشی موبایل اپل', 'گوشی موبایل شیائومی', 'تبلت', 'لوازم جانبی موبایل'],
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'digital',
    name: 'کالای دیجیتال',
    iconName: 'Laptop',
    slug: 'digital',
    subcategories: ['لپ‌تاپ و کامپیوتر', 'ساعت هوشمند', 'هدفون و هندزفری', 'کنسول بازی', 'دوربین'],
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'home',
    name: 'خانه و آشپزخانه',
    iconName: 'Home',
    slug: 'home',
    subcategories: ['تلویزیون', 'قهوه‌ساز و چای‌ساز', 'یخچال و فریزر', 'مبلمان و دکوراسیون', 'ظروف آشپزخانه'],
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'fashion',
    name: 'مد و پوشاک',
    iconName: 'Shirt',
    slug: 'fashion',
    subcategories: ['پوشاک مردانه', 'پوشاک زنانه', 'کفش ورزشی و رسمی', 'ساعت مچی', 'عینک و اکسسوری'],
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'beauty',
    name: 'زیبایی و سلامت',
    iconName: 'Sparkles',
    slug: 'beauty',
    subcategories: ['مراقبت پوست و مو', 'عطر و ادکلن', 'لوازم آرایشی', 'تجهیزات پزشکی', 'عطر مردانه'],
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'books',
    name: 'کتاب و تحریر',
    iconName: 'BookOpen',
    slug: 'books',
    subcategories: ['کتاب متنی و رمان', 'نوشت‌افزار', 'صنایع دستی', 'کتاب کودک و نوجوان'],
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sports',
    name: 'ورزش و سفر',
    iconName: 'Dumbbell',
    slug: 'sports',
    subcategories: ['تجهیزات سفر و کمپینگ', 'لوازم تناسب اندام', 'دوچرخه و اسکیت', 'تجهیزات کوهنوردی'],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=300&q=80'
  }
];
