
import React, { useState } from 'react';
import { Product, Language } from '../types';
import { ChevronLeft, ChevronRight, Phone, MessageCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { translations } from '../i18n/translations';

interface ProductDetailProps {
  product: Product;
  prevProductName?: string;
  nextProductName?: string;
  onBack: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onCategoryClick?: (category: string) => void;
  language: Language;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ 
  product, 
  prevProductName, 
  nextProductName, 
  onBack, 
  onPrev, 
  onNext,
  onCategoryClick,
  language
}) => {
  const [activeImage, setActiveImage] = useState(0);
  const gallery = product.gallery || [product.image];
  const t = translations[language].ui;
  const isZh = language === 'zh';

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumbs */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center text-sm">
          <button onClick={onBack} className="text-slate-500 hover:text-blue-600 flex items-center transition-colors">
            {translations[language].nav.products}
          </button>
          <span className="mx-2 text-slate-300">/</span>
          <button 
            onClick={() => onCategoryClick?.(product.category)}
            className="text-slate-500 hover:text-blue-600 transition-colors"
          >
            {product.category}
          </button>
          <span className="mx-2 text-slate-300">/</span>
          <span className="text-blue-600 font-medium">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 relative group">
              <img 
                src={gallery[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-contain p-8"
              />
              <button 
                onClick={() => setActiveImage((prev) => (prev > 0 ? prev - 1 : gallery.length - 1))}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={() => setActiveImage((prev) => (prev < gallery.length - 1 ? prev + 1 : 0))}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
              {gallery.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                    activeImage === idx ? 'border-blue-600 shadow-md' : 'border-slate-100 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Summary & Contact */}
          <div className="flex flex-col justify-center">
            <button 
              onClick={() => onCategoryClick?.(product.category)}
              className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full mb-4 self-start hover:bg-blue-100 transition-colors"
            >
              {product.category}
            </button>
            <h1 className="text-4xl font-bold text-slate-900 mb-6">{product.name}</h1>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              {product.description}
            </p>
            
            <div className="space-y-4 mb-10">
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">{isZh ? '核心规格' : 'Core Specs'}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.specs.map((spec, i) => (
                  <div key={i} className="flex items-center p-3 bg-slate-50 rounded-xl border border-slate-100 text-sm text-slate-700">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></div>
                    {spec}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:18868252593" 
                className="flex-1 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center space-x-3"
              >
                <Phone size={20} />
                <span>{isZh ? '询价热线' : 'Hotline'}: 18868252593</span>
              </a>
              <button className="flex-1 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center space-x-3">
                <MessageCircle size={20} />
                <span>{isZh ? '在线咨询' : 'Inquiry Online'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Full Details Content */}
        <div className="border-t border-slate-100 pt-16">
          <div className="flex border-b border-slate-200 mb-12">
            <button className="px-8 py-4 border-b-2 border-blue-600 text-blue-600 font-bold text-lg">
              {t.product_details}
            </button>
            <button className="px-8 py-4 text-slate-400 font-medium text-lg hover:text-slate-600 transition-colors">
              {t.tech_specs}
            </button>
            <button className="px-8 py-4 text-slate-400 font-medium text-lg hover:text-slate-600 transition-colors">
              {t.app_fields}
            </button>
          </div>

          <div className="max-w-4xl mx-auto space-y-12">
            <div className="prose prose-slate prose-lg max-w-none">
              <p className="text-slate-600 leading-[2] indent-8">
                {product.fullContent || (isZh ? '浙江光大阀门制造有限公司致力于研发、生产各类高质量工业阀门。本产品严格遵循国际质量标准制造，广泛应用于各个重要工业领域。' : 'Zhejiang Guangda Valve Manufacturing Co., Ltd. is committed to R&D and production of industrial valves. This product is strictly manufactured following international quality standards.')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {gallery.map((img, i) => (
                <div key={i} className="rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                  <img src={img} alt={`${product.name} detail ${i}`} className="w-full h-auto" />
                </div>
              ))}
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <p className="text-slate-600 leading-relaxed italic text-center">
                {isZh 
                  ? '“我们承诺，每一台光大阀门在出厂前都经过100%的压力测试与密封检验，确保工况安全运行。”'
                  : '"We promise that every Guangda valve undergoes 100% pressure and seal testing before delivery to ensure safety."'}
              </p>
            </div>
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-24 pt-8 border-t border-slate-100 flex justify-between items-center">
          <button 
            onClick={onPrev}
            className="flex items-center space-x-3 text-slate-400 hover:text-blue-600 transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <div className="text-left hidden sm:block">
              <div className="text-xs uppercase font-bold tracking-widest mb-1">{t.prev}</div>
              <div className="text-sm font-bold text-slate-700 group-hover:text-blue-600">
                {prevProductName || 'PREVIOUS'}
              </div>
            </div>
          </button>

          <button 
            onClick={onBack}
            className="text-slate-400 hover:text-blue-600 font-bold transition-all px-6 py-2 rounded-full border border-slate-200 hover:border-blue-600"
          >
            {t.back_catalog}
          </button>

          <button 
            onClick={onNext}
            className="flex items-center space-x-3 text-slate-400 hover:text-blue-600 transition-colors group text-right"
          >
            <div className="text-right hidden sm:block">
              <div className="text-xs uppercase font-bold tracking-widest mb-1">{t.next}</div>
              <div className="text-sm font-bold text-slate-700 group-hover:text-blue-600">
                {nextProductName || 'NEXT'}
              </div>
            </div>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
