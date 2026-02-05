import React from 'react';
import { Target, Users, ShieldCheck, Zap, Award, Briefcase } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface AboutSectionProps {
  language: Language;
}

const AboutSection: React.FC<AboutSectionProps> = ({ language }) => {
  const t = translations[language].about;
  const isZh = language === 'zh';
  
  const stats = [
    { label: t.overview, value: "1992", unit: isZh ? "年" : "" },
    { label: isZh ? "注册资金" : "Capital", value: "2000", unit: isZh ? "万元" : "M CNY" },
    { label: isZh ? "占地面积" : "Land Area", value: "152", unit: isZh ? "亩" : "Acre" },
    { label: isZh ? "建筑面积" : "Building Area", value: "61000", unit: "㎡" }
  ];

  const values = [
    { title: t.vision, content: t.vision_desc, icon: <Zap size={24} /> },
    { title: t.mission, content: t.mission_desc, icon: <Target size={24} /> },
    { title: t.values, content: t.values_desc, icon: <Users size={24} /> },
    { title: t.philosophy, content: t.philosophy_desc, icon: <Award size={24} /> }
  ];

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">—— {t.tag} ——</h2>
          <h3 className="text-xl text-slate-500 font-medium mb-4">{t.overview}</h3>
          <p className="text-4xl font-bold text-slate-900 leading-tight">
            {t.title}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-16 mb-24">
          <div className="lg:w-1/2">
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-600 mb-6 leading-relaxed text-lg">{t.p1}</p>
              <p className="text-slate-600 mb-6 leading-relaxed">{t.p2}</p>
              <p className="text-slate-600 mb-8 leading-relaxed">{t.p3}</p>
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              {['TS', 'API', 'CE', 'ISO9001'].map((cert) => (
                <div key={cert} className="flex items-center bg-white border border-slate-200 px-4 py-2 rounded-full text-sm font-semibold text-slate-700 shadow-sm">
                  <ShieldCheck size={16} className="text-blue-600 mr-2" />
                  {cert} {isZh ? '认证' : 'Cert.'}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
                  <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">{stat.label}</div>
                  <div className="text-[10px] text-slate-300">{stat.unit}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl z-10">
              <img src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800" alt="Mfg" className="w-full aspect-square object-cover" />
              <div className="absolute inset-0 bg-blue-900/10"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-slate-900 text-white p-8 rounded-2xl shadow-2xl z-20 max-w-[280px]">
              <div className="text-blue-400 font-bold text-sm mb-2">{t.spirit}</div>
              <p className="text-sm font-medium leading-relaxed italic">{t.spirit_quote}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((val, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                {val.icon}
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-3">{val.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{val.content}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-blue-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h4 className="text-2xl font-bold mb-4">{t.mission_title}</h4>
              {/* Fix: Use the renamed mission_footer_desc translation key to fix duplicate property error */}
              <p className="text-blue-100 opacity-90">{t.mission_footer_desc}</p>
            </div>
            <div className="flex flex-col text-sm space-y-2 shrink-0">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
                <Briefcase size={16} />
                <span>{t.market_label}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;