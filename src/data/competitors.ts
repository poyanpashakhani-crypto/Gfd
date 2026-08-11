import { CompetitorData, AILearningMemory } from '../types';

export const INITIAL_COMPETITORS: CompetitorData[] = [
  {
    id: 'comp-1',
    productName: 'گوشی موبایل سامسونگ مدل Galaxy S24 Ultra',
    category: 'موبایل',
    pashaPrice: 62900000,
    competitorPrice: 64500000,
    competitorName: 'میانگین بازار (ترب/دیجی‌کالا)',
    status: 'cheaper',
    demandTrend: 'high',
    suggestedPrice: 62900000
  },
  {
    id: 'comp-2',
    productName: 'لپ‌تاپ ۱۶ اینچی اپل مدل MacBook Pro M3 Max',
    category: 'لپ‌تاپ',
    pashaPrice: 182000000,
    competitorPrice: 179500000,
    competitorName: 'دیجی‌کالا / ایمالز',
    status: 'expensive',
    demandTrend: 'medium',
    suggestedPrice: 179000000
  },
  {
    id: 'comp-3',
    productName: 'کنسول بازی سونی مدل PlayStation 5 نسخه استاندارد',
    category: 'کنسول بازی',
    pashaPrice: 28900000,
    competitorPrice: 28900000,
    competitorName: 'ترب',
    status: 'equal',
    demandTrend: 'high',
    suggestedPrice: 28500000
  },
  {
    id: 'comp-4',
    productName: 'هدفون بی‌سیم سونی مدل WH-1000XM5',
    category: 'هدفون',
    pashaPrice: 15000000,
    competitorPrice: 16200000,
    competitorName: 'بازار تکنولوژی ایران',
    status: 'cheaper',
    demandTrend: 'high',
    suggestedPrice: 15200000
  },
  {
    id: 'comp-5',
    productName: 'ساعت هوشمند سامسونگ مدل Galaxy Watch 6',
    category: 'ساعت هوشمند',
    pashaPrice: 11800000,
    competitorPrice: 12100000,
    competitorName: 'تکنولایف',
    status: 'cheaper',
    demandTrend: 'medium',
    suggestedPrice: 11800000
  }
];

export const INITIAL_AI_MEMORIES: AILearningMemory[] = [
  {
    id: 'mem-1',
    key: 'استراتژی قیمت‌گذاری موبایل',
    value: 'محصولات پرچمدار سامسونگ و آیفون همواره با ۲٪ قیمت پایین‌تر از ترب عرضه شوند تا سهم بازار حفظ شود.',
    category: 'pricing_strategy',
    createdAt: '۱۴۰۳/۰۵/۱۰'
  },
  {
    id: 'mem-2',
    key: 'قانون تخفیف سوپرمارکت',
    value: 'اقلام سوپرمارکتی با تاریخ انقضای نزدیک باید به‌صورت خودکار وارد پیشنهاد شگفت‌انگیز با تخفیف بالای ۳۰٪ شوند.',
    category: 'business_rule',
    createdAt: '۱۴۰۳/۰۵/۱۲'
  },
  {
    id: 'mem-3',
    key: 'تحلیل رفتار مشتریان',
    value: 'سفارش‌های بیش از ۵۰ میلیون تومان ترجیحاً دارای گزینه ارسال رایگان اختصاصی پاشاپلاس و بیمه رایگان باشند.',
    category: 'customer_preference',
    createdAt: '۱۴۰۳/۰۵/۱۵'
  }
];
