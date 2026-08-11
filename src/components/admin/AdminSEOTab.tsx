import React, { useState } from 'react';
import { 
  Globe, 
  Code2, 
  Copy, 
  Check, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  Search,
  Plus,
  BookOpen,
  HelpCircle,
  Newspaper,
  Tag,
  Layers,
  ArrowRight,
  Trash2
} from 'lucide-react';
import { Product, Article, DidYouKnowItem, ProgrammaticPage } from '../../types';
import { INITIAL_ARTICLES } from '../../data/articles';
import { INITIAL_DID_YOU_KNOW } from '../../data/didYouKnow';
import { INITIAL_LANDING_PAGES } from '../../data/landingPages';

interface AdminSEOTabProps {
  products: Product[];
}

export const AdminSEOTab: React.FC<AdminSEOTabProps> = ({ products }) => {
  const [siteTitle, setSiteTitle] = useState('فروشگاه اینترنتی پاشا | مرجع تخصصی کالای دیجیتال');
  const [siteDescription, setSiteDescription] = useState('خرید جدیدترین گوشی‌های موبایل، لپ‌تاپ، لوازم جانبی و کالای دیجیتال با تضمین بهترین قیمت در فروشگاه پاشا.');
  
  // Management state
  const [activeSubTab, setActiveSubTab] = useState<'programmatic' | 'articles' | 'faqs'>('programmatic');
  const [landingPages, setLandingPages] = useState<ProgrammaticPage[]>(INITIAL_LANDING_PAGES);
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [faqs, setFaqs] = useState<DidYouKnowItem[]>(INITIAL_DID_YOU_KNOW);

  // New Programmatic Page Form
  const [newKeyword, setNewKeyword] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newH1, setNewH1] = useState('');
  const [newMetaDesc, setNewMetaDesc] = useState('');
  const [newIntro, setNewIntro] = useState('');
  const [newBuyingGuide, setNewBuyingGuide] = useState('');
  const [newCategory, setNewCategory] = useState('موبایل و کالای دیجیتال');

  // New Article Form
  const [artTitle, setArtTitle] = useState('');
  const [artSlug, setArtSlug] = useState('');
  const [artSummary, setArtSummary] = useState('');
  const [artContent, setArtContent] = useState('');
  const [artCategory, setArtCategory] = useState('موبایل و کالای دیجیتال');

  // New FAQ Form
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqSlug, setFaqSlug] = useState('');
  const [faqShortAns, setFaqShortAns] = useState('');
  const [faqFullText, setFaqFullText] = useState('');
  const [faqKeywords, setFaqKeywords] = useState('');

  const [copiedSitemap, setCopiedSitemap] = useState(false);

  const handleCreateProgrammaticPage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyword.trim() || !newSlug.trim()) return;

    const page: ProgrammaticPage = {
      id: `lp-${Date.now()}`,
      slug: newSlug.trim().toLowerCase().replace(/\s+/g, '-'),
      targetKeyword: newKeyword.trim(),
      h1Title: newH1.trim() || newKeyword.trim(),
      metaDescription: newMetaDesc.trim() || newIntro.slice(0, 150),
      introContent: newIntro.trim(),
      buyingGuide: newBuyingGuide.trim(),
      categoryFilter: newCategory
    };

    setLandingPages([page, ...landingPages]);
    setNewKeyword('');
    setNewSlug('');
    setNewH1('');
    setNewMetaDesc('');
    setNewIntro('');
    setNewBuyingGuide('');
    alert('صفحه سئوی هدفمند جدید با موفقیت ایجاد شد! اکنون در مسیر #topic/' + page.slug + ' در دسترس است.');
  };

  const handleCreateArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim()) return;

    const newArt: Article = {
      id: `art-${Date.now()}`,
      slug: artSlug.trim() || artTitle.trim().toLowerCase().replace(/\s+/g, '-'),
      title: artTitle.trim(),
      summary: artSummary.trim(),
      content: artContent.trim(),
      category: artCategory,
      author: {
        name: 'مدیریت محتوای پاشا',
        role: 'تیم تخصصی تکنولوژی',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
      },
      publishedAt: 'امروز',
      readTime: '۵ دقیقه',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
      tags: ['تکنولوژی', 'راهنمای خرید', 'پاشا'],
      viewsCount: 100
    };

    setArticles([newArt, ...articles]);
    setArtTitle('');
    setArtSlug('');
    setArtSummary('');
    setArtContent('');
    alert('مقاله جدید مجله با موفقیت منتشر شد!');
  };

  const handleCreateFAQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQuestion.trim()) return;

    const newFaqItem: DidYouKnowItem = {
      id: `dyk-${Date.now()}`,
      slug: faqSlug.trim() || faqQuestion.trim().toLowerCase().replace(/\s+/g, '-'),
      question: faqQuestion.trim(),
      shortAnswer: faqShortAns.trim(),
      fullContent: faqFullText.trim(),
      category: 'دانستنی‌های عمومی',
      keywords: faqKeywords.split(',').map(k => k.trim()).filter(Boolean)
    };

    setFaqs([newFaqItem, ...faqs]);
    setFaqQuestion('');
    setFaqSlug('');
    setFaqShortAns('');
    setFaqFullText('');
    setFaqKeywords('');
    alert('سوال متداول جدید افزود شد!');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-700 via-teal-800 to-slate-900 text-white rounded-3xl p-6 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center font-black shrink-0">
            <Globe className="w-6 h-6 text-emerald-300" />
          </div>
          <div>
            <h2 className="font-black text-lg">پنل برنامه‌ریزی سئوی انبوه (Programmatic SEO & Content Manager)</h2>
            <p className="text-xs text-emerald-100">تولید لندینگ‌های هدفمند کلمات کلیدی، تولید مقالات و تولید کدهای اسکیما</p>
          </div>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl font-black text-xs border border-white/20">
          تعداد کل صفحات ایندکس شده: {10 + landingPages.length + articles.length + faqs.length + products.length} 🚀
        </div>
      </div>

      {/* Sub Tabs Selector */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveSubTab('programmatic')}
          className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'programmatic' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>لندینگ‌های کلمات کلیدی ({landingPages.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('articles')}
          className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'articles' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Newspaper className="w-4 h-4" />
          <span>مقالات مجله پاشا ({articles.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('faqs')}
          className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'faqs' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>دانستنی‌ها و پرسش‌ها ({faqs.length})</span>
        </button>
      </div>

      {/* Sub Tab 1: Programmatic Landing Page Generator */}
      {activeSubTab === 'programmatic' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form Create */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-600" />
              <span>ساخت لندینگ پیج هدفمند جدید (Programmatic Landing)</span>
            </h3>

            <form onSubmit={handleCreateProgrammaticPage} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">کلمه کلیدی هدف (Target Keyword):</label>
                <input
                  type="text"
                  required
                  placeholder="مثلاً: بهترین گوشی تا ۵۰ میلیون"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">نام اسلاگ در آدرس (Slug):</label>
                <input
                  type="text"
                  required
                  placeholder="best-phones-under-50m"
                  value={newSlug}
                  onChange={(e) => setNewSlug(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-mono dir-ltr outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">عنوان H1 اصلی صفحه:</label>
                <input
                  type="text"
                  placeholder="راهنمای جامع خرید بهترین گوشی تا ۵۰ میلیون تومان"
                  value={newH1}
                  onChange={(e) => setNewH1(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">مقدمه و توضیحات ابتدای صفحه:</label>
                <textarea
                  rows={2}
                  placeholder="توضیحات معرفی محصولات این دسته..."
                  value={newIntro}
                  onChange={(e) => setNewIntro(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">متن راهنمای خرید تخصصی:</label>
                <textarea
                  rows={3}
                  placeholder="نکات مهم قبل از خرید..."
                  value={newBuyingGuide}
                  onChange={(e) => setNewBuyingGuide(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl transition-colors cursor-pointer"
              >
                انتشار لندینگ پیج سئو
              </button>
            </form>
          </div>

          {/* List Existing Landing Pages */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-3">
              لندینگ پیج‌های فعال کلمات کلیدی
            </h3>

            <div className="space-y-3">
              {landingPages.map((lp) => (
                <div key={lp.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-4 text-xs">
                  <div>
                    <span className="font-extrabold text-slate-900 block text-sm">{lp.targetKeyword}</span>
                    <span className="font-mono text-emerald-700 text-[11px] block mt-0.5">#topic/{lp.slug}</span>
                    <p className="text-slate-500 text-[11px] line-clamp-1 mt-1">{lp.h1Title}</p>
                  </div>

                  <a
                    href={`#topic/${lp.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-emerald-100 hover:bg-emerald-600 hover:text-white text-emerald-800 text-[11px] font-extrabold py-1.5 px-3 rounded-xl transition-colors shrink-0"
                  >
                    مشاهده لندینگ ←
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sub Tab 2: Articles Manager */}
      {activeSubTab === 'articles' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-3">
              افزودن مقاله جدید به مجله
            </h3>

            <form onSubmit={handleCreateArticle} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">عنوان مقاله:</label>
                <input
                  type="text"
                  required
                  placeholder="عنوان جنجالی یا کاربردی"
                  value={artTitle}
                  onChange={(e) => setArtTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">خلاصه کوتاه:</label>
                <textarea
                  rows={2}
                  value={artSummary}
                  onChange={(e) => setArtSummary(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">متن اصلی مقاله:</label>
                <textarea
                  rows={4}
                  value={artContent}
                  onChange={(e) => setArtContent(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl transition-colors cursor-pointer"
              >
                انتشار مقاله در مجله پاشا
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-3">
              لیست مقالات منتشر شده
            </h3>

            <div className="space-y-3">
              {articles.map((art) => (
                <div key={art.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-4 text-xs">
                  <div>
                    <span className="font-extrabold text-slate-900 block text-sm">{art.title}</span>
                    <span className="text-slate-500 text-[11px] block mt-0.5">{art.publishedAt} • {art.category}</span>
                  </div>

                  <a
                    href={`#blog/${art.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-emerald-100 hover:bg-emerald-600 hover:text-white text-emerald-800 text-[11px] font-extrabold py-1.5 px-3 rounded-xl transition-colors shrink-0"
                  >
                    مشاهده ←
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sub Tab 3: FAQs Manager */}
      {activeSubTab === 'faqs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-3">
              افزودن پرسش و پاسخ جدید
            </h3>

            <form onSubmit={handleCreateFAQ} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">سوال کاربر:</label>
                <input
                  type="text"
                  required
                  placeholder="آیا..."
                  value={faqQuestion}
                  onChange={(e) => setFaqQuestion(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">پاسخ کوتاه کلیدی:</label>
                <input
                  type="text"
                  placeholder="پاسخ صریح و کوتاه"
                  value={faqShortAns}
                  onChange={(e) => setFaqShortAns(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">توضیح تکمیلی:</label>
                <textarea
                  rows={3}
                  value={faqFullText}
                  onChange={(e) => setFaqFullText(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-xl transition-colors cursor-pointer"
              >
                ذخیره سوال متداول
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-100 pb-3">
              لیست سوالات متداول فعلی
            </h3>

            <div className="space-y-3">
              {faqs.map((item) => (
                <div key={item.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
                  <span className="font-extrabold text-slate-900 block text-sm mb-1">{item.question}</span>
                  <p className="text-slate-600 text-[11px]">{item.shortAnswer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
