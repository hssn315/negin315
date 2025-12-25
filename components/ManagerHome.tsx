
import React from 'react';
import { 
  FileText, 
  MessageSquare, 
  TrendingUp, 
  Plus, 
  ChevronLeft, 
  CheckCircle2, 
  Clock,
  ArrowUpRight,
  // Added missing icons to fix "Cannot find name" errors
  ClipboardList,
  Mic,
  FileCheck,
  BarChart3
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ManagerHome = () => {
  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black mb-2">سلام مدیر عزیز! 👋</h1>
          <p className="text-slate-500 text-lg">خوش آمدید به میز کار مدیریت مرکز جامع سلامت نگین آزادی</p>
        </div>
        <button className="bg-teal-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl flex items-center gap-2 hover:scale-105 transition-transform active:scale-95">
          <Plus size={20} />
          <span>ثبت دستور جدید (متن/صوت)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] luxury-shadow border border-slate-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform"><TrendingUp size={100} /></div>
          <p className="text-slate-500 font-medium mb-1">رشد ارگانیک ماه</p>
          <h3 className="text-4xl font-black text-slate-900 mb-2">۱۲.۵٪+</h3>
          <Link to="/seo-dashboard" className="text-teal-600 font-bold flex items-center gap-1 text-sm mt-4">
            مشاهده جزئیات سئو <ChevronLeft size={14} className="rotate-180" />
          </Link>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] luxury-shadow border border-slate-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform"><Clock size={100} /></div>
          <p className="text-slate-500 font-medium mb-1">دستورات باز</p>
          <h3 className="text-4xl font-black text-slate-900 mb-2">۵ مورد</h3>
          <p className="text-amber-600 font-bold text-sm mt-4 flex items-center gap-1">۲ مورد دارای اولویت بالا</p>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] luxury-shadow border border-slate-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform"><FileText size={100} /></div>
          <p className="text-slate-500 font-medium mb-1">گزارشات کار جدید</p>
          <h3 className="text-4xl font-black text-slate-900 mb-2">۸ گزارش</h3>
          <Link to="/reports" className="text-blue-600 font-bold flex items-center gap-1 text-sm mt-4">
            بررسی و تایید <ChevronLeft size={14} className="rotate-180" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-slate-900 text-white p-8 rounded-[3rem] shadow-2xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-black flex items-center gap-3">
              <ClipboardList className="text-teal-400" />
              <span>آخرین دستورات من</span>
            </h3>
            <button className="text-sm font-bold text-slate-400 hover:text-white transition-colors">مشاهده همه</button>
          </div>
          <div className="space-y-4">
            {[1, 2].map(i => (
              <div key={i} className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700 hover:border-teal-500/50 transition-colors">
                <div className="flex justify-between mb-3">
                  <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">InProgress</span>
                  <span className="text-xs text-slate-500">۲ ساعت پیش</span>
                </div>
                <h4 className="font-bold mb-2">بهبود سرعت لود صفحات مقالات بخش فیزیوتراپی</h4>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Mic size={14} />
                  <span>دارای ضمیمه صوتی</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white p-8 rounded-[3rem] luxury-shadow border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-black flex items-center gap-3">
              <FileCheck className="text-blue-600" />
              <span>گزارشات مدیریتی آماده</span>
            </h3>
          </div>
          <div className="space-y-4">
            {[1, 2].map(i => (
              <Link to="/seo-report" key={i} className="flex items-center justify-between p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-300 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
                    <BarChart3 size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">گزارش جامع سئو - آبان ۱۴۰۳</h4>
                    <p className="text-xs text-slate-500">تحلیل رشد ارگانیک و سلامت فنی</p>
                  </div>
                </div>
                <ArrowUpRight className="text-slate-300 group-hover:text-blue-600 group-hover:translate-x-[-4px] group-hover:translate-y-[-4px] transition-all" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ManagerHome;
