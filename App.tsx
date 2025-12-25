
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { 
  Settings, ShieldCheck, Award, FileCheck, Lock, X, ChevronLeft, LogIn, ArrowLeft
} from 'lucide-react';

import { AppSettings, Worklog, User, ManualMetric, ResearchArticle } from './types';
import DeveloperCommandCenter from './components/DeveloperCommandCenter';
import ResearchAutomation from './components/ResearchAutomation';
import SEOReportingModule from './components/SEOReportingModule';

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200 px-6 py-4 flex items-center justify-between no-print">
    <div className="flex items-center gap-4">
      <Link to="/">
        <img src="https://neginazadi.com/wp-content/uploads/2021/12/neginazadi-logo.webp" alt="Logo" className="h-10 w-auto" />
      </Link>
    </div>
    <div className="flex items-center gap-3">
      <div className="bg-slate-100 text-slate-400 p-2 rounded-full">
         <ShieldCheck size={20} />
      </div>
    </div>
  </nav>
);

const Home = () => (
  <div className="max-w-6xl mx-auto pt-48 px-6 pb-20">
    <div className="text-center mb-24">
       <img src="https://neginazadi.com/wp-content/uploads/2021/12/neginazadi-logo.webp" alt="Logo" className="h-28 mx-auto mb-10" />
       <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">پرتال مدیریت هوشمند نگین آزادی</h1>
       <p className="text-slate-400 text-xl font-bold italic">سامانه متمرکز سئو و مرکز تحقیقات علمی</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Right Card: SEO Reports */}
      <Link to="/reports" className="group bg-white p-12 rounded-[4rem] luxury-shadow border border-slate-100 hover:-translate-y-4 transition-all text-center">
        <div className="h-24 w-24 bg-teal-50 text-teal-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 group-hover:bg-teal-600 group-hover:text-white transition-all shadow-lg">
          <FileCheck size={48} />
        </div>
        <h3 className="text-2xl font-black mb-4">گزارشات توسعه و بهبود سئو سایت</h3>
        <p className="text-slate-500 font-bold">مشاهده روند رشد و تغییرات تایید شده</p>
      </Link>

      {/* Left Card: Research */}
      <Link to="/research" className="group bg-white p-12 rounded-[4rem] luxury-shadow border border-slate-100 hover:-translate-y-4 transition-all text-center">
        <div className="h-24 w-24 bg-blue-50 text-blue-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg">
          <Award size={48} />
        </div>
        <h3 className="text-2xl font-black mb-4">مرکز تحقیقات</h3>
        <p className="text-slate-500 font-bold">آرشیو مقالات علمی و پژوهش‌های تخصصی</p>
      </Link>
    </div>
  </div>
);

const App = () => {
  const [isDevModalOpen, setIsDevModalOpen] = useState(false);
  const [appSettings, setAppSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('negin_settings_v4');
    if (saved) return JSON.parse(saved);
    return {
      isInitialized: true,
      developerCode: '111',
      requireLoginReports: true,
      requireLoginResearch: false,
      requireLoginOrders: true,
      requireLoginDevPanel: true,
      logoUrl: 'https://neginazadi.com/wp-content/uploads/2021/12/neginazadi-logo.webp',
      users: [
        { id: 'u1', name: 'مهندس کاظمی', role: 'manager_kazemi', isActive: true, password: '' },
        { id: 'u2', name: 'دکتر یحیی‌زاده', role: 'senior_doctor', isActive: true, password: '' },
        { id: 'u3', name: 'دکتر مریدی', role: 'doctor', isActive: true, password: '' }
      ],
      seoChecklist: [
        { id: '1', task: 'بررسی سلامت سرچ کنسول', isDone: false },
        { id: '2', task: 'مانیتورینگ رتبه کلمات استراتژیک', isDone: false }
      ]
    };
  });

  const [worklogs, setWorklogs] = useState<Worklog[]>(() => {
    const saved = localStorage.getItem('negin_worklogs');
    return saved ? JSON.parse(saved) : [];
  });

  const [manualMetrics, setManualMetrics] = useState<ManualMetric[]>(() => {
    const saved = localStorage.getItem('negin_metrics');
    return saved ? JSON.parse(saved) : [];
  });

  const [articles, setArticles] = useState<ResearchArticle[]>(() => {
    const saved = localStorage.getItem('negin_articles');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('negin_settings_v4', JSON.stringify(appSettings));
  }, [appSettings]);

  useEffect(() => {
    localStorage.setItem('negin_worklogs', JSON.stringify(worklogs));
  }, [worklogs]);

  useEffect(() => {
    localStorage.setItem('negin_metrics', JSON.stringify(manualMetrics));
  }, [manualMetrics]);

  useEffect(() => {
    localStorage.setItem('negin_articles', JSON.stringify(articles));
  }, [articles]);

  return (
    <HashRouter>
      <div className="min-h-screen bg-[#f8fafc]">
        <Navbar />
        <main className="max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/reports" element={<SEOReportingModule worklogs={worklogs} metrics={manualMetrics} users={appSettings.users} settings={appSettings} />} />
            <Route path="/research" element={<div className="pt-32 px-6 pb-20"><ResearchAutomation settings={appSettings} articles={articles} setArticles={setArticles} /></div>} />
            <Route path="/dev-center" element={
              <DeveloperCommandCenter 
                settings={appSettings} 
                setSettings={setAppSettings} 
                worklogs={worklogs} 
                setWorklogs={setWorklogs} 
                metrics={manualMetrics} 
                setMetrics={setManualMetrics}
                articles={articles}
                setArticles={setArticles}
              />
            } />
          </Routes>
        </main>

        <button 
          onClick={() => setIsDevModalOpen(true)}
          className="fixed bottom-8 right-8 z-[60] h-14 w-14 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform no-print"
        >
          <Settings size={28} />
        </button>

        {isDevModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
            <div className="bg-white rounded-[3rem] p-10 w-full max-w-md luxury-shadow">
               <h2 className="text-2xl font-black mb-6 text-center">ورود مهندس شاملو</h2>
               <input 
                 type="password" 
                 placeholder="کد امنیتی" 
                 className="w-full p-5 bg-slate-50 rounded-2xl mb-6 text-center text-3xl tracking-widest outline-none border-2 border-transparent focus:border-slate-900"
                 onKeyDown={(e) => {
                   if (e.key === 'Enter') {
                     if ((e.target as HTMLInputElement).value === appSettings.developerCode) {
                       setIsDevModalOpen(false);
                       window.location.hash = "/dev-center";
                     }
                   }
                 }}
               />
               <button onClick={() => setIsDevModalOpen(false)} className="w-full text-slate-400 font-bold">انصراف</button>
            </div>
          </div>
        )}
      </div>
    </HashRouter>
  );
};

export default App;
