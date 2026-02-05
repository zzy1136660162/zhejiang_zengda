
import React from 'react';
import { CaseItem, Language } from '../types';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { translations } from '../i18n/translations';

interface CaseSectionProps {
  fullPage?: boolean;
  onSelectCase?: (id: string) => void;
  onViewAll?: () => void;
  language: Language;
  cases: CaseItem[];
}

const CaseSection: React.FC<CaseSectionProps> = ({ fullPage = false, onSelectCase, onViewAll, language, cases }) => {
  const t = translations[language];
  return (
    <section className={`py-24 ${fullPage ? 'bg-white' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">—— {t.nav.cases} ——</h2>
          <p className="text-xl text-slate-400 font-medium mb-4 uppercase tracking-tighter">CASE SHOW</p>
          <h3 className="text-4xl font-bold text-slate-900 mb-6">{language === 'zh' ? '服务全球各行业的成功实践' : 'Successful Projects Worldwide'}</h3>
          <p className="text-slate-500 max-w-3xl mx-auto leading-relaxed">
            {language === 'zh' 
              ? '光大阀门产品在电力、石油、石化、天然气、化工、造纸等行业拥有广泛的应用案例。我们为不同工况环境提供定制化的蝶阀及全系列流体控制方案。'
              : 'Our products are widely used in power, oil, gas, and chemical sectors. We provide customized solutions for diverse working environments.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {cases.map((item) => (
            <div 
              key={item.id} 
              onClick={() => onSelectCase?.(item.id)}
              className="group cursor-pointer flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="aspect-[16/10] relative overflow-hidden bg-slate-200">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div className="text-white text-xs font-medium flex items-center bg-blue-600/80 px-3 py-1.5 rounded-full backdrop-blur-sm">
                    <ExternalLink size={14} className="mr-1.5" />
                    {language === 'zh' ? '查看详情' : 'View Details'}
                  </div>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                    {item.title}
                  </h4>
                  <div className="bg-slate-100 text-slate-400 p-2 rounded-xl group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
                  {item.summary}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Case Update / {item.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {!fullPage && (
          <div className="mt-16 text-center">
            <button 
              onClick={onViewAll}
              className="inline-flex items-center space-x-3 text-blue-600 font-bold border-b-2 border-blue-600/20 pb-1 hover:border-blue-600 transition-all group"
            >
              <span>{t.ui.more_cases}</span>
              <ArrowUpRight size={18} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default CaseSection;
