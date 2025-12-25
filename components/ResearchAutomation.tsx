
import React, { useState, useRef } from 'react';
import { 
  Plus, Award, User, Trash2, Globe, ChevronLeft, Lock, Mic, Square, Loader2, CheckCircle2, Image as LucideImage, ArrowLeft, Check, X
} from 'lucide-react';
import { ResearchArticle, AppSettings, Doctor, User as AppUser } from '../types';
import { transcribeAudio } from '../services/geminiService';

const ResearchAutomation = ({ settings, articles, setArticles }: { settings: AppSettings, articles: ResearchArticle[], setArticles: any }) => {
  const [view, setView] = useState<'list' | 'login' | 'editor' | 'details'>('list');
  const [loggedInDoctor, setLoggedInDoctor] = useState<AppUser | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [abstract, setAbstract] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<ResearchArticle | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');

  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file: any) => URL.createObjectURL(file));
      setSelectedImages(prev => [...prev, ...newImages]);
    }
  };

  const saveArticle = () => {
    if (!newTitle || !loggedInDoctor) return;
    const isEditing = !!selectedArticle;
    const newArt: ResearchArticle = {
      id: isEditing ? selectedArticle!.id : Date.now().toString(),
      titleFa: newTitle,
      abstract: abstract,
      body: newBody,
      keywords: [],
      authorId: loggedInDoctor.id,
      authorName: loggedInDoctor.name,
      status: isEditing ? selectedArticle!.status : 'Submitted',
      isApprovedBySenior: isEditing ? selectedArticle!.isApprovedBySenior : false,
      createdAt: isEditing ? selectedArticle!.createdAt : Date.now(),
      updatedAt: Date.now(),
      images: selectedImages,
      discussion: []
    };
    if (isEditing) {
      setArticles(articles.map(a => a.id === selectedArticle!.id ? newArt : a));
    } else {
      setArticles([newArt, ...articles]);
    }
    setView('list');
    resetForm();
  };

  const resetForm = () => {
    setNewTitle('');
    setAbstract('');
    setNewBody('');
    setSelectedImages([]);
    setSelectedArticle(null);
  };

  const handleAction = (id: string, action: 'Approved' | 'Rejected') => {
    setArticles(articles.map(a => a.id === id ? { ...a, status: action, isApprovedBySenior: action === 'Approved' } : a));
    setView('list');
  };

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder.current = new MediaRecorder(stream);
    audioChunks.current = [];
    mediaRecorder.current.ondataavailable = (e) => audioChunks.current.push(e.data);
    mediaRecorder.current.onstop = async () => {
      const blob = new Blob(audioChunks.current, { type: 'audio/ogg; codecs=opus' });
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = (reader.result as string).split(',')[1];
        setIsProcessing(true);
        const text = await transcribeAudio(base64);
        if (text) setAbstract(text);
        setIsProcessing(false);
      };
      reader.readAsDataURL(blob);
    };
    mediaRecorder.current.start();
    setIsRecording(true);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => window.location.hash = "/"} className="p-2 text-slate-400 hover:text-slate-900 transition-all">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
               <Award className="text-blue-600" />
               <span>مرکز تحقیقات نگین آزادی</span>
            </h1>
          </div>
        </div>
        {view === 'list' && (
          <div className="flex gap-4">
             {!loggedInDoctor ? (
                <button onClick={() => setView('login')} className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black shadow-lg flex items-center gap-2">
                  <Lock size={18} /> ورود متخصصین
                </button>
             ) : (
                <div className="flex items-center gap-4">
                   <div className="text-left">
                      <p className="font-black text-slate-900 leading-none">{loggedInDoctor.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-tighter">{loggedInDoctor.role}</p>
                   </div>
                   {(loggedInDoctor.role === 'doctor' || loggedInDoctor.role === 'senior_doctor') && (
                     <button onClick={() => { resetForm(); setView('editor'); }} className="bg-blue-600 text-white px-6 py-4 rounded-2xl font-black flex items-center gap-2 shadow-xl">
                       <Plus size={20} /> ثبت مقاله جدید
                     </button>
                   )}
                   <button onClick={() => setLoggedInDoctor(null)} className="text-red-500 font-bold px-4 py-2 hover:bg-red-50 rounded-xl transition-all">خروج</button>
                </div>
             )}
          </div>
        )}
      </div>

      {view === 'login' && (
        <div className="max-w-md mx-auto bg-white p-12 rounded-[3.5rem] luxury-shadow border border-slate-100 animate-in zoom-in-95">
           <h3 className="text-2xl font-black mb-8 text-center">انتخاب پروفایل ریسرچ</h3>
           <div className="space-y-3">
              {settings.users.filter(u => ['doctor', 'senior_doctor'].includes(u.role)).map(u => (
                <button 
                  key={u.id} 
                  onClick={() => { setLoggedInDoctor(u); setView('list'); }}
                  className="w-full p-6 bg-slate-50 rounded-2xl text-right font-bold hover:bg-blue-50 hover:text-blue-600 transition-all border border-transparent hover:border-blue-200"
                >
                  {u.name} - <span className="text-[10px] uppercase opacity-60">{u.role}</span>
                </button>
              ))}
           </div>
           <button onClick={() => setView('list')} className="w-full mt-8 text-slate-400 font-bold">بازگشت</button>
        </div>
      )}

      {view === 'editor' && (
        <div className="bg-white p-12 rounded-[4rem] luxury-shadow border border-slate-100 animate-in slide-in-from-bottom-6">
           <div className="flex items-center justify-between mb-10">
              <h3 className="text-2xl font-black">ثبت/ویرایش پژوهش علمی</h3>
              <button onClick={() => setView('list')} className="text-slate-400 hover:text-slate-900 transition-colors">
                <ChevronLeft size={24} />
              </button>
           </div>
           <div className="space-y-8">
              <input type="text" placeholder="عنوان مقاله علمی..." value={newTitle} onChange={e => setNewTitle(e.target.value)} className="w-full p-6 bg-slate-50 rounded-3xl border-none font-bold text-xl outline-none" />
              <div className="space-y-4">
                 <div className="flex items-center justify-between">
                    <label className="text-sm font-black text-slate-500">خلاصه (تبدیل صوت AI)</label>
                    <button 
                      onClick={isRecording ? () => mediaRecorder.current?.stop() : startRecording} 
                      className={`h-12 px-6 rounded-2xl font-bold flex items-center gap-2 transition-all ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-blue-50 text-blue-600'}`}
                    >
                      {isRecording ? <Square size={16} /> : <Mic size={16} />}
                      {isRecording ? 'توقف ضبط' : 'ضبط خلاصه'}
                    </button>
                 </div>
                 <textarea 
                   value={abstract}
                   onChange={(e) => setAbstract(e.target.value)}
                   placeholder="خلاصه یافته‌ها..." 
                   className="w-full p-6 bg-slate-50 rounded-3xl border-none min-h-[120px]"
                 />
              </div>
              <div className="space-y-4">
                 <label className="text-sm font-black text-slate-500">بارگذاری تصاویر مقاله</label>
                 <div className="flex flex-wrap gap-4">
                    <label className="h-32 w-32 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-50 hover:border-blue-400 transition-all">
                       <LucideImage size={32} />
                       <span className="text-[10px] font-bold mt-2">افزودن عکس</span>
                       <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} />
                    </label>
                    {selectedImages.map((src, i) => (
                      <div key={i} className="h-32 w-32 rounded-3xl overflow-hidden relative group luxury-shadow">
                         <img src={src} alt="Preview" className="w-full h-full object-cover" />
                         <button onClick={() => setSelectedImages(prev => prev.filter((_, idx) => idx !== i))} className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                           <Trash2 size={14} />
                         </button>
                      </div>
                    ))}
                 </div>
              </div>
              <textarea value={newBody} onChange={e => setNewBody(e.target.value)} placeholder="متن کامل..." className="w-full p-6 bg-slate-50 rounded-3xl border-none min-h-[250px]" />
              <div className="flex gap-4 pt-10 border-t border-slate-50">
                 <button onClick={saveArticle} className="flex-1 py-5 bg-blue-600 text-white rounded-2xl font-black text-xl shadow-xl hover:bg-blue-700 transition-all">ثبت نهایی مقاله</button>
              </div>
           </div>
        </div>
      )}

      {view === 'list' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           {articles.map(article => (
             <div 
               key={article.id} 
               onClick={() => { setSelectedArticle(article); setView('details'); }}
               className="bg-white p-10 rounded-[3rem] luxury-shadow border border-slate-100 hover:scale-[1.02] transition-transform cursor-pointer relative overflow-hidden group"
             >
                <div className="flex justify-between items-start mb-6">
                  <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${article.status === 'Approved' ? 'bg-teal-50 text-teal-700 border-teal-100' : article.status === 'Rejected' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                    {article.status}
                  </span>
                  <span className="text-xs text-slate-400 font-bold">{new Date(article.createdAt).toLocaleDateString('fa-IR')}</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 line-clamp-2">{article.titleFa}</h3>
                <p className="text-slate-500 line-clamp-2 font-medium mb-8 leading-relaxed">{article.abstract}</p>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                   <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400"><User size={20} /></div>
                      <div>
                         <p className="font-black text-slate-900 text-sm">{article.authorName}</p>
                      </div>
                   </div>
                   {article.isApprovedBySenior && <CheckCircle2 className="text-teal-600" size={24} />}
                </div>
             </div>
           ))}
           {articles.length === 0 && <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-200 rounded-[3rem] text-slate-400 font-bold italic">هنوز مقاله‌ای ثبت نشده است.</div>}
        </div>
      )}

      {view === 'details' && selectedArticle && (
        <div className="bg-white p-12 rounded-[4rem] luxury-shadow border border-slate-100 animate-in fade-in zoom-in-95">
           <button onClick={() => setView('list')} className="flex items-center gap-2 text-slate-400 font-bold mb-8 hover:text-slate-900 transition-colors">
              <ChevronLeft size={20} /> بازگشت به لیست
           </button>
           <h2 className="text-4xl font-black mb-10 text-slate-900">{selectedArticle.titleFa}</h2>
           
           <div className="prose prose-slate max-w-none mb-12">
              <p className="text-lg text-slate-600 leading-relaxed bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 mb-8 italic">{selectedArticle.abstract}</p>
              
              {selectedArticle.images && selectedArticle.images.length > 0 && (
                <div className="flex gap-4 mb-10 overflow-x-auto pb-4">
                  {selectedArticle.images.map((img, idx) => (
                    <img key={idx} src={img} className="h-48 rounded-3xl shadow-md border border-slate-100" />
                  ))}
                </div>
              )}
              
              <div className="text-slate-700 leading-loose text-lg mb-12">{selectedArticle.body}</div>
           </div>

           {/* Actions for Senior Doctor */}
           {loggedInDoctor?.role === 'senior_doctor' && selectedArticle.status !== 'Approved' && (
             <div className="p-8 bg-slate-900 rounded-[2.5rem] flex items-center justify-between">
                <span className="text-white font-black text-xl">پنل داوری پزشک ارشد</span>
                <div className="flex gap-4">
                   <button onClick={() => handleAction(selectedArticle.id, 'Approved')} className="bg-teal-500 text-white px-8 py-4 rounded-2xl font-black flex items-center gap-2">
                     <Check size={20} /> تایید علمی
                   </button>
                   <button onClick={() => handleAction(selectedArticle.id, 'Rejected')} className="bg-red-500 text-white px-8 py-4 rounded-2xl font-black flex items-center gap-2">
                     <X size={20} /> عدم تایید
                   </button>
                </div>
             </div>
           )}

           {/* Actions for Author Doctor (Only if not approved) */}
           {loggedInDoctor?.id === selectedArticle.authorId && selectedArticle.status !== 'Approved' && (
             <button onClick={() => {
                setNewTitle(selectedArticle.titleFa);
                setAbstract(selectedArticle.abstract);
                setNewBody(selectedArticle.body);
                setSelectedImages(selectedArticle.images || []);
                setView('editor');
             }} className="mt-8 bg-slate-100 text-slate-900 px-8 py-4 rounded-2xl font-black shadow-md hover:bg-slate-200 transition-all">
                ویرایش مقاله (قبل از تایید)
             </button>
           )}
           
           {selectedArticle.status === 'Approved' && (
             <div className="p-8 bg-teal-50 text-teal-800 rounded-[2.5rem] border border-teal-200 font-black text-center text-xl">
                این مقاله به تایید علمی رسیده است و غیرقابل ویرایش می‌باشد.
             </div>
           )}
        </div>
      )}
    </div>
  );
};

export default ResearchAutomation;
