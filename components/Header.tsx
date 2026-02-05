
import React, { useState } from 'react';
import { NavigationTab, Language } from '../types';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { translations } from '../i18n/translations';

interface HeaderProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNewsCategorySelect?: (category: 'all' | 'company' | 'industry') => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, language, onLanguageChange, onNewsCategorySelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const t = translations[language].nav;

  // Reordered menu items: Equipment removed, Quality before Contact
  const menuItems = [
    { label: t.home, value: NavigationTab.HOME },
    { label: t.products, value: NavigationTab.PRODUCTS },
    { 
      label: t.news, 
      value: NavigationTab.NEWS,
      children: [
        { label: t.news_company, filter: 'company' },
        { label: t.news_industry, filter: 'industry' },
      ]
    },
    { label: t.cases, value: NavigationTab.CASES },
    { label: t.about, value: NavigationTab.ABOUT },
    { label: t.quality, value: NavigationTab.QUALITY },
    { label: t.contact, value: NavigationTab.CONTACT },
  ];

  const isTabActive = (tabValue: NavigationTab) => {
    if (activeTab === tabValue) return true;
    if (tabValue === NavigationTab.PRODUCTS && activeTab === NavigationTab.PRODUCT_DETAIL) return true;
    if (tabValue === NavigationTab.CASES && activeTab === NavigationTab.CASE_DETAIL) return true;
    if (tabValue === NavigationTab.NEWS && activeTab === NavigationTab.NEWS_DETAIL) return true;
    return false;
  };

  const handleNewsItemClick = (filter: 'company' | 'industry') => {
    onNewsCategorySelect?.(filter);
    setIsOpen(false);
    setHoveredItem(null);
  };

  const toggleLanguage = () => {
    onLanguageChange(language === 'zh' ? 'en' : 'zh');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center space-x-2 cursor-pointer group" 
            onClick={() => setActiveTab(NavigationTab.HOME)}
          >
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-slate-800 uppercase">
                {language === 'zh' ? '浙江光大阀门制造有限公司' : 'Guangda Valve Manufacturing'}
              </span>
            </div>
          </div>

          <nav className="hidden md:flex space-x-6 lg:space-x-8 h-full items-center">
            {menuItems.map((item) => (
              <div 
                key={item.value} 
                className="relative h-full flex items-center"
                onMouseEnter={() => setHoveredItem(item.label)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <button
                  onClick={() => {
                    if (item.value === NavigationTab.NEWS) {
                      onNewsCategorySelect?.('all');
                    }
                    setActiveTab(item.value as NavigationTab);
                  }}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 flex items-center space-x-1 ${
                    isTabActive(item.value as NavigationTab) ? 'text-blue-600' : 'text-slate-600'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.children && <ChevronDown size={14} className={`transition-transform duration-200 ${hoveredItem === item.label ? 'rotate-180' : ''}`} />}
                </button>

                {item.children && hoveredItem === item.label && (
                  <div className="absolute top-full left-0 w-48 bg-white border border-slate-100 shadow-xl rounded-b-xl py-2 animate-in fade-in slide-in-from-top-1 duration-200">
                    {item.children.map((child) => (
                      <button
                        key={child.label}
                        onClick={() => handleNewsItemClick(child.filter as any)}
                        className="w-full text-left px-4 py-2.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
                
                {isTabActive(item.value as NavigationTab) && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full"></span>
                )}
              </div>
            ))}

            <div className="flex items-center ml-4 border-l border-slate-200 pl-6">
              <button 
                onClick={toggleLanguage}
                className="flex items-center space-x-2 text-xs font-bold text-slate-500 hover:text-blue-600 transition-all uppercase py-1.5 px-3 rounded-lg bg-slate-50 border border-slate-100 hover:border-blue-200 hover:shadow-sm"
              >
                <Globe size={14} className="text-slate-400 group-hover:text-blue-600" />
                <span>{language === 'zh' ? 'EN' : 'CN'}</span>
              </button>
            </div>
          </nav>

          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={toggleLanguage}
              className="flex items-center space-x-1 px-3 py-1.5 bg-slate-50 rounded-lg text-xs font-bold text-blue-600 border border-slate-100"
            >
              <Globe size={14} />
              <span>{language === 'zh' ? 'EN' : 'CN'}</span>
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4 space-y-2 shadow-xl animate-in fade-in slide-in-from-top-4 duration-300 overflow-y-auto max-h-[80vh]">
          {menuItems.map((item) => (
            <div key={item.value} className="space-y-1">
              <button
                onClick={() => {
                  if (!item.children) {
                    setActiveTab(item.value as NavigationTab);
                    setIsOpen(false);
                  } else {
                    setHoveredItem(hoveredItem === item.label ? null : item.label);
                  }
                }}
                className={`flex justify-between items-center w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  isTabActive(item.value as NavigationTab) ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>{item.label}</span>
                {item.children && <ChevronDown size={14} className={`transition-transform duration-200 ${hoveredItem === item.label ? 'rotate-180' : ''}`} />}
              </button>
              
              {item.children && hoveredItem === item.label && (
                <div className="pl-4 space-y-1 mt-1 bg-slate-50 rounded-lg py-2">
                  {item.children.map((child) => (
                    <button
                      key={child.label}
                      onClick={() => handleNewsItemClick(child.filter as any)}
                      className="w-full text-left px-4 py-2 text-sm text-slate-500 hover:text-blue-600 transition-colors"
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
