
import React from 'react';
import { CenterInfo } from '../types';
import { MapPin, Phone, Building2, Target, Award, Users, ChevronLeft } from 'lucide-react';

const AboutCenter = ({ info }: { info: CenterInfo }) => {
  return (
    <div className="pt-32 px-6 pb-20 animate-in fade-in duration-700">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Hero Section */}
        <section className="relative h-[400px] rounded-[4rem] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000" 
            alt="Center Building" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
          <div className="absolute bottom-12 right-12 text-white">
             <h1 className="text-5xl font-black mb-4">{info.name}</h1>
             <p className="text-xl text-slate-200 max-w-xl">مدرن‌ترین مرکز تشخیص و درمان متمرکز سرطان در قلب تهران</p>
          </div>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
           <div className="bg-white p-8 rounded-[2.5rem] text-center luxury-shadow border border-slate-100">
             <p className="text-3xl font-black text-slate-900">{info.floors}</p>
             <p className="text-sm text-slate-500 mt-2">تعداد طبقات</p>
           </div>
           <div className="bg-white p-8 rounded-[2.5rem] text-center luxury-shadow border border-slate-100">
             <p className="text-3xl font-black text-slate-900">{info.area}</p>
             <p className="text-sm text-slate-500 mt-2">مساحت کل</p>
           </div>
           <div className="bg-white p-8 rounded-[2.5rem] text-center luxury-shadow border border-slate-100">
             <p className="text-3xl font-black text-slate-900">{info.opYear}</p>
             <p className="text-sm text-slate-500 mt-2">سال بهره‌برداری</p>
           </div>
           <div className="bg-white p-8 rounded-[2.5rem] text-center luxury-shadow border border-slate-100">
             <p className="text-3xl font-black text-slate-900">+۲۰ نفر</p>
             <p className="text-sm text-slate-500 mt-2">تیم علمی متخصص</p>
           </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
           <div className="bg-teal-600 text-white p-12 rounded-[3.5rem] shadow-xl relative overflow-hidden">
             <Target className="absolute -top-6 -left-6 text-white/10" size={120} />
             <h3 className="text-2xl font-black mb-6 relative z-10">ماموریت مرکز</h3>
             <p className="text-lg leading-relaxed text-teal-50 relative z-10">{info.mission}</p>
           </div>
           <div className="bg-slate-900 text-white p-12 rounded-[3.5rem] shadow-xl relative overflow-hidden">
             <Award className="absolute -top-6 -left-6 text-white/10" size={120} />
             <h3 className="text-2xl font-black mb-6 relative z-10">مزیت رقابتی ما</h3>
             <p className="text-lg leading-relaxed text-slate-400 relative z-10">{info.advantage}</p>
           </div>
        </div>

        {/* Services List */}
        <section className="bg-white p-12 rounded-[4rem] luxury-shadow border border-slate-100">
           <div className="flex items-center gap-4 mb-10">
             <div className="h-12 w-12 bg-slate-100 text-slate-900 rounded-2xl flex items-center justify-center">
               <Building2 size={28} />
             </div>
             <h3 className="text-3xl font-black">بخش‌ها و خدمات تخصصی</h3>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {info.services.map((service, idx) => (
                <div key={idx} className="flex items-center gap-4 p-5 rounded-3xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                   <div className="h-8 w-8 bg-teal-100 text-teal-600 rounded-xl flex items-center justify-center text-xs font-black">
                     {idx + 1}
                   </div>
                   <span className="font-bold text-slate-700">{service}</span>
                </div>
              ))}
           </div>
        </section>

        {/* Contact Footer */}
        <footer className="bg-slate-100 p-12 rounded-[4rem] flex flex-col md:flex-row items-center justify-between gap-10">
           <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-600">
                <MapPin className="shrink-0 text-teal-600" />
                <span className="font-bold text-lg">{info.address}</span>
              </div>
              <div className="flex items-center gap-4 text-slate-600">
                <Phone className="shrink-0 text-teal-600" />
                <span className="font-bold text-3xl tracking-widest">{info.phone}</span>
              </div>
           </div>
           <div className="flex flex-col items-center md:items-end gap-4">
              <p className="text-slate-500 font-bold">دسترسی سریع با مترو و BRT:</p>
              <div className="flex gap-4">
                <span className="bg-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm">ایستگاه توحید (خط ۴)</span>
                <span className="bg-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm">BRT خط ۱</span>
              </div>
           </div>
        </footer>

      </div>
    </div>
  );
};

export default AboutCenter;
