
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  TrendingUp, Eye, BarChart2, CheckCircle, Award
} from 'lucide-react';

const KPICard = ({ title, value, sub, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-3xl luxury-shadow border border-slate-100 flex items-start justify-between">
    <div>
      <p className="text-slate-500 text-sm font-bold mb-1">{title}</p>
      <h4 className="text-3xl font-black text-slate-900">{value}</h4>
      <p className="text-xs text-teal-600 mt-2 font-black">{sub}</p>
    </div>
    <div className={`p-4 rounded-2xl ${color}`}>
      <Icon size={28} />
    </div>
  </div>
);

const SEODashboard = () => {
  const mockHistory = [
    { name: 'فروردین', visits: 4500 },
    { name: 'اردیبهشت', visits: 5200 },
    { name: 'خرداد', visits: 6100 },
    { name: 'تیر', visits: 7800 },
    { name: 'مرداد', visits: 8500 },
    { name: 'شهریور', visits: 9200 },
    { name: 'مهر', visits: 10500 },
    { name: 'آبان', visits: 12500 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black mb-2">داشبورد رشد مرکز</h1>
          <p className="text-slate-500 font-bold">گزارش بازدید و رتبه سایت نگین آزادی</p>
        </div>
        <div className="bg-teal-50 text-teal-700 px-6 py-3 rounded-2xl font-black flex items-center gap-2">
          <Award size={20} /> رتبه فعلی گوگل: ۱
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <KPICard title="بازدید کل ماه" value="۱۲,۵۰۰" sub="+۱۵٪ رشد" icon={Eye} color="bg-blue-50 text-blue-600" />
        <KPICard title="رتبه میانگین" value="۱.۲" sub="بهبود ۰.۵ پله‌ای" icon={BarChart2} color="bg-teal-50 text-teal-600" />
        <KPICard title="نرخ رشد سالانه" value="۸۵٪" sub="روند صعودی مستمر" icon={TrendingUp} color="bg-amber-50 text-amber-600" />
      </div>

      <div className="bg-white p-10 rounded-[4rem] luxury-shadow border border-slate-100">
        <h3 className="text-2xl font-black mb-10 flex items-center gap-3">
          <TrendingUp className="text-teal-600" />
          <span>روند بازدیدهای ماهانه (بر اساس تایید مهندس شاملو)</span>
        </h3>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockHistory}>
              <defs>
                <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 'bold' }} />
              <YAxis hide />
              <Tooltip contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} />
              <Area type="monotone" dataKey="visits" stroke="#0d9488" strokeWidth={4} fillOpacity={1} fill="url(#colorVisits)" name="بازدید" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default SEODashboard;
