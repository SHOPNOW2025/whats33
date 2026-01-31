
import React from 'react';
import { View } from '../types';
import { 
  LayoutDashboard, 
  Users, 
  Send, 
  Settings, 
  Sparkles,
  MessageSquare
} from 'lucide-react';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: View.DASHBOARD, label: 'لوحة التحكم', icon: LayoutDashboard },
    { id: View.CONTACTS, label: 'جهات الاتصال', icon: Users },
    { id: View.AI_WRITER, label: 'كاتب الذكاء الاصطناعي', icon: Sparkles },
    { id: View.MESSAGING, label: 'بدء الإرسال', icon: Send },
    { id: View.SETTINGS, label: 'الإعدادات', icon: Settings },
  ];

  return (
    <div className="w-64 bg-white border-l border-gray-200 h-screen flex flex-col sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-green-500 p-2 rounded-lg text-white">
          <MessageSquare size={24} />
        </div>
        <h1 className="text-xl font-bold text-gray-800">WhatsBlast</h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              currentView === item.id 
              ? 'bg-green-50 text-green-600 font-bold' 
              : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
            }`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="bg-gray-50 rounded-xl p-4">
          <p className="text-xs text-gray-400 mb-1">الإصدار الاحترافي</p>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">V 2.1.0</span>
            <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full">نشط</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
