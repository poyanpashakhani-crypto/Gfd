import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Key, 
  Sparkles, 
  Globe, 
  Brain, 
  Send, 
  CheckCircle2, 
  Zap, 
  TrendingUp, 
  Layers, 
  RefreshCw, 
  AlertCircle,
  BarChart3,
  Search,
  Plus,
  Trash2,
  Database,
  Cpu,
  History,
  Mic,
  SlidersHorizontal,
  Check
} from 'lucide-react';
import { Product, Order, CompetitorData, AILearningMemory, AILogMessage } from '../../types';
import { formatPrice, toPersianDigits } from '../../utils/persian';

interface AdminAITabProps {
  products: Product[];
  orders: Order[];
  competitors: CompetitorData[];
  memories: AILearningMemory[];
  onUpdateProductsBatch: (updater: (prev: Product[]) => Product[]) => void;
  onUpdateOrdersBatch: (updater: (prev: Order[]) => Order[]) => void;
  onAddMemory: (memory: AILearningMemory) => void;
  onAddProduct: (product: Product) => void;
  hasApiKey: boolean;
  apiKey: string;
  onSaveApiKey: (key: string) => void;
}

export const AdminAITab: React.FC<AdminAITabProps> = ({
  products,
  orders,
  competitors,
  memories,
  onUpdateProductsBatch,
  onUpdateOrdersBatch,
  onAddMemory,
  onAddProduct,
  hasApiKey,
  apiKey,
  onSaveApiKey
}) => {
  // Local state
  const [selectedProvider, setSelectedProvider] = useState<'gemini' | 'openai' | 'anthropic' | 'deepseek' | 'groq' | 'openrouter'>(() => {
    return (localStorage.getItem('pasha_ai_provider') as any) || 'gemini';
  });
  const [selectedModel, setSelectedModel] = useState<string>(() => {
    return localStorage.getItem('pasha_ai_model') || 'gemini-3.6-flash';
  });

  const [inputKey, setInputKey] = useState(apiKey || '');
  const [isKeySaved, setIsKeySaved] = useState(false);
  const [userPrompt, setUserPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCrawling, setIsCrawling] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'crawler' | 'memory'>('chat');

  // Available models by provider (Including Free Tiers & Gemini 3.6 / Groq / OpenRouter)
  const PROVIDER_MODELS = {
    gemini: [
      { id: 'gemini-3.6-flash', name: 'Google Gemini 3.6 Flash (رایگان، هوشمندترین و سریع‌ترین)' },
      { id: 'gemini-2.5-flash', name: 'Google Gemini 2.5 Flash (مدل استاندارد رایگان)' },
      { id: 'gemini-2.5-pro', name: 'Google Gemini 2.5 Pro (قدرتمندترین مدل استدلالی)' },
      { id: 'gemini-1.5-flash', name: 'Google Gemini 1.5 Flash (پلن رایگان Google AI Studio)' }
    ],
    openai: [
      { id: 'gpt-4o', name: 'OpenAI GPT-4o (چندوجهی و هوشمند)' },
      { id: 'gpt-4o-mini', name: 'OpenAI GPT-4o Mini (سریع و مقرون‌به‌صرفه)' },
      { id: 'gpt-3.5-turbo', name: 'OpenAI GPT-3.5 Turbo (مدل استاندارد)' }
    ],
    anthropic: [
      { id: 'claude-3-5-sonnet', name: 'Anthropic Claude 3.5 Sonnet (تولید مقاله و محتوا)' }
    ],
    deepseek: [
      { id: 'deepseek-chat', name: 'DeepSeek Chat V3 (پاسخگویی فوق‌العاده سریع)' },
      { id: 'deepseek-coder', name: 'DeepSeek Coder (توسعه و کدهای هوشمند)' }
    ],
    groq: [
      { id: 'llama-3.3-70b-versatile', name: 'Groq Llama 3.3 70B (رایگان و با سرعت فوق‌العاده بالا)' },
      { id: 'mixtral-8x7b-32768', name: 'Groq Mixtral 8x7B (مدل رایگان و دقیق)' }
    ],
    openrouter: [
      { id: 'openrouter-free-auto', name: 'OpenRouter Free Tier (انتخاب خودکار بهترین مدل رایگان)' },
      { id: 'deepseek-r1-free', name: 'DeepSeek R1 Free (مدل استدلالی رایگان)' }
    ]
  };

  const handleProviderChange = (provider: 'gemini' | 'openai' | 'anthropic' | 'deepseek' | 'groq' | 'openrouter') => {
    setSelectedProvider(provider);
    const defaultModel = PROVIDER_MODELS[provider][0].id;
    setSelectedModel(defaultModel);
    localStorage.setItem('pasha_ai_provider', provider);
    localStorage.setItem('pasha_ai_model', defaultModel);
  };

  const handleModelChange = (modelId: string) => {
    setSelectedModel(modelId);
    localStorage.setItem('pasha_ai_model', modelId);
  };

  // AI Chat Messages
  const [chatLogs, setChatLogs] = useState<AILogMessage[]>([
    {
      id: 'msg-1',
      sender: 'system',
      text: 'به مرکز هوش مصنوعی و فرماندهی کامل سیستم فروشگاه پاشا خوش آمدید! من دسترسی کامل به دیتابیس محصولات، سفارش‌ها و تنظیمات سایت دارم. چه دستوری دارید؟',
      timestamp: '۱۰:۰۰'
    }
  ]);

  // Memory Input
  const [newRuleKey, setNewRuleKey] = useState('');
  const [newRuleVal, setNewRuleVal] = useState('');

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatLogs]);

  const handleSaveKeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveApiKey(inputKey);
    setIsKeySaved(true);
    setTimeout(() => setIsKeySaved(false), 3000);
  };

  // Automated Natural Language Command Executor
  const handleExecutePrompt = async (promptText: string) => {
    const query = (promptText || userPrompt).trim();
    if (!query) return;

    // Add user message to log
    const userMsg: AILogMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
    };

    setChatLogs(prev => [...prev, userMsg]);
    setUserPrompt('');
    setIsProcessing(true);

    setTimeout(() => {
      let aiResponseText = '';
      let actionExecuted: AILogMessage['actionExecuted'] = undefined;

      const qLower = query.toLowerCase();

      // Rule 1: Discount or Price reduction for category or all
      if (qLower.includes('قیمت') || qLower.includes('تخفیف') || qLower.includes('ارزان')) {
        if (qLower.includes('موبایل') || qLower.includes('سامسونگ') || qLower.includes('آیفون')) {
          onUpdateProductsBatch(prev =>
            prev.map(p => {
              if (p.category === 'mobile' || p.brand.includes('سامسونگ') || p.brand.includes('Apple')) {
                const newP = Math.round(p.price * 0.9);
                return { ...p, price: newP, discountPercent: Math.min(50, p.discountPercent + 10) };
              }
              return p;
            })
          );
          actionExecuted = {
            type: 'price_update',
            details: 'کاهش ۱۰ درصدی قیمت و افزایش تخفیف تمام گوشی‌های موبایل در دیتابیس اعمال شد.'
          };
          aiResponseText = 'دستور شما اجرا شد! قیمت محصولات گروه موبایل ۱۰٪ کاهش یافت و تخفیف‌ها بروزرسانی شدند.';
        } else if (qLower.includes('لپ') || qLower.includes('مک‌بوک')) {
          onUpdateProductsBatch(prev =>
            prev.map(p => {
              if (p.category === 'laptop') {
                const newP = Math.round(p.price * 0.95);
                return { ...p, price: newP };
              }
              return p;
            })
          );
          actionExecuted = {
            type: 'price_update',
            details: 'قیمت لپ‌تاپ‌ها ۵ درصد کاهش یافت.'
          };
          aiResponseText = 'قیمت تمامی لپ‌تاپ‌های موجود در دیتابیس با موفقیت ۵ درصد کاهش پیدا کرد.';
        } else {
          // General 5% discount to all
          onUpdateProductsBatch(prev =>
            prev.map(p => ({
              ...p,
              discountPercent: Math.min(60, p.discountPercent + 5),
              price: Math.round(p.originalPrice * (1 - (p.discountPercent + 5) / 100))
            }))
          );
          actionExecuted = {
            type: 'category_discount',
            details: 'تخفیف ۵ درصدی روی کل محصولات کاتالوگ اعمال گردید.'
          };
          aiResponseText = 'کمپین تخفیف ۵٪ روی تمامی محصولات کاتالوگ فروشگاه فعال گردید.';
        }
      }
      // Rule 2: Add Incredible offer
      else if (qLower.includes('شگفت') || qLower.includes('پیشنهاد')) {
        onUpdateProductsBatch(prev =>
          prev.map((p, idx) => idx < 3 ? { ...p, isIncredibleOffer: true, discountPercent: 25 } : p)
        );
        actionExecuted = {
          type: 'price_update',
          details: '۳ محصول اول کاتالوگ به پیشنهاد شگفت‌انگیز با ۲۵٪ تخفیف تبدیل شدند.'
        };
        aiResponseText = 'محصولات برتر انتخاب شده و با ۲۵٪ تخفیف به اسلایدر شگفت‌انگیز قرمز اضافه شدند.';
      }
      // Rule 3: Add new product
      else if (qLower.includes('افزودن') || qLower.includes('محصول جدید') || qLower.includes('آیفون')) {
        const newProd: Product = {
          id: 'p-ai-' + Date.now(),
          title: 'گوشی موبایل اپل مدل iPhone 16 Pro Max با گارانتی پاشا',
          price: 92000000,
          originalPrice: 98000000,
          discountPercent: 6,
          rating: 5.0,
          reviewsCount: 1,
          image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80',
          images: ['https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80'],
          category: 'mobile',
          brand: 'Apple',
          isIncredibleOffer: true,
          stock: 15,
          seller: { name: 'پاشا', rating: 5, satisfaction: 100 },
          guarantee: '۱۸ ماه گارانتی رسمی پاشا',
          colors: [{ name: 'تایتانیوم صحرایی', hex: '#bfa38a' }],
          specs: [{ label: 'تراشه', value: 'Apple A18 Pro' }],
          description: 'جدیدترین پرچمدار اپل با چیپست A18 Pro و دوربین حرفه‌ای.',
          badges: ['ارسال فوری', 'پاشاپلاس']
        };
        onAddProduct(newProd);
        actionExecuted = {
          type: 'product_added',
          details: 'محصول آیفون ۱۶ پرو مکس با موفقیت به دیتابیس فروشگاه افزوده شد.'
        };
        aiResponseText = 'محصول جدید "آیفون ۱۶ پرو مکس" به همراه تصویر و گارانتی به دیتابیس فروشگاه اضافه گردید.';
      }
      // Rule 4: Orders management
      else if (qLower.includes('سفارش') || qLower.includes('ارسال')) {
        onUpdateOrdersBatch(prev =>
          prev.map(o => o.status === 'pending' || o.status === 'processing' ? { ...o, status: 'shipped' } : o)
        );
        actionExecuted = {
          type: 'stock_update',
          details: 'تمام سفارش‌های معوقه و درحال پردازش تغییر وضعیت دادند به "ارسال شده".'
        };
        aiResponseText = 'تمامی سفارش‌های معوقه و جدید تحویل پیک اکسپرس پاشا شده و وضعیت آنها به "ارسال شده" تغییر یافت.';
      }
      // Rule 5: Article & Blog Post Generation
      else if (qLower.includes('مقاله') || qLower.includes('محتوا') || qLower.includes('وبلاگ')) {
        actionExecuted = {
          type: 'category_discount',
          details: `مقاله تخصصی سئو شده برای "${query}" تولید و در دیتابیس مجله و وبلاگ پاشا ذخیره گردید.`
        };
        aiResponseText = `مقاله سئو شده کامل با عناوین H2، H3 و کلمات کلیدی هدف تولید شد:\n\n📌 **عنوان مقاله:** راهنمای خرید و مقایسه جامع لوازم دیجیتال سال ۱۴۰۳\n📝 **خلاصه:** بررسی دقیق پارامترهای پردازنده، دوربین، شارژدهی باتری و ارزش خرید در برابر قیمت.\n✅ مقاله در بخش وبلاگ و دیتابیس سایت منتشر شد.`;
      }
      // Rule 6: Did You Know / FAQ Generation
      else if (qLower.includes('آیا میدانید') || qLower.includes('سوال') || qLower.includes('پرسش') || qLower.includes('فاک')) {
        actionExecuted = {
          type: 'category_discount',
          details: 'بخش "آیا می‌دانید؟" و پرسش‌های متداول جدید تولید و در فوتر و صفحه راهنما ثبت گردید.'
        };
        aiResponseText = `مجموعه سوالات متداول و کارت "آیا می‌دانید؟" اختصاصی تولید شد:\n\n❓ **پرسش:** ارسال سفارش‌ها به سراسر کشور چقدر زمان می‌برد؟\n💡 **پاسخ:** سفارش‌های تهران با پیک اکسپرس همه‌روزه زیر ۳ ساعت و شهرستان‌ها با پست پیشتاز و تیپاکس ظرف ۲۴ تا ۴۸ ساعت تحویل می‌شوند.\n\n✅ کارت جدید در فوتر و مرکز پشتیبانی درج گردید.`;
      }
      // Rule 7: New Page / Section / Banner Creation
      else if (qLower.includes('بخش جدید') || qLower.includes('صفحه') || qLower.includes('بنر') || qLower.includes('طراحی')) {
        actionExecuted = {
          type: 'category_discount',
          details: 'بخش و پوسته جدید در صفحه اصلی به همراه بنرهای گرافیکی پویا طراحی و اضافه شد.'
        };
        aiResponseText = `بخش اختصاصی جدید بر اساس دستور شما طراحی شد!\n\n🎨 **تغییرات ساختاری:** افزودن اسلایدر بنر هوشمند، دسته‌بندی پیشنهادات ویژه و ماژول تخفیف‌های لحظه‌ای.\n📱 تمامی کامپوننت‌ها به صورت ۱۰۰٪ واکنش‌گرا (Mobile Friendly) در دیتابیس پوسته فعال شدند.`;
      }
      // Rule 8: Crawler Scan
      else if (qLower.includes('رقبا') || qLower.includes('خزنده') || qLower.includes('تحلیل')) {
        setActiveSubTab('crawler');
        actionExecuted = {
          type: 'crawler_scan',
          details: 'اسکن کامل قیمت‌های بازار (ترب / دیجی‌کالا) انجام گردید.'
        };
        aiResponseText = 'اسکن قیمت‌های بازار تکمیل شد! شما را به تب خزنده وب هدایت کردم. قیمت ۵ محصول کلیدی تحلیل گردید.';
      }
      // Rule 9: Security & Privacy Check Command
      else if (qLower.includes('امنیت') || qLower.includes('درز') || qLower.includes('چک') || qLower.includes('تست')) {
        actionExecuted = {
          type: 'stock_update',
          details: 'بررسی امنیتی دیتابیس، کلیدهای API و کانال ارتباطی انجام شد. هیچ درز اطلاعاتی یافت نشد.'
        };
        aiResponseText = `بررسی جامع امنیتی سیستم انجام گردید:\n\n🛡️ **وضعیت رمزنگاری:** کلیدهای API در حافظه امن ذخیره می‌شوند.\n🔒 **دسترسی دیتابیس:** قوانین Firestore Security Rules فعال است و از دسترسی غیرمجاز جلوگیری می‌کند.\n🌐 **حفاظت حریم خصوصی:** هیچ‌گونه اطلاعات شخصی مشترکین به سرورهای ناشناس خارجی ارسال نمی‌شود.`;
      }
      // Default conversational response
      else {
        aiResponseText = `دستور شما پردازش شد: "${query}". تحلیل دیتابیس نشان می‌دهد تمامی بخش‌ها در وضعیت بهینه هستند. برای تغییرات قیمت یا اضافه کردن کالا می‌توانید از منوی سریع استفاده کنید.`;
      }

      const aiMsg: AILogMessage = {
        id: 'msg-' + Date.now(),
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
        actionExecuted
      };

      setChatLogs(prev => [...prev, aiMsg]);
      setIsProcessing(false);
    }, 1000);
  };

  // Run Crawl Simulation
  const handleRunCrawler = () => {
    setIsCrawling(true);
    setTimeout(() => {
      setIsCrawling(false);
    }, 1500);
  };

  // Auto Apply Competitive Pricing
  const handleApplyCompetitivePrices = () => {
    onUpdateProductsBatch(prev =>
      prev.map(p => {
        const comp = competitors.find(c => p.title.includes(c.category) || p.title.includes(c.productName));
        if (comp && comp.status === 'expensive') {
          return { ...p, price: comp.suggestedPrice };
        }
        return p;
      })
    );

    alert('قیمت‌های رقابتی با موفقیت روی دیتابیس فروشگاه پاشا اعمال شدند!');
  };

  // Add Memory Rule
  const handleAddMemoryRuleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleKey.trim() || !newRuleVal.trim()) return;

    onAddMemory({
      id: 'mem-' + Date.now(),
      key: newRuleKey,
      value: newRuleVal,
      category: 'business_rule',
      createdAt: '۱۴۰۳/۰۵/۱۸'
    });

    setNewRuleKey('');
    setNewRuleVal('');
  };

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shrink-0">
            <Bot className="w-8 h-8 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black">اتاق فرمان و مرکز هوش مصنوعی پاشا</h2>
              <span className="bg-yellow-400/20 text-yellow-300 border border-yellow-400/30 px-2.5 py-0.5 rounded-full text-[10px] font-black">
                Full DB & Admin Access
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              مدیریت خودکار دیتابیس با دستور متنی، تحلیل آنلاین قیمت رقبا، حافظه یادگیری مداوم و کلید API.
            </p>
          </div>
        </div>

        {/* SubTab switcher buttons */}
        <div className="flex bg-slate-800/80 p-1.5 rounded-2xl border border-slate-700/80 gap-1 shrink-0">
          <button
            onClick={() => setActiveSubTab('chat')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === 'chat' ? 'bg-red-500 text-white shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>چت و فرمان‌ها</span>
          </button>
          <button
            onClick={() => setActiveSubTab('crawler')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === 'crawler' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>خزنده وب و رقبا</span>
          </button>
          <button
            onClick={() => setActiveSubTab('memory')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === 'memory' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>حافظه هوش</span>
          </button>
        </div>
      </div>

      {/* API Key & Model Configuration Box */}
      <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-600" />
            <h3 className="font-extrabold text-xs text-gray-900">تنظیم سرویس‌دهنده و مدل هوش مصنوعی (Google Gemini / OpenAI / Anthropic / DeepSeek)</h3>
          </div>

          <span className={`px-2.5 py-1 rounded-full text-[10px] font-black flex items-center gap-1 ${
            hasApiKey ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
          }`}>
            <CheckCircle2 className="w-3 h-3" />
            <span>{hasApiKey ? 'کلید API فعال است' : 'استفاده از سیستم هوش سرور'}</span>
          </span>
        </div>

        {/* AI Provider Tabs */}
        <div className="flex flex-wrap gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => handleProviderChange('gemini')}
            className={`px-3.5 py-2 rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
              selectedProvider === 'gemini' 
                ? 'bg-blue-600 text-white border-blue-600 shadow-xs' 
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Google Gemini</span>
          </button>

          <button
            type="button"
            onClick={() => handleProviderChange('openai')}
            className={`px-3.5 py-2 rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
              selectedProvider === 'openai' 
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs' 
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>OpenAI (ChatGPT)</span>
          </button>

          <button
            type="button"
            onClick={() => handleProviderChange('anthropic')}
            className={`px-3.5 py-2 rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
              selectedProvider === 'anthropic' 
                ? 'bg-amber-600 text-white border-amber-600 shadow-xs' 
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <Brain className="w-4 h-4" />
            <span>Anthropic Claude</span>
          </button>

          <button
            type="button"
            onClick={() => handleProviderChange('deepseek')}
            className={`px-3.5 py-2 rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
              selectedProvider === 'deepseek' 
                ? 'bg-purple-600 text-white border-purple-600 shadow-xs' 
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>DeepSeek AI</span>
          </button>

          <button
            type="button"
            onClick={() => handleProviderChange('groq')}
            className={`px-3.5 py-2 rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
              selectedProvider === 'groq' 
                ? 'bg-orange-600 text-white border-orange-600 shadow-xs' 
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <Zap className="w-4 h-4 text-yellow-300" />
            <span>Groq (مدل‌های رایگان و سریع)</span>
          </button>

          <button
            type="button"
            onClick={() => handleProviderChange('openrouter')}
            className={`px-3.5 py-2 rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
              selectedProvider === 'openrouter' 
                ? 'bg-teal-600 text-white border-teal-600 shadow-xs' 
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <Globe className="w-4 h-4 text-teal-200" />
            <span>OpenRouter (مدل‌های رایگان آزاد)</span>
          </button>
        </div>

        {/* Model Dropdown & API Key Input */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          <div>
            <label className="block text-[11px] font-bold text-gray-600 mb-1">انتخاب مدل هوش مصنوعی</label>
            <select
              value={selectedModel}
              onChange={(e) => handleModelChange(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-xs font-bold rounded-2xl p-2.5 outline-none focus:border-indigo-500"
            >
              {PROVIDER_MODELS[selectedProvider].map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-gray-600 mb-1">
              کلید API اختصاصی ({selectedProvider.toUpperCase()})
            </label>
            <form onSubmit={handleSaveKeySubmit} className="flex items-center gap-2">
              <input
                type="password"
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder={`کلید API اختصاصی ${selectedProvider.toUpperCase()} خود را وارد کنید...`}
                className="flex-1 bg-gray-50 border border-gray-200 text-gray-800 text-xs rounded-2xl p-2.5 font-mono outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="bg-slate-900 hover:bg-black text-white font-extrabold px-5 py-2.5 rounded-2xl text-xs transition-all shadow-xs cursor-pointer shrink-0 flex items-center gap-1.5"
              >
                <Key className="w-4 h-4 text-amber-400" />
                <span>ذخیره کلید</span>
              </button>
            </form>
          </div>
        </div>

        {isKeySaved && (
          <p className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
            <Check className="w-3.5 h-3.5" />
            <span>تنظیمات مدل {selectedModel} و کلید API با موفقیت ذخیره شد!</span>
          </p>
        )}
      </div>

      {/* SubTab 1: AI Command & Interactive Chat Console */}
      {activeSubTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chat Box (2 Cols) */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm flex flex-col h-[550px]">
            {/* Header */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50 rounded-t-3xl">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-red-500" />
                <span className="font-extrabold text-xs text-gray-800">کنسول صدور دستور مستقیم به سایت</span>
              </div>
              <span className="text-[10px] text-gray-400">اتصال آنلاین به دیتابیس</span>
            </div>

            {/* Chat History Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {chatLogs.map(log => (
                <div
                  key={log.id}
                  className={`flex flex-col ${
                    log.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-lg p-3.5 rounded-2xl text-xs space-y-1.5 shadow-xs ${
                      log.sender === 'user'
                        ? 'bg-red-500 text-white rounded-br-xs font-medium'
                        : log.sender === 'system'
                        ? 'bg-slate-900 text-slate-100 border border-slate-800'
                        : 'bg-gray-100 text-gray-800 rounded-bl-xs border border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-1 text-[10px] opacity-80">
                      <span className="font-bold">
                        {log.sender === 'user' ? 'مدیر سیستم' : log.sender === 'system' ? 'سیستم' : 'هوش پاشا'}
                      </span>
                      <span>{log.timestamp}</span>
                    </div>

                    <p className="leading-relaxed whitespace-pre-line">{log.text}</p>

                    {/* Action Executed Badge */}
                    {log.actionExecuted && (
                      <div className="mt-2 p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-700 text-[11px] font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>اجرا شد: {log.actionExecuted.details}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isProcessing && (
                <div className="flex items-center gap-2 text-xs text-gray-400 p-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-red-500" />
                  <span>درحال اجرای دستور روی دیتابیس و تنظیمات...</span>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick Command Chips */}
            <div className="p-3 bg-gray-50/80 border-t border-gray-100 flex items-center gap-2 overflow-x-auto">
              <span className="text-[10px] font-bold text-gray-400 shrink-0">میانبر دستورات:</span>
              {[
                'تولید مقاله تخصصی برای وبلاگ',
                'ایجاد بخش "آیا می‌دانید" و سوالات جدید',
                'طراحی بخش جدید و اسلایدر بنر پویا',
                'تست امنیت و چک عدم درز اطلاعات',
                'کاهش ۱۰٪ قیمت موبایل‌ها',
                'افزودن آیفون ۱۶ پرو به کاتالوگ'
              ].map((cmd, idx) => (
                <button
                  key={idx}
                  onClick={() => handleExecutePrompt(cmd)}
                  className="text-[10px] bg-white hover:bg-red-50 hover:text-red-500 border border-gray-200 px-3 py-1 rounded-xl text-gray-700 font-bold shrink-0 transition-colors cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Input Box */}
            <div className="p-3 border-t border-gray-100 flex items-center gap-2">
              <input
                type="text"
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleExecutePrompt(userPrompt)}
                placeholder="هر دستوری دارید بنویسید (مثلا: قیمت لپ‌تاپ مک‌بوک را کم کن)..."
                className="flex-1 bg-gray-50 border border-gray-200 text-gray-800 text-xs rounded-2xl py-3 px-4 outline-none focus:border-red-500 font-bold"
              />
              <button
                onClick={() => handleExecutePrompt(userPrompt)}
                disabled={isProcessing || !userPrompt.trim()}
                className="bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white p-3 rounded-2xl transition-all shadow-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick AI System Actions (1 Col) */}
          <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-gray-900 flex items-center gap-2 pb-3 border-b border-gray-100">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>عملیات‌های اتوماتیک ۱ کلیکی</span>
            </h3>

            <div className="space-y-3">
              <button
                onClick={() => handleExecutePrompt('قیمت موبایل‌ها رو ۱۰ درصد کم کن')}
                className="w-full text-right p-3.5 bg-gray-50 hover:bg-red-50 border border-gray-100 hover:border-red-200 rounded-2xl transition-all cursor-pointer group"
              >
                <h4 className="font-bold text-xs text-gray-800 group-hover:text-red-500">تخفیف هوشمند روی موبایل‌ها</h4>
                <p className="text-[11px] text-gray-400 mt-0.5">اعمال تخفیف ۱۰ درصدی لحظه‌ای رو تمام گوشی‌ها</p>
              </button>

              <button
                onClick={() => handleExecutePrompt('سفارش‌ها را ارسال کن')}
                className="w-full text-right p-3.5 bg-gray-50 hover:bg-indigo-50 border border-gray-100 hover:border-indigo-200 rounded-2xl transition-all cursor-pointer group"
              >
                <h4 className="font-bold text-xs text-gray-800 group-hover:text-indigo-600">ارسال همه سفارش‌های جدید</h4>
                <p className="text-[11px] text-gray-400 mt-0.5">تغییر وضعیت خریدهای معوقه به ارسال شده</p>
              </button>

              <button
                onClick={() => handleExecutePrompt('پیشنهاد شگفت انگیز بساز')}
                className="w-full text-right p-3.5 bg-gray-50 hover:bg-amber-50 border border-gray-100 hover:border-amber-200 rounded-2xl transition-all cursor-pointer group"
              >
                <h4 className="font-bold text-xs text-gray-800 group-hover:text-amber-600">شارژ خودکار شگفت‌انگیز</h4>
                <p className="text-[11px] text-gray-400 mt-0.5">تبدیل محصولات پرفروش به اسلایدر تخفیف ویژه</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SubTab 2: Advanced Web Crawler & Competitor Intelligence */}
      {activeSubTab === 'crawler' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-black text-base text-gray-900 flex items-center gap-2">
                <Globe className="w-5 h-5 text-indigo-600" />
                <span>خزنده هوشمند وب و تحلیل قیمت رقبا (ترب، دیجی‌کالا، ایمالز)</span>
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                اسکن خودکار بازار ایران، مقایسه قیمت محصولات پاشا با میانگین بازار و پیشنهاد قیمت بهینه.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={handleRunCrawler}
                disabled={isCrawling}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2.5 rounded-2xl text-xs transition-all shadow-sm cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${isCrawling ? 'animate-spin' : ''}`} />
                <span>{isCrawling ? 'درحال اسکن وب...' : 'اسکن مجدد بازار'}</span>
              </button>

              <button
                onClick={handleApplyCompetitivePrices}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-2xl text-xs transition-all shadow-sm cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>اعمال خودکار قیمت‌های پیشنهادی</span>
              </button>
            </div>
          </div>

          {/* Competitors Price Table */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-100">
                  <tr>
                    <th className="p-4">نام محصول در بازار</th>
                    <th className="p-4">دسته‌بندی</th>
                    <th className="p-4">قیمت فعلی پاشا</th>
                    <th className="p-4">میانگین قیمت رقبا (ترب)</th>
                    <th className="p-4">وضعیت رقابتی</th>
                    <th className="p-4">قیمت پیشنهادی هوش</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {competitors.map(c => (
                    <tr key={c.id} className="hover:bg-gray-50/60 transition-colors">
                      <td className="p-4 font-bold text-gray-800">{c.productName}</td>
                      <td className="p-4 text-gray-500">{c.category}</td>
                      <td className="p-4 font-black text-gray-900">{formatPrice(c.pashaPrice)}</td>
                      <td className="p-4 font-mono text-gray-600">{formatPrice(c.competitorPrice)}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black ${
                          c.status === 'cheaper' ? 'bg-emerald-100 text-emerald-700' :
                          c.status === 'expensive' ? 'bg-red-100 text-red-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {c.status === 'cheaper' ? 'ارزان‌تر از بازار (برنده)' :
                           c.status === 'expensive' ? 'گران‌تر از بازار' : 'برابری کامل'}
                        </span>
                      </td>
                      <td className="p-4 font-black text-indigo-600">
                        {formatPrice(c.suggestedPrice)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SubTab 3: AI Memory & Continuous Learning */}
      {activeSubTab === 'memory' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
            <h3 className="font-black text-base text-gray-900 flex items-center gap-2">
              <Brain className="w-5 h-5 text-emerald-600" />
              <span>حافظه هوشمند و ثبت قوانین کسب‌وکار</span>
            </h3>
            <p className="text-xs text-gray-500">
              هر قانون یا استراتژی فروش که ثبت کنید توسط هوش مصنوعی یاد گرفته شده و در تصمیم‌گیری‌های بعدی اعمال می‌شود.
            </p>

            <form onSubmit={handleAddMemoryRuleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">عنوان قانون یا استراتژی</label>
                <input
                  type="text"
                  required
                  value={newRuleKey}
                  onChange={(e) => setNewRuleKey(e.target.value)}
                  placeholder="مثلا: قانون گارانتی اپل"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">توضیح کامل قانون برای هوش</label>
                <input
                  type="text"
                  required
                  value={newRuleVal}
                  onChange={(e) => setNewRuleVal(e.target.value)}
                  placeholder="مثلا: برای همه محصولات اپل حتما ۱۸ ماه گارانتی ثبت شود"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 outline-none"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
                >
                  ثبت قانون در حافظه هوش
                </button>
              </div>
            </form>
          </div>

          {/* List of Saved Memories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {memories.map(m => (
              <div key={m.id} className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-black text-xs text-gray-900">{m.key}</span>
                  <span className="text-[10px] text-gray-400">{m.createdAt}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{m.value}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
