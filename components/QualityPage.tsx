
import React from 'react';
import { Language } from '../types';
import { translations } from '../i18n/translations';
import { ShieldCheck, Zap, Gauge, Microscope } from 'lucide-react';

interface QualityPageProps {
  language: Language;
}

const QualityPage: React.FC<QualityPageProps> = ({ language }) => {
  const t = translations[language].quality_page;
  
  const steps = [
    { title: t.process_1, desc: t.process_1_desc, icon: <Microscope size={28} /> },
    { title: t.process_2, desc: t.process_2_desc, icon: <Zap size={28} /> },
    { title: t.process_3, desc: t.process_3_desc, icon: <ShieldCheck size={28} /> },
    { title: t.process_4, desc: t.process_4_desc, icon: <Gauge size={28} /> }
  ];

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-blue-600 text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-500 opacity-20 skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.title}</h1>
          <p className="text-blue-100 max-w-2xl mx-auto text-lg leading-relaxed">
            {t.desc}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-16">{t.process_title}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-8 group">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center transition-all group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 shadow-sm">
                  {step.icon}
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed text-lg">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <img src="https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&q=80&w=800" alt="Testing" className="rounded-3xl shadow-lg h-96 w-full object-cover" />
          <img src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800" alt="Quality Control" className="rounded-3xl shadow-lg h-96 w-full object-cover" />
        </div>
      </div>
    </div>
  );
};

export default QualityPage;
