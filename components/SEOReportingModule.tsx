
import React, { useState } from 'react';
import { 
  BarChart3, Calendar, TrendingUp, ChevronLeft, CheckCircle2, Award, Clock, ArrowLeft, LogIn, User, Lock, X
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { Worklog, ManualMetric, User as AppUser, AppSettings } from '../types';

const SEOReportingModule = ({ 
  worklogs, 
  metrics, 
  users,
  settings 
}: { 
  worklogs: Worklog[], 
  metrics: ManualMetric[], 
  users: AppUser[],
  settings: AppSettings
}) => {
  const [selectedArticle, setSelectedArticle] = useState<Worklog | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Filter only published worklogs for public/manager view
  const publishedLogs = worklogs.filter(w => w.status === 'Published').sort((a,b) => b.createdAt - a.createdAt);

  // Generate chart data from Manual Metrics
  const chartData = metrics.sort((a,b) => (a.year * 100 + a.month) - (b.year * 100 + b.month)).map(m => ({
    name: `${m.month}/${m.year} هـ ${m.week}`,
    visits: m.visits,
    ranking: m.ranking
  }));

  if (selectedArticle) {
    return (
      <div className="pt-32 px-6 pb-20 animate-in fade-in">
        <button onClick={() => setSelectedArticle(null)} className="flex items-center gap-2 text-slate-400 font-bold mb-8 hover:text-slate-900 transition-colors">
          <ChevronLeft size={20} /> بازگشت به داشبورد
        </button>
        <div className="bg-white p-12 rounded-[4rem] luxury-shadow border border-slate-100">
           <div className="flex items-center justify-between mb-8">
              <span className="px-4 py-1 bg-teal-50 text-teal-600 rounded-full text-xs font-black">{selectedArticle.category}</span>
              <span className="text-sm font-bold text-slate-400">تاریخ انجام کار: {selectedArticle.workDate}</span>
           </div>
           <h2 className="text-4xl font-black mb-8 text-slate-900">{selectedArticle.title}</h2>
           <div className="bg-slate-50 p-10 rounded-[3rem] text-lg leading-relaxed text-slate-600 font-medium mb-10 border border-slate-100 whitespace-pre-line">
              {selectedArticle.body}
           </div>
           <div className="flex items-center gap-3 p-6 bg-teal-600 text-white rounded-[2rem] w-fit shadow-lg">
              <CheckCircle2 size={24} />
              <p className="font-black">تایید شده و نهایی</p>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 px-6 pb-20 animate-in fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
           <button onClick={() => window.location.hash = "/"} className="p-2 text-slate-400 hover:text-slate-900 transition-all">
             <ArrowLeft size={24} />
           </button>
           <div>
             <h1 className="text-4xl font-black mb-2">گزارشات توسعه و بهبود سئو سایت</h1>
             <p className="text-slate-500 text-lg font-bold">نمای کلی روند رشد مرکز سلامت نگین آزادی</p>
           </div>
        </div>
        {!isLoggedIn ? (
          <button 
            onClick={() => setIsLoginModalOpen(true)}
            className="flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-all"
          >
             <LogIn size={20} />
             <span>ورود به پنل کاربری</span>
          </button>
        ) : (
          <div className="flex items-center gap-4 bg-white p-4 rounded-3xl shadow-md border border-slate-100">
             <div className="h-12 w-12 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center">
                <User size={24} />
             </div>
             <div>
                <p className="font-black text-slate-900 leading-none">مهندس کاظمی</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">مدیر ارشد سئو</p>
             </div>
             <button onClick={() => setIsLoggedIn(false)} className="mr-4 text-red-500 font-bold text-xs p-2 hover:bg-red-50 rounded-xl transition-all">خروج</button>
          </div>
        )}
      </div>

      {/* Analytics Chart based on Manual Metrics */}
      <div className="bg-white p-10 rounded-[4rem] luxury-shadow border border-slate-100 mb-12">
        <div className="flex items-center justify-between mb-10">
           <h3 className="text-2xl font-black flex items-center gap-3">
             <TrendingUp className="text-teal-600" />
             <span>نمودار رشد ارگانیک (بر اساس داده‌های دستی سئو)</span>
           </h3>
        </div>
        <div className="h-[400px] w-full">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="visits" stroke="#0d9488" strokeWidth={4} fillOpacity={1} fill="url(#colorVisits)" name="بازدید ارگانیک" />
                <Area type="monotone" dataKey="ranking" stroke="#f59e0b" strokeWidth={2} fillOpacity={0} name="رتبه میانگین" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-300 font-bold italic">داده‌ای برای نمایش نمودار وجود ندارد.</div>
          )}
        </div>
      </div>

      {/* Reports List */}
      <div className="space-y-6">
        <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
          <BarChart3 className="text-teal-600" />
          <span>آخرین گزارشات فنی منتشر شده</span>
        </h3>
        
        {publishedLogs.length === 0 ? (
          <div className="bg-white p-20 rounded-[4rem] text-center border-2 border-dashed border-slate-200">
             <Clock size={48} className="mx-auto mb-4 text-slate-200" />
             <p className="text-slate-400 font-bold">هنوز گزارشی منتشر نشده است.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {publishedLogs.map(log => (
              <div 
                key={log.id} 
                onClick={() => setSelectedArticle(log)}
                className="bg-white p-8 rounded-[3rem] luxury-shadow border border-slate-100 hover:border-teal-400 transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-6">
                   <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-[10px] font-black">{log.year}/{log.month} هـ {log.week}</span>
                   <CheckCircle2 size={18} className="text-teal-500" />
                </div>
                <h4 className="text-xl font-black mb-4 group-hover:text-teal-600 transition-colors">{log.title}</h4>
                <p className="text-slate-500 text-sm line-clamp-2 mb-6 font-medium">{log.body}</p>
                <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
                   <span className="text-xs font-bold text-slate-400">{log.workDate}</span>
                   <span className="text-teal-600 font-bold text-xs flex items-center gap-1">مشاهده جزئیات <ChevronLeft size={14} className="rotate-180" /></span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Manager Kazemi Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white rounded-[3rem] p-10 w-full max-w-md luxury-shadow relative">
             <button onClick={() => setIsLoginModalOpen(false)} className="absolute top-6 left-6 p-2 text-slate-400 hover:text-slate-900 transition-all"><X size={24} /></button>
             <h2 className="text-2xl font-black mb-6 text-center">انتخاب کاربر</h2>
             <div className="space-y-3">
                {users.filter(u => u.role === 'manager_kazemi' || u.role === 'manager').map(u => (
                  <button 
                    key={u.id}
                    onClick={() => { setIsLoggedIn(true); setIsLoginModalOpen(false); }}
                    className="w-full p-6 bg-slate-50 rounded-2xl text-right font-black hover:bg-teal-50 hover:text-teal-700 transition-all border border-transparent hover:border-teal-200"
                  >
                     <p>{u.name}</p>
                     <p className="text-[10px] uppercase font-bold opacity-40">{u.role}</p>
                  </button>
                ))}
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SEOReportingModule;
