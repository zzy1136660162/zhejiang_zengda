
import React from 'react';
import { NewsItem, Language } from '../types';
import { Calendar, ChevronRight, Tag, ArrowUpRight } from 'lucide-react';
import { translations } from '../i18n/translations';

interface NewsSectionProps {
  onSelectNews: (id: string) => void;
  preview?: boolean;
  onViewAll?: () => void;
  currentFilter?: 'all' | 'company' | 'industry';
  onFilterChange?: (filter: 'all' | 'company' | 'industry') => void;
  language: Language;
  newsData: NewsItem[];
}

const NewsSection: React.FC<NewsSectionProps> = ({ 
  onSelectNews, 
  preview = false, 
  onViewAll,
  currentFilter = 'all',
  onFilterChange,
  language,
  newsData
}) => {
  const t = translations[language];
  const filteredData = currentFilter === 'all' 
    ? newsData 
    : newsData.filter(item => item.type === currentFilter);

  const displayData = preview ? filteredData.slice(0, 3) : filteredData;

  const filters = [
    { label: t.nav.all_news, value: 'all' },
    { label: t.nav.news_company, value: 'company' },
    { label: t.nav.news_industry, value: 'industry' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">—— {t.nav.news} ——</h2>
          <p className="text-xl text-slate-400 font-medium mb-4 uppercase tracking-tighter">NEWS CENTER</p>
          <h3 className="text-4xl font-bold text-slate-900 mb-6">{language === 'zh' ? '了解光大动态与行业技术前沿' : 'Latest News & Industry Insights'}</h3>
        </div>

        {!preview && (
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-slate-100 p-1.5 rounded-2xl">
              {filters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => onFilterChange?.(f.value as any)}
                  className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    currentFilter === f.value 
                      ? 'bg-white text-blue-600 shadow-md' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8">
          {displayData.map((item) => (
            <div 
              key={item.id}
              onClick={() => onSelectNews(item.id)}
              className="group flex flex-col md:flex-row bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="md:w-1/3 lg:w-1/4 aspect-[4/3] relative overflow-hidden shrink-0">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 p-8 flex flex-col justify-center">
                <div className="flex items-center space-x-4 mb-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center ${
                    item.type === 'company' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-amber-500 text-white'
                  }`}>
                    <Tag size={10} className="mr-1.5" />
                    {item.type === 'company' ? t.nav.news_company : t.nav.news_industry}
                  </span>
                  <span className="flex items-center text-xs text-slate-400 font-bold uppercase tracking-widest">
                    <Calendar size={14} className="mr-1.5 text-blue-500" />
                    {item.date}
                  </span>
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-slate-500 leading-relaxed mb-6 line-clamp-2">
                  {item.summary}
                </p>
                <div className="flex items-center text-blue-600 font-bold text-sm group-hover:translate-x-2 transition-transform">
                  <span>{t.ui.read_full}</span>
                  <ChevronRight size={16} />
                </div>
              </div>
            </div>
          ))}
          {displayData.length === 0 && (
            <div className="py-20 text-center text-slate-400 font-medium">
              {language === 'zh' ? '该分类下暂无新闻动态' : 'No news in this category'}
            </div>
          )}
        </div>

        {preview && (
          <div className="mt-16 text-center">
            <button 
              onClick={onViewAll}
              className="inline-flex items-center space-x-3 text-blue-600 font-bold border-b-2 border-blue-600/20 pb-1 hover:border-blue-600 transition-all group"
            >
              <span>{t.ui.more_news}</span>
              <ArrowUpRight size={18} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsSection;
