
import React from 'react';
import { CaseItem, Language } from '../types';
import { ChevronLeft, Calendar, Share2, Printer } from 'lucide-react';
import { translations } from '../i18n/translations';

interface CaseDetailProps {
  caseData: CaseItem;
  onBack: () => void;
  language: Language;
}

const CaseDetail: React.FC<CaseDetailProps> = ({ caseData, onBack, language }) => {
  const t = translations[language].ui;
  const isZh = language === 'zh';
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumb / Nav */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center text-slate-600 hover:text-blue-600 transition-colors font-medium text-sm"
          >
            <ChevronLeft size={18} className="mr-1" />
            {t.back_list}
          </button>
          <div className="flex items-center space-x-4 text-slate-400">
            <button className="hover:text-blue-600 transition-colors"><Share2 size={18} /></button>
            <button className="hover:text-blue-600 transition-colors"><Printer size={18} /></button>
          </div>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 pt-12">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
            {caseData.title}
          </h1>
          <div className="flex items-center justify-center space-x-6 text-sm text-slate-400">
            <div className="flex items-center">
              <Calendar size={14} className="mr-2" />
              <span>{caseData.date}</span>
            </div>
            <span>{isZh ? '来源：浙江光大阀门制造有限公司' : 'Source: Zhejiang Guangda Valve Manufacturing'}</span>
          </div>
        </header>

        {/* Featured Image */}
        <div className="rounded-2xl overflow-hidden shadow-2xl mb-12 bg-slate-100">
          <img 
            src={caseData.image} 
            alt={caseData.title} 
            className="w-full h-auto object-cover max-h-[500px]"
          />
        </div>

        {/* Content Section */}
        <div className="prose prose-slate prose-lg max-w-none">
          <p className="text-slate-600 leading-[2] mb-8 indent-8">
            {isZh 
              ? '浙江光大阀门制造有限公司从事阀门的研发、制造、销售与服务。创建于1992年，系国家电力公司电站配件供应网络成员单位、中石油能源一号网成员、中国化工装备总公司生产企业、中国阀协会员、中国建筑金属结构协会单位、中国工程建设产品推荐单位、科技型企业。'
              : 'Zhejiang Guangda Valve Manufacturing Co., Ltd. has been engaged in valve R&D, manufacturing, sales and service since 1992. It is a member unit of the supply network of National Power Corporation and CNPC Energy No. 1 Network.'}
          </p>
          <p className="text-slate-600 leading-[2] mb-8">
            {isZh
              ? '作为光大阀门的核心应用案例，本产品在严苛的工况环境下展现了卓越的密封性能与超长的使用寿命。我们持续致力于工业流体控制技术的革新，为电力、石油、石化、天然气等核心工业领域提供高标准、高可靠性的产品支持。'
              : 'As a key application case, this product demonstrates excellent sealing and long service life in harsh environments. We are committed to innovation in fluid control for power and petrochemical sectors.'}
          </p>
        </div>

        {/* Footer actions */}
        <div className="mt-16 pt-8 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="text-sm text-slate-400">
            {isZh ? '关键词：' : 'Keywords: '}
            <span className="text-blue-600">{isZh ? '光大阀门' : 'Guangda Valve'}</span>, 
            <span className="text-blue-600">{isZh ? '工业蝶阀' : 'Industrial Valve'}</span>, 
            <span className="text-blue-600">{isZh ? '流体控制' : 'Flow Control'}</span>
          </div>
          <button 
            onClick={onBack}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30"
          >
            {isZh ? '返回浏览更多案例' : 'View more cases'}
          </button>
        </div>
      </article>
    </div>
  );
};

export default CaseDetail;
