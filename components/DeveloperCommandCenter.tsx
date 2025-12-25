
import React, { useState } from 'react';
import { 
  ShieldCheck, ListChecks, Lock, Key, CheckCircle, Users, Plus, Trash2, FileText, Globe, Calendar, Edit3, TrendingUp, ArrowLeft, Save, UserPlus
} from 'lucide-react';
import { AppSettings, User, Worklog, ResearchArticle, ManualMetric } from '../types';
import { testGeminiConnection } from '../services/geminiService';

const DeveloperCommandCenter = ({ 
  settings, 
  setSettings, 
  worklogs, 
  setWorklogs,
  metrics,
  setMetrics,
  articles,
  setArticles
}: { 
  settings: AppSettings, 
  setSettings: any, 
  worklogs: Worklog[], 
  setWorklogs: any,
  metrics: ManualMetric[],
  setMetrics: any,
  articles: ResearchArticle[],
  setArticles: any
}) => {
  const [activeTab, setActiveTab] = useState('reports');
  const [editingReport, setEditingReport] = useState<Partial<Worklog> | null>(null);
  const [editingMetric, setEditingMetric] = useState<Partial<ManualMetric> | null>(null);
  const [editingUser, setEditingUser] = useState<Partial<User> | null>(null);
  const [testResult, setTestResult] = useState<'success' | 'fail' | null>(null);

  const saveReport = () => {
    if (!editingReport?.title) return;
    const newReport: Worklog = {
      id: editingReport.id || Date.now().toString(),
      title: editingReport.title,
      body: editingReport.body || '',
      category: editingReport.category || 'SEO',
      workDate: editingReport.workDate || new Date().toISOString().split('T')[0],
      createdAt: Date.now(),
      status: editingReport.status || 'Draft',
      year: editingReport.year || new Date().getFullYear(),
      month: editingReport.month || new Date().getMonth() + 1,
      week: (editingReport.week as any) || 1
    };
    if (editingReport.id) {
      setWorklogs(worklogs.map(w => w.id === editingReport.id ? newReport : w));
    } else {
      setWorklogs([newReport, ...worklogs]);
    }
    setEditingReport(null);
  };

  const saveMetric = () => {
    if (!editingMetric?.year || !editingMetric?.month) return;
    const newMetric: ManualMetric = {
      id: editingMetric.id || Date.now().toString(),
      year: editingMetric.year,
      month: editingMetric.month,
      week: (editingMetric.week as any) || 1,
      visits: editingMetric.visits || 0,
      ranking: editingMetric.ranking || 0,
      createdAt: Date.now()
    };
    if (editingMetric.id) {
      setMetrics(metrics.map(m => m.id === editingMetric.id ? newMetric : m));
    } else {
      setMetrics([newMetric, ...metrics]);
    }
    setEditingMetric(null);
  };

  const saveUser = () => {
    if (!editingUser?.name || !editingUser?.role) return;
    const newUser: User = {
      id: editingUser.id || Date.now().toString(),
      name: editingUser.name,
      role: editingUser.role as any,
      isActive: editingUser.isActive ?? true,
      password: editingUser.password || ''
    };
    if (editingUser.id) {
      setSettings({ ...settings, users: settings.users.map(u => u.id === editingUser.id ? newUser : u) });
    } else {
      setSettings({ ...settings, users: [...settings.users, newUser] });
    }
    setEditingUser(null);
  };

  // Fixed: handleTestGemini now uses internal environment variable via geminiService
  const handleTestGemini = async () => {
    const ok = await testGeminiConnection();
    setTestResult(ok ? 'success' : 'fail');
  };

  return (
    <div className="pt-32 px-6 pb-20 min-h-screen animate-in fade-in">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900">میز کار مهندس شاملو</h1>
            <p className="text-slate-500 font-bold">مدیریت همه‌جانبه سیستم</p>
          </div>
        </div>
        <button onClick={() => window.location.hash = "/"} className="flex items-center gap-2 text-slate-400 font-bold hover:text-slate-900 transition-all">
          <ArrowLeft size={20} /> بازگشت
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        <aside className="lg:w-72 space-y-2 no-print">
          {[
            { id: 'reports', label: 'گزارش‌های سئو', icon: FileText },
            { id: 'metrics', label: 'آمار عددی سئو', icon: TrendingUp },
            { id: 'users', label: 'مدیریت کاربران', icon: Users },
            { id: 'research', label: 'مدیریت ریسرچ', icon: Globe },
            { id: 'checklist', label: 'چک‌لیست شخصی', icon: ListChecks },
            { id: 'settings', label: 'تنظیمات و API', icon: Lock },
          ].map(item => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${activeTab === item.id ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </aside>

        <div className="flex-1 space-y-10">
          {activeTab === 'reports' && (
            <div className="space-y-6">
               <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-black">مدیریت گزارش کار سئو</h3>
                  <button onClick={() => setEditingReport({ year: 1403, month: 8, week: 1 })} className="bg-teal-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2">
                    <Plus size={20} /> گزارش جدید
                  </button>
               </div>
               {editingReport && (
                 <div className="bg-white p-10 rounded-[3rem] luxury-shadow border-2 border-teal-500 animate-in zoom-in-95">
                    <h4 className="text-xl font-black mb-6">ثبت/ویرایش گزارش کار</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                       <input type="text" placeholder="عنوان گزارش" value={editingReport.title || ''} onChange={e => setEditingReport({...editingReport, title: e.target.value})} className="p-4 bg-slate-50 rounded-xl font-bold col-span-2" />
                       <input type="number" placeholder="سال" value={editingReport.year || ''} onChange={e => setEditingReport({...editingReport, year: parseInt(e.target.value)})} className="p-4 bg-slate-50 rounded-xl font-bold" />
                       <select value={editingReport.month} onChange={e => setEditingReport({...editingReport, month: parseInt(e.target.value)})} className="p-4 bg-slate-50 rounded-xl font-bold">
                          {Array.from({length: 12}).map((_, i) => <option key={i+1} value={i+1}>ماه {i+1}</option>)}
                       </select>
                       <select value={editingReport.week} onChange={e => setEditingReport({...editingReport, week: parseInt(e.target.value) as any})} className="p-4 bg-slate-50 rounded-xl font-bold">
                          {[1,2,3,4].map(w => <option key={w} value={w}>هفته {w}</option>)}
                       </select>
                       <input type="date" value={editingReport.workDate || ''} onChange={e => setEditingReport({...editingReport, workDate: e.target.value})} className="p-4 bg-slate-50 rounded-xl font-bold" />
                       <select value={editingReport.status} onChange={e => setEditingReport({...editingReport, status: e.target.value as any})} className="p-4 bg-slate-50 rounded-xl font-bold">
                          <option value="Draft">پیش‌نویس</option>
                          <option value="Published">انتشار برای مدیر</option>
                       </select>
                    </div>
                    <textarea placeholder="شرح فعالیت..." value={editingReport.body || ''} onChange={e => setEditingReport({...editingReport, body: e.target.value})} className="w-full p-6 bg-slate-50 rounded-2xl min-h-[150px] mb-6 outline-none" />
                    <div className="flex gap-4">
                       <button onClick={saveReport} className="flex-1 bg-teal-600 text-white py-4 rounded-xl font-black">ذخیره گزارش</button>
                       <button onClick={() => setEditingReport(null)} className="px-8 bg-slate-100 text-slate-500 py-4 rounded-xl font-bold">انصراف</button>
                    </div>
                 </div>
               )}
               <div className="space-y-4">
                  {worklogs.map(w => (
                    <div key={w.id} className="bg-white p-6 rounded-3xl border border-slate-100 luxury-shadow flex items-center justify-between">
                       <div>
                          <p className="font-black text-slate-900">{w.title}</p>
                          <p className="text-xs text-slate-400 font-bold">{w.year}/{w.month} هفته {w.week} | وضعیت: {w.status === 'Published' ? 'منتشر شده' : 'پیش‌نویس'}</p>
                       </div>
                       <div className="flex gap-2">
                          <button onClick={() => setEditingReport(w)} className="p-3 bg-slate-50 text-slate-500 rounded-xl"><Edit3 size={18} /></button>
                          <button onClick={() => setWorklogs(worklogs.filter(x => x.id !== w.id))} className="p-3 bg-red-50 text-red-500 rounded-xl"><Trash2 size={18} /></button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'metrics' && (
            <div className="space-y-6">
               <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-black">ثبت دستی آمار عددی (نمودار)</h3>
                  <button onClick={() => setEditingMetric({ year: 1403, month: 8, week: 1 })} className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2">
                    <Plus size={20} /> ثبت آمار جدید
                  </button>
               </div>
               {editingMetric && (
                 <div className="bg-white p-10 rounded-[3rem] luxury-shadow border-2 border-blue-500 animate-in zoom-in-95">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                       <input type="number" placeholder="سال" value={editingMetric.year || ''} onChange={e => setEditingMetric({...editingMetric, year: parseInt(e.target.value)})} className="p-4 bg-slate-50 rounded-xl font-bold" />
                       <select value={editingMetric.month} onChange={e => setEditingMetric({...editingMetric, month: parseInt(e.target.value)})} className="p-4 bg-slate-50 rounded-xl font-bold">
                          {Array.from({length: 12}).map((_, i) => <option key={i+1} value={i+1}>ماه {i+1}</option>)}
                       </select>
                       <select value={editingMetric.week} onChange={e => setEditingMetric({...editingMetric, week: parseInt(e.target.value) as any})} className="p-4 bg-slate-50 rounded-xl font-bold">
                          {[1,2,3,4].map(w => <option key={w} value={w}>هفته {w}</option>)}
                       </select>
                       <input type="number" placeholder="تعداد بازدید" value={editingMetric.visits || ''} onChange={e => setEditingMetric({...editingMetric, visits: parseInt(e.target.value)})} className="p-4 bg-slate-50 rounded-xl font-bold" />
                       <input type="number" placeholder="رتبه میانگین" step="0.1" value={editingMetric.ranking || ''} onChange={e => setEditingMetric({...editingMetric, ranking: parseFloat(e.target.value)})} className="p-4 bg-slate-50 rounded-xl font-bold" />
                    </div>
                    <div className="flex gap-4 mt-6">
                       <button onClick={saveMetric} className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-black">ثبت در نمودار</button>
                       <button onClick={() => setEditingMetric(null)} className="px-8 bg-slate-100 text-slate-500 py-4 rounded-xl font-bold">انصراف</button>
                    </div>
                 </div>
               )}
               <div className="space-y-4">
                  {metrics.map(m => (
                    <div key={m.id} className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center justify-between">
                       <div className="flex items-center gap-8">
                          <p className="font-black text-slate-900 w-32">{m.year}/{m.month} هـ {m.week}</p>
                          <p className="text-teal-600 font-bold">بازدید: {m.visits}</p>
                          <p className="text-amber-600 font-bold">رتبه: {m.ranking}</p>
                       </div>
                       <div className="flex gap-2">
                          <button onClick={() => setEditingMetric(m)} className="p-3 bg-slate-50 text-slate-500 rounded-xl"><Edit3 size={18} /></button>
                          <button onClick={() => setMetrics(metrics.filter(x => x.id !== m.id))} className="p-3 bg-red-50 text-red-500 rounded-xl"><Trash2 size={18} /></button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
               <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-black">مدیریت کاربران پرتال</h3>
                  <button onClick={() => setEditingUser({ isActive: true, role: 'doctor' })} className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2">
                    <UserPlus size={20} /> افزودن کاربر
                  </button>
               </div>
               {editingUser && (
                 <div className="bg-white p-10 rounded-[3rem] luxury-shadow border-2 border-blue-500 animate-in zoom-in-95">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <input type="text" placeholder="نام کاربر" value={editingUser.name || ''} onChange={e => setEditingUser({...editingUser, name: e.target.value})} className="p-4 bg-slate-50 rounded-xl font-bold" />
                       <select value={editingUser.role} onChange={e => setEditingUser({...editingUser, role: e.target.value as any})} className="p-4 bg-slate-50 rounded-xl font-bold">
                          <option value="manager_kazemi">مدیر سئو (مهندس کاظمی)</option>
                          <option value="manager">مدیر عادی</option>
                          <option value="senior_doctor">پزشک ارشد (تاییدکننده)</option>
                          <option value="doctor">پزشک محقق</option>
                       </select>
                       <input type="password" placeholder="رمز عبور (اختیاری)" value={editingUser.password || ''} onChange={e => setEditingUser({...editingUser, password: e.target.value})} className="p-4 bg-slate-50 rounded-xl font-bold" />
                       <div className="flex items-center gap-4 px-4">
                          <label className="font-bold">وضعیت فعال:</label>
                          <input type="checkbox" checked={editingUser.isActive} onChange={e => setEditingUser({...editingUser, isActive: e.target.checked})} className="h-6 w-6" />
                       </div>
                    </div>
                    <div className="flex gap-4 mt-8">
                       <button onClick={saveUser} className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-black">ذخیره کاربر</button>
                       <button onClick={() => setEditingUser(null)} className="px-8 bg-slate-100 text-slate-500 py-4 rounded-xl font-bold">انصراف</button>
                    </div>
                 </div>
               )}
               <div className="space-y-4">
                  {settings.users.map(u => (
                    <div key={u.id} className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center justify-between">
                       <div>
                          <p className="font-black text-slate-900">{u.name}</p>
                          <p className="text-xs text-slate-500 font-bold uppercase">{u.role}</p>
                       </div>
                       <div className="flex gap-2">
                          <button onClick={() => setEditingUser(u)} className="p-3 bg-slate-50 text-slate-500 rounded-xl"><Edit3 size={18} /></button>
                          <button onClick={() => setSettings({ ...settings, users: settings.users.filter(x => x.id !== u.id) })} className="p-3 bg-red-50 text-red-500 rounded-xl"><Trash2 size={18} /></button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'research' && (
            <div className="space-y-6">
               <h3 className="text-2xl font-black">مدیریت مقالات مرکز تحقیقات</h3>
               <div className="space-y-4">
                  {articles.map(art => (
                    <div key={art.id} className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center justify-between">
                       <div>
                          <p className="font-black text-slate-900">{art.titleFa}</p>
                          <p className="text-xs text-slate-500 font-bold">نویسنده: {art.authorName} | وضعیت: {art.status}</p>
                       </div>
                       <div className="flex gap-2">
                          <button onClick={() => setArticles(articles.filter(x => x.id !== art.id))} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all">
                             <Trash2 size={18} />
                          </button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="bg-white p-10 rounded-[3rem] luxury-shadow border border-slate-100 space-y-8">
               <h3 className="text-2xl font-black mb-8">تنظیمات سیستمی</h3>
               <div className="space-y-6">
                  {/* Fixed: Removed API Key input UI to strictly follow process.env.API_KEY guidelines */}
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-500">پیکربندی هوش مصنوعی</label>
                    <p className="text-xs text-slate-400 font-bold">کلید API از طریق متغیرهای محیطی سیستم مدیریت می‌شود.</p>
                    <button onClick={handleTestGemini} className="mt-4 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold">تست اتصال به Gemini</button>
                    {testResult === 'success' && <span className="text-teal-600 ml-4 font-bold">سیستم متصل است!</span>}
                    {testResult === 'fail' && <span className="text-red-500 ml-4 font-bold">خطا در اتصال.</span>}
                  </div>
                  <div className="space-y-2 pt-6 border-t">
                    <label className="text-sm font-black text-slate-500">رمز عبور توسعه‌دهنده (مهندس شاملو)</label>
                    <input 
                      type="text" 
                      value={settings.developerCode}
                      onChange={(e) => setSettings({ ...settings, developerCode: e.target.value })}
                      className="w-full p-5 bg-slate-50 rounded-2xl border-none font-black text-2xl tracking-[1rem] text-center"
                    />
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeveloperCommandCenter;
