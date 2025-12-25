
import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  BarChart3, 
  Search, 
  Globe, 
  Zap, 
  AlertCircle, 
  TrendingUp, 
  FileText,
  MousePointer2,
  CheckCircle2,
  Calendar,
  Save,
  /**
   * Added Activity, Target, and ExternalLink icons to fix "Cannot find name" errors.
   */
  Activity,
  Target,
  ExternalLink
} from 'lucide-react';

const SEOProPlaybook = () => {
  const [activeSubTab, setActiveSubTab] = useState('checklist');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="flex items-center gap-4 bg-white p-2 rounded-2xl luxury-shadow border border-slate-100 w-fit">
        {[
          { id: 'checklist', label: 'چک‌لیست‌های عملیاتی', icon: ClipboardCheck },
          { id: 'stats', label: 'ثبت دستی آمار (Manual Stats)', icon: BarChart3 },
          { id: 'strategy', label: 'استراتژی محتوای خدمات', icon: Search },
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${activeSubTab === tab.id ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <tab.icon size={18} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {activeSubTab === 'checklist' && <SEOChecklists />}
      {activeSubTab === 'stats' && <ManualStatsEntry />}
      {activeSubTab === 'strategy' && <ServiceSEOStrategy />}
    </div>
  );
};

const SEOChecklists = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
     <section className="bg-white p-10 rounded-[3rem] luxury-shadow border border-slate-100">
       <h3 className="text-xl font-black mb-8 flex items-center gap-3">
         <Zap className="text-amber-500" />
         <span>چک‌لیست روزانه و هفتگی</span>
       </h3>
       <div className="space-y-4">
         {[
           'بررسی وضعیت Down/Up بودن سایت و لندینگ‌ها',
           'چک کردن دستورات جدید مدیر در پنل',
           'بررسی روند ایمپرشن در GSC (پایش افت ناگهانی)',
           'بررسی سرعت لود صفحات اصلی خدمات',
           'چک کردن لینک‌های داخلی جدید در مقالات ریسرچ',
           'بررسی وضعیت ایندکس شدن صفحات جدید'
         ].map((item, idx) => (
           <div key={idx} className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 group cursor-pointer hover:bg-teal-50 transition-colors">
             <div className="h-6 w-6 rounded-lg border-2 border-slate-200 group-hover:bg-teal-500 group-hover:border-teal-500 flex items-center justify-center transition-all">
               <CheckCircle2 size={14} className="text-white opacity-0 group-hover:opacity-100" />
             </div>
             <span className="font-bold text-slate-700">{item}</span>
           </div>
         ))}
       </div>
     </section>

     <section className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-xl">
       <h3 className="text-xl font-black mb-8 flex items-center gap-3">
         <Calendar className="text-teal-400" />
         <span>برنامه ماهانه و استراتژیک</span>
       </h3>
       <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
            <h4 className="font-black text-teal-400 mb-2 text-lg">گزارش مدیریتی (Executive)</h4>
            <p className="text-sm text-slate-400">تدوین خلاصه عملکرد برای مدیر و تحلیل Conversion Rate ارگانیک.</p>
          </div>
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
            <h4 className="font-black text-teal-400 mb-2 text-lg">بازنگری محتوای خدمات</h4>
            <p className="text-sm text-slate-400">به‌روزرسانی محتوای متنی ۲۰ بخش اصلی بر اساس آخرین دستاوردهای ریسرچ.</p>
          </div>
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
            <h4 className="font-black text-teal-400 mb-2 text-lg">تحلیل فنی و اسکیما</h4>
            <p className="text-sm text-slate-400">بررسی مشکلات Structured Data و رفع خطاهای Index Coverage.</p>
          </div>
       </div>
     </section>
  </div>
);

const ManualStatsEntry = () => (
  <div className="bg-white p-10 rounded-[3rem] luxury-shadow border border-slate-100">
    <div className="flex items-center justify-between mb-10">
       <h3 className="text-2xl font-black">ثبت دستی آمار ماهانه</h3>
       <p className="text-slate-500 font-bold">بازه: آبان ۱۴۰۳</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
       {[
         { label: 'Clicks (GSC)', icon: MousePointer2, unit: 'تعداد' },
         { label: 'Impressions (GSC)', icon: Globe, unit: 'تعداد' },
         { label: 'CTR (%)', icon: TrendingUp, unit: 'درصد' },
         { label: 'Avg. Position', icon: BarChart3, unit: 'رتبه' },
         { label: 'Sessions (GA4)', icon: Activity, unit: 'سشن' },
         { label: 'Conversions', icon: Target, unit: 'تعداد' },
       ].map((field, idx) => (
         <div key={idx} className="space-y-2">
            <label className="text-sm font-black text-slate-500 flex items-center gap-2">
               <field.icon size={16} />
               <span>{field.label}</span>
            </label>
            <div className="relative">
              <input type="number" className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-none focus:ring-4 focus:ring-teal-500/10 font-black text-xl" placeholder="0" />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">{field.unit}</span>
            </div>
         </div>
       ))}
    </div>
    <div className="mt-12 pt-8 border-t border-slate-50 flex justify-end">
       <button className="flex items-center gap-2 bg-slate-900 text-white px-10 py-5 rounded-3xl font-black text-lg shadow-xl hover:scale-105 transition-all">
         <Save size={24} />
         <span>ثبت و بروزرسانی نمودارها</span>
       </button>
    </div>
  </div>
);

const ServiceSEOStrategy = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
     <div className="bg-white p-10 rounded-[3rem] luxury-shadow border border-slate-100">
        <h3 className="text-2xl font-black mb-6">وضعیت سئو به تفکیک خدمات</h3>
        <div className="space-y-3">
           {['رادیوتراپی', 'شیمی‌درمانی', 'فیزیوتراپی', 'پزشکی هسته‌ای'].map((s, idx) => (
             <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="font-bold">{s}</span>
                <div className="flex items-center gap-2">
                   <div className="h-2.5 w-2.5 rounded-full bg-teal-500"></div>
                   <span className="text-xs font-bold text-slate-500">بهینه شده</span>
                </div>
             </div>
           ))}
        </div>
     </div>
     <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-xl">
        <h3 className="text-2xl font-black mb-6">اتصال به سایت اصلی (WP)</h3>
        <div className="space-y-6">
           <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <p className="text-sm text-slate-400 mb-4 font-bold">وضعیت اتصال: <span className="text-teal-400">آماده (WP REST API)</span></p>
              <div className="flex items-center justify-between">
                <span className="text-xs">آخرین انتشار خودکار: مقاله دکتر مریدی</span>
                <ExternalLink size={16} className="text-slate-500" />
              </div>
           </div>
           <button className="w-full py-4 bg-teal-600 rounded-2xl font-bold hover:bg-teal-700 transition-colors">تست اتصال مجدد</button>
        </div>
     </div>
  </div>
);

export default SEOProPlaybook;
