
import React from 'react';
import { NavigationTab, Language } from '../types';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { translations } from '../i18n/translations';

interface HeroProps {
  onExplore: (tab: NavigationTab) => void;
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ onExplore, language }) => {
  const t = translations[language].hero;
  return (
    <section className="relative h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=2000" 
          alt="Industrial Manufacturing" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/70 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-blue-600/20 backdrop-blur-sm border border-blue-500/30 px-3 py-1 rounded-full text-blue-400 text-sm font-medium mb-6">
            <span>{t.exp}</span>
            <ChevronRight size={14} />
            <span>{t.benchmark}</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
            {t.title_part1}<br />
            <span className="text-blue-500">{t.title_part2}</span> {t.title_suffix}
          </h1>
          
          <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-xl">
            {t.desc}
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={() => onExplore(NavigationTab.PRODUCTS)}
              className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center space-x-2"
            >
              <span>{t.browse}</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onExplore(NavigationTab.ABOUT)}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold transition-all"
            >
              {t.learn_more}
            </button>
          </div>
          
          <div className="mt-16 grid grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-white">500+</div>
              <div className="text-slate-400 text-sm">{t.stat_brands}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">12k+</div>
              <div className="text-slate-400 text-sm">{t.stat_output}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">ISO9001</div>
              <div className="text-slate-400 text-sm">{t.stat_cert}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
