import React, { useState } from 'react';
import { Contact } from '../types';
import { Upload, UserPlus, Search, Trash2, FileSpreadsheet } from 'lucide-react';

interface ContactListProps {
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
}

const ContactList: React.FC<ContactListProps> = ({ contacts, setContacts }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    // Simulate parsing
    setTimeout(() => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        const lines = text.split('\n').filter(l => l.trim() !== '');
        // Fix: Explicitly treat the status literal as const to match Contact status type and avoid widening to string
        const newContacts: Contact[] = lines.slice(1).map((line, i) => {
          const [name, phone] = line.split(',');
          return {
            id: `imported-${Date.now()}-${i}`,
            name: name?.trim() || 'عميل مجهول',
            phone: phone?.trim() || '',
            status: 'pending' as const
          };
        }).filter(c => c.phone.length > 5);

        setContacts(prev => [...prev, ...newContacts]);
        setIsUploading(false);
      };
      reader.readAsText(file);
    }, 1000);
  };

  const deleteContact = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  const filteredContacts = contacts.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">إدارة جهات الاتصال</h2>
          <p className="text-gray-500">قم برفع ملف CSV أو إضافة أرقام يدوياً</p>
        </div>
        
        <div className="flex gap-3">
          <label className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl cursor-pointer hover:bg-green-700 transition-colors">
            <Upload size={18} />
            <span>رفع ملف CSV</span>
            <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
          </label>
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-50 transition-colors">
            <UserPlus size={18} />
            <span>إضافة رقم</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <Search className="text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="البحث عن اسم أو رقم هاتف..."
            className="flex-1 outline-none text-sm text-gray-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-medium">
              <tr>
                <th className="px-6 py-4">الاسم</th>
                <th className="px-6 py-4">رقم الهاتف</th>
                <th className="px-6 py-4">الحالة</th>
                <th className="px-6 py-4">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredContacts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                    <FileSpreadsheet className="mx-auto mb-3 opacity-20" size={48} />
                    <p>لا توجد جهات اتصال لعرضها</p>
                  </td>
                </tr>
              ) : (
                filteredContacts.map((contact) => (
                  <tr key={contact.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-800">{contact.name}</td>
                    <td className="px-6 py-4 text-gray-600" dir="ltr">{contact.phone}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        contact.status === 'sent' ? 'bg-green-100 text-green-700' :
                        contact.status === 'failed' ? 'bg-red-100 text-red-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {contact.status === 'sent' ? 'تم الإرسال' : 
                         contact.status === 'failed' ? 'فشل' : 'في الانتظار'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => deleteContact(contact.id)}
                        className="text-red-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 bg-gray-50 text-xs text-gray-500">
          إجمالي المسجلين: {filteredContacts.length} من أصل {contacts.length}
        </div>
      </div>
    </div>
  );
};

export default ContactList;