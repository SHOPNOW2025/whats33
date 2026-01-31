
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ContactList from './components/ContactList';
import Messenger from './components/Messenger';
import AIWriter from './components/AIWriter';
import { View, Contact, CampaignStats } from './types';
import { Bell, Search, User, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [contacts, setContacts] = useState<Contact[]>([]);
  
  // Persistent Storage Simulation
  useEffect(() => {
    const saved = localStorage.getItem('whatsblast_contacts');
    if (saved) setContacts(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('whatsblast_contacts', JSON.stringify(contacts));
  }, [contacts]);

  const stats: CampaignStats = {
    total: contacts.length,
    sent: contacts.filter(c => c.status === 'sent').length,
    failed: contacts.filter(c => c.status === 'failed').length,
    pending: contacts.filter(c => c.status === 'pending').length,
  };

  const renderContent = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard stats={stats} />;
      case View.CONTACTS:
        return <ContactList contacts={contacts} setContacts={setContacts} />;
      case View.MESSAGING:
        return <Messenger contacts={contacts} setContacts={setContacts} />;
      case View.AI_WRITER:
        return <AIWriter />;
      default:
        return <Dashboard stats={stats} />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 bg-gray-50 flex flex-col">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-6 flex-1">
             <div className="relative w-96 hidden md:block">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="ابحث عن ميزة أو إعداد..."
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2.5 pr-11 pl-4 text-sm focus:bg-white focus:ring-2 focus:ring-green-50 transition-all outline-none"
                />
             </div>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="https://web.whatsapp.com" 
              target="_blank" 
              className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-100 transition-all border border-green-100"
            >
              <ExternalLink size={16} />
              <span>فتح واتساب ويب</span>
            </a>
            
            <button className="p-2.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="h-8 w-px bg-gray-100 mx-2" />
            
            <div className="flex items-center gap-3">
              <div className="text-left hidden sm:block">
                <p className="text-sm font-bold text-gray-800 leading-none">أدمن النظام</p>
                <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">Premium Access</p>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500 border border-gray-200">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="p-8 max-w-7xl mx-auto w-full">
          {renderContent()}
        </div>

        {/* Footer */}
        <footer className="mt-auto p-8 border-t border-gray-100 text-center text-xs text-gray-400 flex justify-between items-center">
          <p>© 2024 WhatsBlast Pro - جميع الحقوق محفوظة</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-green-600 transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-green-600 transition-colors">الدعم الفني</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
