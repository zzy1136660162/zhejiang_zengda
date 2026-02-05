
import React from 'react';
import { NewsItem, Language } from '../types';
import { Calendar, User, Clock, Share2, Printer, ArrowLeft, Tag } from 'lucide-react';
import { translations } from '../i18n/translations';

interface NewsDetailProps {
  news: NewsItem;
  onBack: () => void;
  language: Language;
}

const NewsDetail: React.FC<NewsDetailProps> = ({ news, onBack, language }) => {
  const t = translations[language];
  const isZh = language === 'zh';
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumb / Nav */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center text-sm">
            <button onClick={onBack} className="text-slate-500 hover:text-blue-600 flex items-center transition-colors">
              {t.nav.news}
            </button>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-blue-600 font-medium">{isZh ? '详情' : 'Detail'}</span>
          </div>
          <div className="flex items-center space-x-4 text-slate-400">
            <button className="hover:text-blue-600 transition-colors"><Share2 size={18} /></button>
            <button className="hover:text-blue-600 transition-colors"><Printer size={18} /></button>
          </div>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 pt-20 lg:pt-28">
        <header className="mb-16">
          <div className="flex items-center space-x-4 mb-8">
            <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center shadow-sm ${
              news.type === 'company' 
                ? 'bg-blue-600 text-white' 
                : 'bg-amber-500 text-white'
            }`}>
              <Tag size={12} className="mr-2" />
              {news.type === 'company' ? t.nav.news_company : t.nav.news_industry}
            </span>
            <span className="text-slate-200 text-xl font-light">/</span>
            <div className="flex items-center text-slate-400 text-xs font-bold uppercase tracking-widest">
              <Calendar size={14} className="mr-2 text-blue-500" />
              {news.date}
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.15] mb-10">
            {news.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-10 gap-y-4 pb-10 border-b border-slate-100 text-sm text-slate-400 font-medium">
            <div className="flex items-center">
              <User size={16} className="mr-2.5 text-blue-500" />
              <span>{isZh ? '发布者：浙江光大阀门企宣部' : 'Publisher: Guangda PR Dept'}</span>
            </div>
            <div className="flex items-center">
              <Clock size={16} className="mr-2.5 text-blue-500" />
              <span>{isZh ? '阅读预计：5分钟' : 'Est. Reading: 5 min'}</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2.5"></span>
              <span>{isZh ? '状态：官方发布' : 'Status: Official Release'}</span>
            </div>
          </div>
        </header>

        <div className="prose prose-slate prose-lg max-w-none">
          {/* Summary Box */}
          <div className="bg-slate-50 rounded-3xl p-8 md:p-10 mb-12 border-l-8 border-blue-600 shadow-sm">
            <h3 className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-4">Summary</h3>
            <p className="text-slate-700 text-xl font-medium leading-relaxed italic">
              “ {news.summary} ”
            </p>
          </div>

          <div className="text-slate-600 leading-[2] space-y-10 text-lg md:text-xl">
            <p className="indent-10">
              {news.content || (isZh ? '浙江光大阀门制造有限公司作为国内工业阀门领域的领军企业，始终坚持以技术创新驱动产业高质量发展。在最新的流体控制技术研究中，我们针对不同行业客户的需求，对硬密封结构、信号反馈机制以及阀体材料进行了全方位的优化。' : 'Guangda Valve is a leading enterprise in industrial valves, driving growth through innovation. Our latest research optimizes hard seals, feedback mechanisms, and materials to meet diverse industrial needs.')}
            </p>
          </div>
        </div>

        <div className="mt-24 pt-10 border-t border-slate-100 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center space-x-3 text-slate-400 hover:text-blue-600 transition-colors font-bold group"
          >
            <ArrowLeft size={22} className="group-hover:-translate-x-1 transition-transform" />
            <span>{isZh ? '返回新闻中心' : 'Back to news'}</span>
          </button>
        </div>
      </article>
    </div>
  );
};

export default NewsDetail;
