
import React from 'react';
import { CampaignStats } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { TrendingUp, CheckCircle, XCircle, Clock, ShieldCheck, Zap } from 'lucide-react';

interface DashboardProps {
  stats: CampaignStats;
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const chartData = [
    { name: 'تم الإرسال', value: stats.sent, color: '#22c55e' },
    { name: 'فشل', value: stats.failed, color: '#ef4444' },
    { name: 'قيد الانتظار', value: stats.pending, color: '#eab308' },
  ];

  const safetyData = [
    { name: 'أمان', value: 85, color: '#22c55e' },
    { name: 'مخاطرة', value: 15, color: '#f1f5f9' },
  ];

  const StatCard = ({ title, value, icon: Icon, colorClass, bgColor }: any) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-transform hover:scale-[1.02]">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        </div>
        <div className={`${bgColor} ${colorClass} p-3 rounded-xl`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">مركز التحكم</h2>
          <p className="text-gray-500">أتمتة وحماية حسابك في مكان واحد</p>
        </div>
        <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-xl text-xs font-bold">
          <ShieldCheck size={16} />
          حالة النظام: آمن
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="إجمالي الأرقام" value={stats.total} icon={TrendingUp} colorClass="text-blue-600" bgColor="bg-blue-50" />
        <StatCard title="تم بنجاح" value={stats.sent} icon={CheckCircle} colorClass="text-green-600" bgColor="bg-green-50" />
        <StatCard title="رسائل فشلت" value={stats.failed} icon={XCircle} colorClass="text-red-600" bgColor="bg-red-50" />
        <StatCard title="في الانتظار" value={stats.pending} icon={Clock} colorClass="text-yellow-600" bgColor="bg-yellow-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
            <TrendingUp size={20} className="text-blue-500" />
            تحليل أداء الحملات
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center items-center">
          <h3 className="text-lg font-bold text-gray-800 mb-2">مؤشر الأمان</h3>
          <p className="text-xs text-gray-400 mb-6">درجة حماية حسابك من الحظر</p>
          <div className="relative w-full h-[200px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={safetyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  startAngle={180}
                  endAngle={0}
                >
                  {safetyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <span className="text-3xl font-bold text-green-600">85%</span>
              <span className="text-[10px] text-gray-400 font-medium">ممتاز</span>
            </div>
          </div>
          <div className="mt-4 space-y-2 w-full">
             <div className="flex items-center justify-between text-xs bg-gray-50 p-2 rounded-lg">
                <span className="text-gray-500">الفواصل الزمنية</span>
                <span className="text-green-600 font-bold">مثالية</span>
             </div>
             <div className="flex items-center justify-between text-xs bg-gray-50 p-2 rounded-lg">
                <span className="text-gray-500">تنوع المحتوى</span>
                <span className="text-yellow-600 font-bold">متوسط</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
