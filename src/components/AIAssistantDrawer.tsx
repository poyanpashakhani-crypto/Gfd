import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Sparkles, ShoppingCart, ArrowLeft, RefreshCw, MessageSquare } from 'lucide-react';
import { Product, AIChatMessage } from '../types';
import { formatPrice, toPersianDigits } from '../utils/persian';

interface AIAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const AIAssistantDrawer: React.FC<AIAssistantDrawerProps> = ({
  isOpen,
  onClose,
  products,
  onAddToCart,
  onSelectProduct
}) => {
  if (!isOpen) return null;

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: 'سلام! من «پاشا بات»، دستیار هوشمند خرید شما هستم. چه نوع کالایی مد نظرتونه؟ بودجه یا کاربرد مورد نظرتون رو بفرمایید تا بهترین پیشنهادها رو تقدیم کنم.',
      suggestedProducts: products.slice(0, 2),
      timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (userText: string) => {
    const text = userText.trim();
    if (!text) return;

    const userMsg: AIChatMessage = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      // Smart matching logic over products
      const queryLower = text.toLowerCase();
      let matched = products.filter(p =>
        p.title.toLowerCase().includes(queryLower) ||
        p.category.toLowerCase().includes(queryLower) ||
        p.brand.toLowerCase().includes(queryLower) ||
        p.description.toLowerCase().includes(queryLower)
      );

      // If budget specified or no direct match, return top recommended products
      if (matched.length === 0) {
        matched = products.slice(0, 3);
      }

      let replyText = `بر اساس درخواست شما، این محصولات بهترین گزینه‌های موجود در انبار پاشا هستند:`;
      if (queryLower.includes('ارزان') || queryLower.includes('قیمت مناسب')) {
        matched = [...matched].sort((a, b) => a.price - b.price);
        replyText = `محصولات اقتصادی و باکیفیت متناسب با درخواست شما:`;
      } else if (queryLower.includes('گیمینگ') || queryLower.includes('لپ تاپ')) {
        replyText = `بهترین سیستم‌ها و لپ‌تاپ‌های پیشنهادی پاشا بات:`;
      }

      const aiReply: AIChatMessage = {
        id: 'ai-' + Date.now(),
        sender: 'assistant',
        text: replyText,
        suggestedProducts: matched.slice(0, 3),
        timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiReply]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity cursor-pointer" 
      />
      
      {/* Drawer Panel - Fixed to right side in RTL */}
      <div className="fixed top-0 bottom-0 right-0 w-full max-w-md bg-white z-[10000] shadow-2xl flex flex-col justify-between transition-transform duration-300">
        {/* Drawer Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-red-500 text-white rounded-xl flex items-center justify-center shadow-md">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-xs flex items-center gap-1.5">
                <span>پاشا بات - مشاور هوشمند خرید</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </h3>
              <p className="text-[10px] text-slate-400">پاسخ‌دهی هوشمند بر اساس انبار و قیمت‌ها</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Suggested Quick Prompts */}
        <div className="p-2 bg-slate-100 flex items-center gap-1.5 overflow-x-auto text-[11px] border-b border-gray-200">
          <button
            onClick={() => handleSend('گوشی گیمینگ تا ۳۰ میلیون تومان')}
            className="bg-white hover:bg-red-50 text-gray-800 hover:text-digi-red px-2.5 py-1 rounded-full border border-gray-200 shrink-0 cursor-pointer font-bold transition-all"
          >
            📱 گوشی گیمینگ تا ۳۰ میلیون
          </button>
          <button
            onClick={() => handleSend('لپ تاپ ایسوس با گارانتی')}
            className="bg-white hover:bg-red-50 text-gray-800 hover:text-digi-red px-2.5 py-1 rounded-full border border-gray-200 shrink-0 cursor-pointer font-bold transition-all"
          >
            💻 لپ‌تاپ ایسوس
          </button>
          <button
            onClick={() => handleSend('ارزان‌ترین هندزفری بی سیم')}
            className="bg-white hover:bg-red-50 text-gray-800 hover:text-digi-red px-2.5 py-1 rounded-full border border-gray-200 shrink-0 cursor-pointer font-bold transition-all"
          >
            🎧 هندزفری اقتصادی
          </button>
        </div>

        {/* Chat Messages List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-start' : 'items-end'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-digi-red text-white rounded-tr-none shadow-md'
                    : 'bg-gray-100 text-gray-900 rounded-tl-none border border-gray-200'
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>

                {msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
                  <div className="mt-3 space-y-2 border-t border-gray-200/80 pt-2">
                    {msg.suggestedProducts.map(prod => (
                      <div
                        key={prod.id}
                        className="bg-white p-2 rounded-xl border border-gray-200 flex items-center justify-between gap-2 shadow-xs"
                      >
                        <div
                          onClick={() => {
                            onSelectProduct(prod);
                            onClose();
                          }}
                          className="flex items-center gap-2 cursor-pointer flex-1"
                        >
                          <img src={prod.image} alt="" className="w-10 h-10 object-contain rounded-lg" />
                          <div>
                            <p className="font-bold text-[11px] text-gray-900 line-clamp-1">{prod.title}</p>
                            <span className="text-[11px] font-black text-digi-red">{formatPrice(prod.price)}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => onAddToCart(prod)}
                          className="p-1.5 bg-digi-red hover:bg-red-600 text-white rounded-lg transition-colors cursor-pointer"
                          title="افزودن سریع به سبد"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <span className="text-[9px] opacity-70 block mt-1 text-left">{msg.timestamp}</span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-gray-400 font-bold bg-gray-50 p-2.5 rounded-xl max-w-xs">
              <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
              <span>پاشا بات در حال آنالیز محصولات...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-gray-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="سوالم از دستیار هوشمند پاشا..."
              className="flex-1 bg-gray-100 border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-digi-red"
            />
            <button
              type="submit"
              className="bg-slate-900 hover:bg-black text-white p-2.5 rounded-xl transition-all cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4 rotate-180" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
