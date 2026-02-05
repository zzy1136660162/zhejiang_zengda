
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import ProductDetail from './components/ProductDetail';
import CaseSection from './components/CaseSection';
import CaseDetail from './components/CaseDetail';
import NewsSection from './components/NewsSection';
import NewsDetail from './components/NewsDetail';
import AboutSection from './components/AboutSection';
import QualityPage from './components/QualityPage';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import { NavigationTab, Language } from './types';
import { Mail, Phone, MapPin, CheckCircle, User } from 'lucide-react';
import { translations } from './i18n/translations';
import { contentData } from './i18n/contentData';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>(NavigationTab.HOME);
  const [language, setLanguage] = useState<Language>('zh');
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  
  const currentTranslations = translations[language];
  const currentContent = contentData[language];

  const [productFilter, setProductFilter] = useState(currentTranslations.ui.all);
  const [newsFilter, setNewsFilter] = useState<'all' | 'company' | 'industry'>('all');

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setProductFilter(translations[lang].ui.all);
  };

  const handleCaseSelect = (id: string) => {
    setSelectedCaseId(id);
    setActiveTab(NavigationTab.CASE_DETAIL);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductSelect = (id: string) => {
    setSelectedProductId(id);
    setActiveTab(NavigationTab.PRODUCT_DETAIL);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsSelect = (id: string) => {
    setSelectedNewsId(id);
    setActiveTab(NavigationTab.NEWS_DETAIL);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsCategorySelect = (category: 'all' | 'company' | 'industry') => {
    setNewsFilter(category);
    setActiveTab(NavigationTab.NEWS);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategorySelect = (category: string) => {
    setProductFilter(category);
    setActiveTab(NavigationTab.PRODUCTS);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tab: NavigationTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (activeTab) {
      case NavigationTab.HOME:
        return (
          <>
            <Hero language={language} onExplore={handleTabChange} />
            <FeatureSection language={language} />
            <ProductSection 
              language={language}
              onSelectProduct={handleProductSelect} 
              currentFilter={productFilter}
              onFilterChange={setProductFilter}
              preview={true}
              onViewAll={() => handleTabChange(NavigationTab.PRODUCTS)}
              products={currentContent.products}
            />
            <CaseSection 
              language={language}
              onSelectCase={handleCaseSelect} 
              onViewAll={() => handleTabChange(NavigationTab.CASES)}
              cases={currentContent.cases}
            />
            <AboutSection language={language} />
            <NewsSection 
              language={language}
              preview 
              onSelectNews={handleNewsSelect} 
              onViewAll={() => handleTabChange(NavigationTab.NEWS)} 
              newsData={currentContent.news}
            />
            <QualityHighlight language={language} onLearnMore={() => handleTabChange(NavigationTab.QUALITY)} />
            <ContactBrief language={language} onContact={() => handleTabChange(NavigationTab.CONTACT)} />
          </>
        );
      case NavigationTab.PRODUCTS:
        return (
          <div className="pt-20">
            <ProductSection 
              language={language}
              onSelectProduct={handleProductSelect} 
              currentFilter={productFilter}
              onFilterChange={setProductFilter}
              products={currentContent.products}
            />
          </div>
        );
      case NavigationTab.PRODUCT_DETAIL:
        const product = currentContent.products.find(p => p.id === selectedProductId);
        if (!product) {
          setActiveTab(NavigationTab.PRODUCTS);
          return null;
        }
        const products = currentContent.products;
        const pIndex = products.findIndex(p => p.id === selectedProductId);
        const prevProduct = products[pIndex > 0 ? pIndex - 1 : products.length - 1];
        const nextProduct = products[pIndex < products.length - 1 ? pIndex + 1 : 0];
        
        return (
          <div className="pt-20">
            <ProductDetail 
              language={language}
              product={product} 
              prevProductName={prevProduct.name}
              nextProductName={nextProduct.name}
              onBack={() => setActiveTab(NavigationTab.PRODUCTS)} 
              onPrev={() => handleProductSelect(prevProduct.id)}
              onNext={() => handleProductSelect(nextProduct.id)}
              onCategoryClick={handleCategorySelect}
            />
          </div>
        );
      case NavigationTab.NEWS:
        return (
          <div className="pt-20">
            <NewsSection 
              language={language}
              onSelectNews={handleNewsSelect} 
              currentFilter={newsFilter}
              onFilterChange={setNewsFilter}
              newsData={currentContent.news}
            />
          </div>
        );
      case NavigationTab.NEWS_DETAIL:
        const news = currentContent.news.find(n => n.id === selectedNewsId);
        if (!news) {
          setActiveTab(NavigationTab.NEWS);
          return null;
        }
        return (
          <div className="pt-20">
            <NewsDetail language={language} news={news} onBack={() => setActiveTab(NavigationTab.NEWS)} />
          </div>
        );
      case NavigationTab.CASES:
        return (
          <div className="pt-20">
            <CaseSection language={language} fullPage onSelectCase={handleCaseSelect} cases={currentContent.cases} />
          </div>
        );
      case NavigationTab.CASE_DETAIL:
        const caseData = currentContent.cases.find(c => c.id === selectedCaseId);
        if (!caseData) {
          setActiveTab(NavigationTab.CASES);
          return null;
        }
        return (
          <div className="pt-20">
            <CaseDetail 
              language={language}
              caseData={caseData} 
              onBack={() => setActiveTab(NavigationTab.CASES)} 
            />
          </div>
        );
      case NavigationTab.ABOUT:
        return (
          <div className="pt-20">
            <AboutSection language={language} />
          </div>
        );
      case NavigationTab.QUALITY:
        return (
          <div className="pt-20">
            <QualityPage language={language} />
          </div>
        );
      case NavigationTab.CONTACT:
        return (
          <div className="pt-20">
            <ContactPage language={language} />
          </div>
        );
      default:
        return <Hero language={language} onExplore={handleTabChange} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
        language={language}
        onLanguageChange={handleLanguageChange}
        onNewsCategorySelect={handleNewsCategorySelect}
      />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer language={language} setActiveTab={handleTabChange} />
      <AIAssistant language={language} />
    </div>
  );
};

const FeatureSection = ({ language }: { language: Language }) => {
  const isZh = language === 'zh';
  const features = [
    {
      title: isZh ? "精密制造" : "Precision Mfg",
      desc: isZh ? "自建化学成分分析室，配备进口光谱分析仪及全自动加工专机，确保产品卓越精度。" : "In-house lab with imported spectrometers and CNC machinery ensures superior product accuracy.",
    },
    {
      title: isZh ? "全检出厂" : "100% Inspected",
      desc: isZh ? "严遵API、GB、JIS等国际标准。100%压力强度及密封测试，获TS、API、CE多项认证。" : "Strictly compliant with API, GB, JIS standards. Full pressure and seal tests with international certifications.",
    },
    {
      title: isZh ? "全案服务" : "Full-Cycle Service",
      desc: isZh ? "从研发设计、精密铸造到售后维保，为电力、石油、化工等行业提供闭环流控方案。" : "From R&D to maintenance, providing full control solutions for power, oil, and gas industries.",
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <div key={i} className="group p-8 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
              <div className="bg-blue-600 text-white p-4 rounded-xl shadow-lg mb-6 w-fit"><CheckCircle /></div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{f.title}</h3>
              <p className="text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const QualityHighlight = ({ language, onLearnMore }: { language: Language, onLearnMore: () => void }) => {
  const isZh = language === 'zh';
  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-3">{isZh ? '质量基石' : 'Quality Foundation'}</h2>
            <h3 className="text-4xl font-bold mb-8">{isZh ? '全套检验设备，成就工业级安全' : 'Complete Testing Equipment for Industrial Safety'}</h3>
            <p className="text-slate-400 mb-10 text-lg leading-relaxed">
              {isZh ? '公司拥有等离子堆焊、全自动气体保护焊、超频真空热处理等600多台加工设备。配备全自动测厚仪、碳硫仪、X/Y射线探伤等高端检具。' : 'With over 600 sets of equipment including plasma welding and vacuum heat treatment, we ensure safety through advanced ultrasonic and X-ray testing.'}
            </p>
            <div className="space-y-6 mb-10">
              {[
                isZh ? "API、BS、DIN、JIS 多国标准设计" : "Designed to API, BS, DIN, JIS standards",
                isZh ? "进口光谱分析仪（化学成分全控）" : "Imported spectrometers for chemical control",
                isZh ? "TS/CE/API 国际通行证保障" : "TS, CE, API international certifications",
                isZh ? "耐-196℃至1200℃极端工况测试" : "Testing for -196°C to 1200°C conditions"
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <CheckCircle className="text-blue-500" size={24} />
                  <span className="text-slate-200 font-medium">{item}</span>
                </div>
              ))}
            </div>
            <button 
              onClick={onLearnMore}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all"
            >
              {isZh ? '查看详细检测流程' : 'View Full Inspection Process'}
            </button>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&q=80&w=400" className="rounded-2xl w-full h-64 object-cover" alt="Testing" />
            <img src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=400" className="rounded-2xl w-full h-64 object-cover mt-8" alt="Details" />
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactBrief = ({ language, onContact }: { language: Language, onContact: () => void }) => {
  const isZh = language === 'zh';
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-blue-600 rounded-2xl p-12 md:p-20 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-[120px] opacity-30 -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="text-white max-w-xl text-center lg:text-left">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">{isZh ? '获取专业流体控制方案咨询' : 'Get Professional Consulting'}</h3>
            <p className="text-blue-100 text-lg">
              {isZh ? '从标准闸阀到高端哈氏合金定制，光大阀门专家团队竭诚为您服务。' : 'From standard gate valves to high-end alloy customization, our experts are here to help.'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onContact}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:shadow-xl transition-all hover:-translate-y-1"
            >
              {isZh ? '立即提交咨询' : 'Inquire Now'}
            </button>
            <a href="tel:18868252593" className="bg-blue-700 text-white border border-blue-500/50 px-8 py-4 rounded-xl font-bold hover:bg-blue-800 transition-all text-center">
              {isZh ? '周经理' : 'Mr. Zhou'}: 18868252593
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactPage = ({ language }: { language: Language }) => {
  const isZh = language === 'zh';
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-8">{isZh ? '联系我们' : 'Contact Us'}</h2>
            <p className="text-slate-500 mb-12">
              {isZh ? '我们重视每一位客户的反馈和需求。不论您是在寻找标准件还是特殊材质阀门，周经理及我们的技术团队将为您提供最优惠的价格与最专业的建议。' : 'We value your inquiries. Our team led by Mr. Zhou offers professional advice and competitive pricing for both standard and custom valves.'}
            </p>
            <div className="space-y-8">
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-600 border border-slate-100">
                  <User size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-400 uppercase font-bold tracking-widest">{isZh ? '联系人' : 'Contact'}</div>
                  <div className="text-lg font-bold text-slate-900">{isZh ? '周经理' : 'Mr. Zhou'}</div>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-600 border border-slate-100">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-400 uppercase font-bold tracking-widest">{isZh ? '联系电话' : 'Hotline'}</div>
                  <div className="text-lg font-bold text-slate-900">18868252593</div>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-600 border border-slate-100">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-400 uppercase font-bold tracking-widest">{isZh ? '电子邮箱' : 'Email'}</div>
                  <div className="text-lg font-bold text-slate-900">907709948@qq.com</div>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-600 border border-slate-100">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-sm text-slate-400 uppercase font-bold tracking-widest">{isZh ? '公司地址' : 'Address'}</div>
                  <div className="text-lg font-bold text-slate-900">{isZh ? '浙江省温州市鹿城区渔藤路776号' : 'No. 776 Yuteng Road, Wenzhou, Zhejiang'}</div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 rounded-2xl p-10 border border-slate-100 shadow-sm">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">{isZh ? '您的姓名' : 'Your Name'}</label>
                  <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder={isZh ? "张先生" : "Mr. Zhang"} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">{isZh ? '联系电话' : 'Phone'}</label>
                  <input type="tel" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder="138XXXX1234" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">{isZh ? '所属公司' : 'Company'}</label>
                <input type="text" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder={isZh ? "XX化工设备有限公司" : "Company Name"} />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">{isZh ? '产品需求 (闸阀、止回阀等)' : 'Requirement'}</label>
                <textarea rows={4} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" placeholder={isZh ? "请简述您的产品需求、工况环境、材质要求..." : "Please describe your needs..."}></textarea>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-all">
                {isZh ? '立即发送询价单' : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default App;
