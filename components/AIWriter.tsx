
import React, { useState } from 'react';
import { generateMarketingMessage } from '../services/geminiService';
import { Sparkles, Copy, RefreshCw, Send } from 'lucide-react';

const AIWriter: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    const msg = await generateMarketingMessage(prompt);
    setResult(msg);
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    alert('تم نسخ النص بنجاح!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-purple-100 text-purple-600 p-3 rounded-2xl">
          <Sparkles size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">كاتب المحتوى الذكي</h2>
          <p className="text-gray-500">دع الذكاء الاصطناعي يكتب لك رسائل تسويقية لا تُقاوم</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">وصف حملتك الإعلانية</label>
            <textarea 
              className="w-full h-40 p-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-200 transition-all resize-none text-sm"
              placeholder="مثال: عرض لمتجر عطور، خصم 50% بمناسبة اليوم الوطني، شحن مجاني..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button 
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className="w-full mt-4 bg-purple-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-purple-700 disabled:opacity-50 transition-all"
            >
              {loading ? <RefreshCw className="animate-spin" size={20} /> : <Sparkles size={20} />}
              توليد الرسالة التسويقية
            </button>
          </div>

          <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 text-purple-700 text-sm">
            <h4 className="font-bold mb-2 flex items-center gap-2">
              <span className="bg-purple-600 w-1.5 h-6 rounded-full inline-block" />
              كيف يعمل؟
            </h4>
            <p className="leading-relaxed">
              يقوم نموذج Gemini المتطور بتحليل وصف منتجك أو عرضك وصياغته بطريقة تناسب واتساب، مع إضافة عبارات محفزة للشراء ورموز تعبيرية مناسبة.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-800">النتيجة المقترحة</h3>
            {result && (
              <button 
                onClick={copyToClipboard}
                className="text-gray-400 hover:text-purple-600 transition-colors p-2 hover:bg-purple-50 rounded-lg"
              >
                <Copy size={20} />
              </button>
            )}
          </div>
          
          <div className="flex-1 bg-gray-50 rounded-xl p-4 border border-dashed border-gray-300 relative">
            {!result && !loading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-300">
                <Send size={40} className="mb-2 opacity-10" />
                <p>ستظهر الرسالة المولدة هنا</p>
              </div>
            )}
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-80 rounded-xl">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-75" />
                  <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-150" />
                  <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-300" />
                </div>
              </div>
            )}
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed text-sm">
              {result}
            </p>
          </div>

          {result && (
            <button className="mt-4 border border-purple-200 text-purple-600 py-3 rounded-xl font-medium hover:bg-purple-50 transition-all">
              استخدام في الحملة الحالية
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIWriter;
