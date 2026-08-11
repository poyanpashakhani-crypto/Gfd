import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p-1',
    title: 'گوشی موبایل سامسونگ مدل Galaxy S24 Ultra دو سیم‌کارت ظرفیت 256 گیگابایت و رم 12 گیگابایت',
    titleEn: 'Samsung Galaxy S24 Ultra 256GB Dual SIM',
    price: 68500000,
    originalPrice: 74000000,
    discountPercent: 7,
    rating: 4.8,
    reviewsCount: 342,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'mobile',
    brand: 'سامسونگ',
    isIncredibleOffer: true,
    isBestSeller: true,
    stock: 14,
    seller: {
      name: 'پاشا',
      rating: 4.9,
      satisfaction: 98
    },
    guarantee: 'گارانتی ۱۸ ماهه شرکتی + کد رجیستری',
    colors: [
      { name: 'مشکی تیتانیوم', hex: '#232323' },
      { name: 'خاکستری تیتانیوم', hex: '#888888' },
      { name: 'بنفش تیتانیوم', hex: '#6b5286' }
    ],
    specs: [
      { label: 'حافظه داخلی', value: '۲۵۶ گیگابایت' },
      { label: 'مقدار رم', value: '۱۲ گیگابایت' },
      { label: 'رزولوشن دوربین', value: '۲۰۰ مگاپیکسل' },
      { label: 'باتری', value: '۵۰۰۰ میلی‌آمپر ساعت' },
      { label: 'تراشه', value: 'Snapdragon 8 Gen 3' }
    ],
    description: 'پرچمدار بی‌نظیر سامسونگ با بدنه تیتانیومی، قلم هوشمند S Pen و هوش مصنوعی پیشرفته Galaxy AI برای ترجمه همزمان و ادیت حرفه‌ای عکس.',
    badges: ['ارسال اکسپرس', 'پاشاپلاس', 'ضمانت اصل بودن']
  },
  {
    id: 'p-2',
    title: 'گوشی موبایل اپل مدل iPhone 13 CH دو سیم‌کارت ظرفیت 128 گیگابایت',
    titleEn: 'Apple iPhone 13 128GB CH',
    price: 43900000,
    originalPrice: 48000000,
    discountPercent: 9,
    rating: 4.7,
    reviewsCount: 512,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'mobile',
    brand: 'اپل',
    isIncredibleOffer: true,
    isBestSeller: true,
    stock: 8,
    seller: {
      name: 'موبایل همراه اول',
      rating: 4.7,
      satisfaction: 95
    },
    guarantee: 'گارانتی ۱۸ ماهه شرکتی رسمی',
    colors: [
      { name: 'سرمه‌ای (Blue)', hex: '#1c2833' },
      { name: 'سفید (Starlight)', hex: '#f0f3f4' },
      { name: 'مشکی (Midnight)', hex: '#17202a' }
    ],
    specs: [
      { label: 'حافظه داخلی', value: '۱۲۸ گیگابایت' },
      { label: 'دوربین', value: 'دو ماژول ۱۲ مگاپیکسل' },
      { label: 'پردازنده', value: 'Apple A15 Bionic' },
      { label: 'صفحه نمایش', value: '۶.۱ اینچ Super Retina XDR' }
    ],
    description: 'محبوب‌ترین آیفون موجود در بازار ایران با طول عمر باتری عالی، پردازنده قدرتمند A15 Bionic و لرزشگیر اپتیکال سنسور شیفت.',
    badges: ['ارسال سریع', 'کالا تضمینی']
  },
  {
    id: 'p-3',
    title: 'لپ‌تاپ 15.6 اینچی ایسوس مدل TUF Gaming F15 FX507ZC4 Core i5 12500H 16GB 512GB RTX 3050',
    titleEn: 'ASUS TUF Gaming F15 i5 16GB 512GB RTX3050',
    price: 39800000,
    originalPrice: 44500000,
    discountPercent: 11,
    rating: 4.6,
    reviewsCount: 189,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'digital',
    brand: 'ایسوس',
    isIncredibleOffer: true,
    isBestSeller: true,
    stock: 5,
    seller: {
      name: 'ایسوس سنتر',
      rating: 4.8,
      satisfaction: 96
    },
    guarantee: '۲۴ ماه گارانتی حامی + کیف و موس رایگان',
    colors: [
      { name: 'خاکستری گرافیت', hex: '#34495e' }
    ],
    specs: [
      { label: 'پردازنده', value: 'Intel Core i5 12500H' },
      { label: 'حافظه رم', value: '۱۶ گیگابایت DDR4' },
      { label: 'کارت گرافیک', value: 'NVIDIA RTX 3050 4GB' },
      { label: 'حافظه SSD', value: '۵۱۲ گیگابایت NVMe' },
      { label: 'صفحه نمایش', value: '144Hz FHD IPS' }
    ],
    description: 'لپ‌تاپ گیمینگ ایسوس TUF F15 با سیستم خنک‌کننده پیشرفته و بدنه مقاوم استانداردهای نظامی، انتخابی عالی برای بازی و کارهای سنگین گرافیکی.',
    badges: ['ارسال اکسپرس', 'ارسال رایگان']
  },
  {
    id: 'p-4',
    title: 'هدفون بی‌سیم سونی مدل WH-1000XM5 با قابلیت نویز کنسلینگ فعال',
    titleEn: 'Sony WH-1000XM5 Wireless Headphones',
    price: 18200000,
    originalPrice: 21000000,
    discountPercent: 13,
    rating: 4.9,
    reviewsCount: 220,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'digital',
    brand: 'سونی',
    isIncredibleOffer: true,
    isBestSeller: false,
    stock: 12,
    seller: {
      name: 'پاشا',
      rating: 4.9,
      satisfaction: 99
    },
    guarantee: 'گارانتی ۱۲ ماهه متفرقه',
    colors: [
      { name: 'مشکی صدفی', hex: '#111111' },
      { name: 'نقره‌ای پلاتینوم', hex: '#d5d8dc' }
    ],
    specs: [
      { label: 'عمر باتری', value: '۳۰ ساعت با نویز کنسلینگ روشن' },
      { label: 'اتصال', value: 'بلوتوث نسخه 5.2 + جک 3.5mm' },
      { label: 'ویژگی خاص', value: 'مجهز به دو پردازنده حذف نویز V1 و QN1' }
    ],
    description: 'بهترین هدفون نویز کنسلینگ جهان با کیفیت صدای خارق‌العاده، کیفیت مکالمه بسیار شفاف با ۸ میکروفون و راحتی بی‌نظیر روی گوش.',
    badges: ['پاشاپلاس', 'ارسال اکسپرس']
  },
  {
    id: 'p-5',
    title: 'ساعت هوشمند اپل مدل Watch Series 9 Aluminum 45mm',
    titleEn: 'Apple Watch Series 9 45mm',
    price: 21500000,
    originalPrice: 23800000,
    discountPercent: 9,
    rating: 4.8,
    reviewsCount: 165,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'digital',
    brand: 'اپل',
    isIncredibleOffer: false,
    isBestSeller: true,
    stock: 7,
    seller: {
      name: 'پاشا',
      rating: 4.9,
      satisfaction: 97
    },
    guarantee: 'گارانتی ۱۸ ماهه اصالت کالا',
    colors: [
      { name: 'مشکی (Midnight)', hex: '#1c2833' },
      { name: 'نقره‌ای (Silver)', hex: '#e5e7e9' }
    ],
    specs: [
      { label: 'اندازه صفحه', value: '۴۵ میلی‌متر با روشنایی ۲۰۰۰ نیت' },
      { label: 'پردازنده', value: 'Apple S9 Sip' },
      { label: 'قابلیت ژست', value: 'دابل تپ (Double Tap)' }
    ],
    description: 'ساعت هوشمند اپل سری ۹ با سنسور اکسیژن خون، نوار قلب ECG، پردازنده قدرتمند S9 و ژست حرکتی جدید دوبار ضربه انگشتان.',
    badges: ['ارسال اکسپرس']
  },
  {
    id: 'p-6',
    title: 'اسپرسوساز دلونگی مدل EC685 با توان ۱۳۵۰ وات و فشار نازل ۱۵ بار',
    titleEn: 'Delonghi Dedica EC685 Espresso Machine',
    price: 8900000,
    originalPrice: 10500000,
    discountPercent: 15,
    rating: 4.7,
    reviewsCount: 430,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'home',
    brand: 'دلونگی',
    isIncredibleOffer: true,
    isBestSeller: true,
    stock: 20,
    seller: {
      name: 'لوازم خانگی شریفی',
      rating: 4.8,
      satisfaction: 95
    },
    guarantee: 'گارانتی ۲۴ ماهه سنترال سرویس',
    colors: [
      { name: 'استیل متالیک', hex: '#bdc3c7' },
      { name: 'قرمز مات', hex: '#c0392b' },
      { name: 'مشکی مات', hex: '#2c3e50' }
    ],
    specs: [
      { label: 'فشار بخار', value: '۱۵ بار' },
      { label: 'توان مصرفی', value: '۱۳۵۰ وات' },
      { label: 'گنجایش مخزن آب', value: '۱.۱ لیتر' },
      { label: 'قابلیت تنظیم نازل بخار', value: 'دارد (برای فوم شیر Cappuccino)' }
    ],
    description: 'دستگاه اسپرسوساز شیک و باریک دلونگی مدل دیدیکا، مناسب تهیه عصاره اسپرسو غلیظ، کاپوچینو و لاته‌بار خانگی با نازل فوم‌ساز حرفه‌ای.',
    badges: ['ضمانت اصل بودن', 'ارسال اکسپرس']
  },
  {
    id: 'p-7',
    title: 'کفش ورزشی مردانه نایکی مدل Air Zoom Pegasus 40',
    titleEn: 'Nike Air Zoom Pegasus 40 Running Shoes',
    price: 6450000,
    originalPrice: 7800000,
    discountPercent: 17,
    rating: 4.6,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'fashion',
    brand: 'نایکی',
    isIncredibleOffer: true,
    isBestSeller: false,
    stock: 10,
    seller: {
      name: 'ورزش و اسپرت راد',
      rating: 4.6,
      satisfaction: 92
    },
    guarantee: 'ضمانت تعویض سایز ۷ روزه',
    colors: [
      { name: 'قرمز ورزشی', hex: '#e74c3c' },
      { name: 'مشکی سفید', hex: '#2c3e50' }
    ],
    specs: [
      { label: 'جنس رویه', value: 'پارچه تنفس‌پذیر مش (Mesh)' },
      { label: 'کفی کفش', value: 'مجهز به بالشتک هوای Air Zoom' },
      { label: 'مناسب برای', value: 'دویدن و پیاده‌روی طولانی' }
    ],
    description: 'کفش رانینگ افسانه‌ای نایکی پگاسوس ۴۰ با راحتی فوق‌العاده، بالشتک‌های منعطف و طراحی ارگونومیک برای ورزشکاران حرفه‌ای.',
    badges: ['ضمانت تعویض']
  },
  {
    id: 'p-8',
    title: 'سرم ضد چروک و جوان‌ساز پوست اوردینری مدل Retinol 0.5% in Squalane حجم 30 میلی‌لیتر',
    titleEn: 'The Ordinary Retinol 0.5% in Squalane 30ml',
    price: 890000,
    originalPrice: 1150000,
    discountPercent: 22,
    rating: 4.8,
    reviewsCount: 620,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'beauty',
    brand: 'اوردینری',
    isIncredibleOffer: false,
    isBestSeller: true,
    stock: 45,
    seller: {
      name: 'زیبایی بیوتی شاپ',
      rating: 4.9,
      satisfaction: 98
    },
    guarantee: 'ضمانت اصالت ۱۰۰٪ کالا',
    colors: [],
    specs: [
      { label: 'حجم', value: '۳۰ میلی‌لیتر' },
      { label: 'کشور سازنده', value: 'کانادا' },
      { label: 'مناسب انواع پوست', value: 'همه انواع پوست به جز پوست‌های حساس' }
    ],
    description: 'سرم رتینول نیم درصد اوردینری حاوی اسکولان برای کاهش چین و چروک، بازسازی بافت سلولی و شفافیت فوق‌العاده پوست.',
    badges: ['اصالت ۱۰۰٪', 'پرفروش']
  },
  {
    id: 'p-9',
    title: 'روغن آفتابگردان حاوی ویتامین E و D3 اویلا - 1.8 لیتر',
    titleEn: 'Oila Sunflower Oil 1.8L',
    price: 138000,
    originalPrice: 165000,
    discountPercent: 16,
    rating: 4.9,
    reviewsCount: 1400,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'supermarket',
    brand: 'اویلا',
    isIncredibleOffer: true,
    isBestSeller: true,
    stock: 120,
    seller: {
      name: 'سوپرمارکت پاشا',
      rating: 4.9,
      satisfaction: 99
    },
    guarantee: 'ضمانت سلامت و تازگی کالا',
    colors: [],
    specs: [
      { label: 'حجم', value: '۱.۸ لیتر' },
      { label: 'ویتامین‌های افزوده', value: 'E و D3' }
    ],
    description: 'روغن آفتابگردان خالص اویلا غنی‌شده با ویتامین‌های ضروری، بدون کلسترول و مناسب پخت و پز روزانه.',
    badges: ['تحویل فوری', 'سوپرمارکت']
  },
  {
    id: 'p-10',
    title: 'کتاب مغازه جادویی اثر جیمز دوتی نشر بدار',
    titleEn: 'Into the Magic Shop by James R. Doty',
    price: 180000,
    originalPrice: 220000,
    discountPercent: 18,
    rating: 4.9,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'books',
    brand: 'نشر نشر',
    isIncredibleOffer: false,
    isBestSeller: true,
    stock: 30,
    seller: {
      name: 'کتابفروشی چشمه',
      rating: 4.8,
      satisfaction: 97
    },
    guarantee: 'ضمانت سلامت فیزیکی کتاب',
    colors: [],
    specs: [
      { label: 'تعداد صفحات', value: '۲۴۰ صفحه' },
      { label: 'نوع جلد', value: 'شومیز' },
      { label: 'مترجم', value: 'فروغ تالارزاده' }
    ],
    description: 'داستان واقعی جراح مغز و اعصابی که رازهای ذهن و قلبش را برای تغییر سرنوشت کشف کرد. کتابی الهام‌بخش و پرفروش در سراسر دنیا.',
    badges: ['پرفروش ترین']
  },
  {
    id: 'p-11',
    title: 'تلویزیون کیو ال ای دی هوشمند اسنوا مدل 55 QLED 4K Ultra HD',
    titleEn: 'Snowa 55 Inch 4K QLED Smart TV',
    price: 28900000,
    originalPrice: 32500000,
    discountPercent: 11,
    rating: 4.5,
    reviewsCount: 118,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'home',
    brand: 'اسنوا',
    isIncredibleOffer: false,
    isBestSeller: true,
    stock: 6,
    seller: {
      name: 'اسنوا رسمی',
      rating: 4.7,
      satisfaction: 94
    },
    guarantee: '۲۴ ماه گارانتی انتخاب سرویس + نصب رایگان',
    colors: [
      { name: 'مشکی نوک‌مدادی', hex: '#212f3d' }
    ],
    specs: [
      { label: 'سایز صفحه', value: '۵۵ اینچ' },
      { label: 'تکنولوژی صفحه', value: 'QLED 4K' },
      { label: 'سیستم عامل', value: 'Android 11' },
      { label: 'توان صدا', value: '۳۰ وات با سیستم Dolby Digital' }
    ],
    description: 'تلویزیون هوشمند ۵۵ اینچ کیولد اسنوا با پنل A+ باکیفیت، تکنولوژی Quantum Dot و رابط کاربری اندروید برای پخش روان فیلم و سریال.',
    badges: ['نصب رایگان', 'ضمانت شرکتی']
  },
  {
    id: 'p-12',
    title: 'گوشی موبایل شیائومی مدل Redmi Note 13 Pro 5G ظرفیت 256 گیگابایت و رم 8 گیگابایت',
    titleEn: 'Xiaomi Redmi Note 13 Pro 5G 256GB',
    price: 16900000,
    originalPrice: 18800000,
    discountPercent: 10,
    rating: 4.7,
    reviewsCount: 295,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'mobile',
    brand: 'شیائومی',
    isIncredibleOffer: true,
    isBestSeller: true,
    stock: 22,
    seller: {
      name: 'پاشا',
      rating: 4.9,
      satisfaction: 98
    },
    guarantee: '۱۸ ماه گارانتی تسکو سرویس + رجیستر شده',
    colors: [
      { name: 'مشکی (Midnight)', hex: '#1c2833' },
      { name: 'بنفش (Aurora Purple)', hex: '#8e44ad' },
      { name: 'سبز (Ocean Teal)', hex: '#16a085' }
    ],
    specs: [
      { label: 'دوربین اصلی', value: '۲۰۰ مگاپیکسل با OIS' },
      { label: 'شارژر', value: '۶۷ وات فست شارژ داخل جعبه' },
      { label: 'صفحه نمایش', value: 'AMOLED 120Hz 1.5K' }
    ],
    description: 'ارزش خرید فوق‌العاده شیائومی ردمی نوت ۱۳ پرو با دوربین ۲۰۰ مگاپیکسلی حرفه‌ای، شارژ ۶۷ واتی فوق سریع و صفحه نمایش ۱۲۰ هرتزی بسیار شفاف.',
    badges: ['ارسال اکسپرس', 'پیشنهاد ویژه']
  }
];
