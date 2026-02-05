import React from 'react';
import { NavigationTab, Language } from '../types';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, ShieldCheck } from 'lucide-react';
import { translations } from '../i18n/translations';

interface FooterProps {
  setActiveTab: (tab: NavigationTab) => void;
  language: Language;
}

const Footer: React.FC<FooterProps> = ({ setActiveTab, language }) => {
  const t = translations[language].footer;
  const nav = translations[language].nav;

  const navigate = (tab: NavigationTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
          {/* Brand Column */}
          <div className="col-span-1">
            <div 
              className="flex items-center space-x-2 text-white mb-8 cursor-pointer group"
              onClick={() => navigate(NavigationTab.HOME)}
            >
              <div className="bg-blue-600 p-2 rounded-lg group-hover:bg-blue-500 transition-colors">
                <ShieldCheck className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight uppercase">Guangda Valve</span>
            </div>
            <p className="text-sm leading-relaxed mb-10 text-slate-500">
              {t.desc}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all text-slate-400"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all text-slate-400"><Twitter size={20} /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all text-slate-400"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Nav Column - Removed w-full to prevent wide hover trigger */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs border-l-4 border-blue-600 pl-4">{t.quick_nav}</h4>
            <ul className="flex flex-col space-y-4 text-sm font-medium">
              <li>
                <button onClick={() => navigate(NavigationTab.ABOUT)} className="hover:text-blue-500 transition-colors text-left w-fit block">
                  {nav.about}
                </button>
              </li>
              <li>
                <button onClick={() => navigate(NavigationTab.PRODUCTS)} className="hover:text-blue-500 transition-colors text-left w-fit block">
                  {nav.products}
                </button>
              </li>
              <li>
                <button onClick={() => navigate(NavigationTab.NEWS)} className="hover:text-blue-500 transition-colors text-left w-fit block">
                  {nav.news}
                </button>
              </li>
              <li>
                <button onClick={() => navigate(NavigationTab.QUALITY)} className="hover:text-blue-500 transition-colors text-left w-fit block">
                  {nav.quality}
                </button>
              </li>
              <li>
                <button onClick={() => navigate(NavigationTab.CASES)} className="hover:text-blue-500 transition-colors text-left w-fit block">
                  {nav.cases}
                </button>
              </li>
              <li>
                <button onClick={() => navigate(NavigationTab.CONTACT)} className="hover:text-blue-500 transition-colors text-left w-fit block">
                  {nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Product Series Column - Removed w-full to prevent wide hover trigger */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs border-l-4 border-blue-600 pl-4">{t.product_series}</h4>
            <ul className="flex flex-col space-y-4 text-sm font-medium">
              <li><button onClick={() => navigate(NavigationTab.PRODUCTS)} className="hover:text-blue-500 transition-colors text-left w-fit block">{language === 'zh' ? '精密不锈钢球阀' : 'Precision SS Ball Valves'}</button></li>
              <li><button onClick={() => navigate(NavigationTab.PRODUCTS)} className="hover:text-blue-500 transition-colors text-left w-fit block">{language === 'zh' ? '耐高温法兰闸阀' : 'High Temp Flanged Valves'}</button></li>
              <li><button onClick={() => navigate(NavigationTab.PRODUCTS)} className="hover:text-blue-500 transition-colors text-left w-fit block">{language === 'zh' ? '工业蝶阀' : 'Industrial Butterfly Valves'}</button></li>
              <li><button onClick={() => navigate(NavigationTab.PRODUCTS)} className="hover:text-blue-500 transition-colors text-left w-fit block">{language === 'zh' ? '特种流体控制阀' : 'Special Fluid Valves'}</button></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs border-l-4 border-blue-600 pl-4">{t.contact_us}</h4>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start space-x-4">
                <div className="bg-white/5 p-2 rounded-lg text-blue-500 shrink-0"><MapPin size={18} /></div>
                <span className="leading-relaxed">{t.address_val}</span>
              </li>
              <li className="flex items-center space-x-4">
                <div className="bg-white/5 p-2 rounded-lg text-blue-500 shrink-0"><Phone size={18} /></div>
                <span className="font-bold text-white tracking-wide">18868252593</span>
              </li>
              <li className="flex items-center space-x-4">
                <div className="bg-white/5 p-2 rounded-lg text-blue-500 shrink-0"><Mail size={18} /></div>
                <span>907709948@qq.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[11px] font-bold uppercase tracking-[0.2em] text-slate-600 space-y-4 md:space-y-0">
          <p>{t.copyright}</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-blue-500 transition-colors">{language === 'zh' ? '法律声明' : 'LEGAL'}</a>
            <a href="#" className="hover:text-blue-500 transition-colors">{language === 'zh' ? '隐私政策' : 'PRIVACY'}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;