
import React, { useState } from 'react';
import { 
  Plus, 
  MoreVertical, 
  Filter, 
  Clock, 
  CheckCircle2, 
  Activity, 
  Zap, 
  Globe, 
  ShieldCheck,
  Search,
  ChevronDown,
  Tag,
  // Added missing icon to fix "Cannot find name" errors
  ClipboardList
} from 'lucide-react';
import { SEOTask } from '../types';

// Fixed Type error: added key to the props definition to resolve 'key' does not exist error during map
const TaskItem = ({ task }: { task: SEOTask; key?: string }) => {
  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Performance': return <Zap size={16} className="text-amber-500" />;
      case 'Indexing': return <Globe size={16} className="text-blue-500" />;
      case 'Schema': return <Search size={16} className="text-teal-500" />;
      case 'Security': return <ShieldCheck size={16} className="text-red-500" />;
      default: return <Activity size={16} className="text-slate-500" />;
    }
  };

  const getPriorityColor = (p: string) => {
    switch (p) {
      case 'High': return 'bg-red-50 text-red-600 border-red-100';
      case 'Medium': return 'bg-blue-50 text-blue-600 border-blue-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl luxury-shadow border border-slate-100 hover:border-teal-200 transition-all group relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {getCategoryIcon(task.category)}
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{task.category}</span>
        </div>
        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border ${getPriorityColor(task.priority)}`}>
          {task.priority}
        </span>
      </div>
      <h4 className="font-bold text-lg mb-2 leading-tight group-hover:text-teal-700 transition-colors">{task.title}</h4>
      <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed">{task.description}</p>
      
      <div className="flex items-center justify-between pt-6 border-t border-slate-50">
        <div className="flex items-center gap-2 text-slate-400">
           <Clock size={14} />
           <span className="text-xs font-bold">{task.dueDate || 'بدون زمان'}</span>
        </div>
        <div className="flex items-center gap-1">
           <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors"><MoreVertical size={16} /></button>
        </div>
      </div>
    </div>
  );
};

const SEOTaskBoard = () => {
  const [activeTab, setActiveTab] = useState<'Todo' | 'Doing' | 'Done'>('Todo');
  
  const mockTasks: SEOTask[] = [
    { id: '1', title: 'بهینه‌سازی تصاویر لندینگ پیج اصلی', description: 'تبدیل تمامی فرمت‌ها به WebP و تنظیم ابعاد داینامیک برای موبایل.', category: 'Performance', priority: 'High', status: 'Todo', dueDate: '۲۸ آبان' },
    { id: '2', title: 'رفع خطای ۴۰۴ در کنسول جستجو', description: 'تعداد ۱۲۰ لینک شکسته شناسایی شده که باید ریدایرکت ۳۰۱ شوند.', category: 'Indexing', priority: 'Medium', status: 'Doing' },
    { id: '3', title: 'تنظیم اسکیما LocalBusiness', description: 'افزودن اطلاعات تماس، ساعات کاری و لوکیشن به تگ‌های هد.', category: 'Schema', priority: 'High', status: 'Todo' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black mb-1">تسک‌های اجرایی سئو</h1>
          <p className="text-slate-500">مدیریت عملیات فنی و محتوایی توسعه‌دهنده</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 bg-white px-5 py-3 rounded-2xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50">
             <Filter size={18} />
             <span>فیلترها</span>
           </button>
           <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold shadow-xl hover:scale-105 transition-transform">
             <Plus size={18} />
             <span>افزودن تسک</span>
           </button>
        </div>
      </div>

      <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit">
        {(['Todo', 'Doing', 'Done'] as const).map(tab => (
           <button 
             key={tab}
             onClick={() => setActiveTab(tab)}
             className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === tab ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
           >
             {tab === 'Todo' ? 'برای انجام' : tab === 'Doing' ? 'در حال انجام' : 'انجام شده'}
           </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTasks.filter(t => t.status === activeTab).map(task => (
           <TaskItem key={task.id} task={task} />
        ))}
        {mockTasks.filter(t => t.status === activeTab).length === 0 && (
          <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-200 rounded-[3rem] text-slate-400">
             <ClipboardList size={48} className="mx-auto mb-4 opacity-20" />
             <p className="font-bold">در این بخش تسکی وجود ندارد.</p>
          </div>
        )}
      </div>

      <section className="mt-16 bg-teal-50/50 p-10 rounded-[3rem] border border-teal-100">
         <div className="flex items-center gap-3 mb-8">
            <ClipboardList className="text-teal-600" />
            <h3 className="text-2xl font-black">چک‌لیست گزارش‌دهی سئو</h3>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "بررسی کلیک/ایمپرشن ماهانه در GSC",
              "تحلیل صفحات با بیشترین افت ترافیک",
              "بررسی سلامت ایندکسینگ و خطاهای موبایل",
              "چک کردن Core Web Vitals برای صفحات استراتژیک",
              "مانیتورینگ رتبه کلمات کلیدی هدف",
              "بررسی نرخ تبدیل (Goal Completion) در GA4"
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 bg-white p-6 rounded-3xl luxury-shadow border border-slate-100 group">
                <div className="h-6 w-6 rounded-lg border-2 border-teal-200 flex items-center justify-center group-hover:bg-teal-500 group-hover:border-teal-500 transition-all cursor-pointer">
                   <CheckCircle2 size={14} className="text-white scale-0 group-hover:scale-100" />
                </div>
                <span className="font-bold text-slate-700">{item}</span>
              </div>
            ))}
         </div>
      </section>
    </div>
  );
};

export default SEOTaskBoard;
