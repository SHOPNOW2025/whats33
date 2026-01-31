
import React, { useState, useEffect, useRef } from 'react';
import { Contact, CampaignConfig } from '../types';
import { 
  Play, 
  Pause, 
  Square, 
  AlertCircle, 
  ExternalLink, 
  Timer, 
  ShieldCheck, 
  Terminal,
  Activity
} from 'lucide-react';

interface MessengerProps {
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
}

const Messenger: React.FC<MessengerProps> = ({ contacts, setContacts }) => {
  const [message, setMessage] = useState('');
  const [config, setConfig] = useState<CampaignConfig>({
    minDelay: 10,
    maxDelay: 30,
    safeMode: true,
    messageTemplate: ''
  });
  
  const [isSending, setIsSending] = useState(false);
  const [logs, setLogs] = useState<{time: string, msg: string, type: 'info' | 'success' | 'error'}[]>([]);
  const [currentContactIndex, setCurrentContactIndex] = useState<number>(-1);
  const timerRef = useRef<any>(null);

  const pendingContacts = contacts.filter(c => c.status === 'pending');
  const sentCount = contacts.filter(c => c.status === 'sent').length;

  const addLog = (msg: string, type: 'info' | 'success' | 'error' = 'info') => {
    const time = new Date().toLocaleTimeString('ar-EG');
    setLogs(prev => [{ time, msg, type }, ...prev].slice(0, 50));
  };

  const startSending = () => {
    if (!message) {
      addLog('خطأ: لم يتم تحديد نص الرسالة', 'error');
      return;
    }
    if (pendingContacts.length === 0) {
      addLog('خطأ: لا توجد جهات اتصال في قائمة الانتظار', 'error');
      return;
    }
    
    setIsSending(true);
    addLog('بدء الحملة التلقائية...', 'info');
    processNext(0);
  };

  const processNext = (index: number) => {
    if (index >= pendingContacts.length) {
      setIsSending(false);
      addLog('تم الانتهاء من جميع الرسائل بنجاح!', 'success');
      return;
    }

    const contact = pendingContacts[index];
    setCurrentContactIndex(index);
    
    addLog(`جاري تجهيز الرسالة لـ: ${contact.name}`, 'info');

    // Update status to sending
    setContacts(prev => prev.map(c => c.id === contact.id ? { ...c, status: 'sending' } : c));

    // Calculate actual delay
    const actualDelay = config.safeMode 
      ? Math.floor(Math.random() * (config.maxDelay - config.minDelay + 1)) + config.minDelay
      : config.minDelay;

    // Automate Tab Opening
    const finalMsg = message.replace('{الاسم}', contact.name);
    const waUrl = `https://web.whatsapp.com/send?phone=${contact.phone}&text=${encodeURIComponent(finalMsg)}`;
    
    const win = window.open(waUrl, '_blank');
    
    addLog(`تم فتح نافذة الإرسال لـ ${contact.phone}. الانتظار لمدة ${actualDelay} ثانية...`, 'success');

    timerRef.current = setTimeout(() => {
      // Mark as sent
      setContacts(prev => prev.map(c => c.id === contact.id ? { ...c, status: 'sent', lastSent: new Date().toISOString() } : c));
      
      // Move to next
      processNext(index + 1);
    }, actualDelay * 1000);
  };

  const stopSending = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsSending(false);
    setCurrentContactIndex(-1);
    addLog('تم إيقاف الحملة يدوياً.', 'error');
  };

  const progress = contacts.length > 0 ? (sentCount / contacts.length) * 100 : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
      {/* Configuration Section */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Activity size={20} className="text-green-500" />
              إعدادات الحملة الذكية
            </h3>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${config.safeMode ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              <ShieldCheck size={14} />
              {config.safeMode ? 'الوضع الآمن نشط' : 'الوضع السريع (خطر)'}
            </div>
          </div>

          <textarea 
            className="w-full h-48 p-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-100 transition-all resize-none text-sm mb-6"
            placeholder="اكتب رسالتك هنا... استخدم {الاسم} للتخصيص"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={isSending}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 flex items-center gap-2">
                  <Timer size={16} /> الفاصل الزمني (الأدنى):
                </span>
                <input 
                  type="number" 
                  className="w-16 p-2 bg-gray-50 border border-gray-200 rounded-lg text-center"
                  value={config.minDelay}
                  onChange={(e) => setConfig({...config, minDelay: parseInt(e.target.value)})}
                  disabled={isSending}
                />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 flex items-center gap-2">
                  <Timer size={16} /> الفاصل الزمني (الأقصى):
                </span>
                <input 
                  type="number" 
                  className="w-16 p-2 bg-gray-50 border border-gray-200 rounded-lg text-center"
                  value={config.maxDelay}
                  onChange={(e) => setConfig({...config, maxDelay: parseInt(e.target.value)})}
                  disabled={isSending}
                />
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={config.safeMode} 
                  onChange={(e) => setConfig({...config, safeMode: e.target.checked})}
                  className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                  disabled={isSending}
                />
                <span className="text-sm font-medium text-gray-700">تفعيل نظام الحماية من الحظر</span>
              </label>
              <p className="text-[10px] text-gray-400">
                يقوم هذا الوضع بإضافة تأخيرات عشوائية بين الرسائل لمحاكاة السلوك البشري الطبيعي.
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          {!isSending ? (
            <button 
              onClick={startSending}
              className="flex-1 bg-green-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-all shadow-lg shadow-green-200"
            >
              <Play size={20} />
              إطلاق الحملة الآن
            </button>
          ) : (
            <>
              <button 
                className="flex-1 bg-yellow-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
              >
                <Pause size={20} />
                إيقاف مؤقت
              </button>
              <button 
                onClick={stopSending}
                className="flex-1 bg-red-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
              >
                <Square size={20} />
                إنهاء الحملة
              </button>
            </>
          )}
        </div>
      </div>

      {/* Logs & Status Section */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Terminal size={16} className="text-blue-500" />
            سجل العمليات المباشر
          </h3>
          <div className="bg-gray-900 rounded-xl p-4 h-64 overflow-y-auto font-mono text-[10px] space-y-2">
            {logs.length === 0 ? (
              <p className="text-gray-600 italic">بانتظار بدء العمليات...</p>
            ) : (
              logs.map((log, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-gray-500">[{log.time}]</span>
                  <span className={
                    log.type === 'error' ? 'text-red-400' : 
                    log.type === 'success' ? 'text-green-400' : 'text-blue-300'
                  }>
                    {log.msg}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-bold text-gray-800 mb-4">إحصائيات فورية</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500">التقدم</span>
                <span className="text-green-600 font-bold">{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-green-500 h-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-blue-50 rounded-lg text-center">
                <p className="text-[10px] text-blue-600 mb-1">المتبقي</p>
                <p className="text-lg font-bold text-blue-700">{pendingContacts.length}</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg text-center">
                <p className="text-[10px] text-green-600 mb-1">المنفذ</p>
                <p className="text-lg font-bold text-green-700">{sentCount}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messenger;
