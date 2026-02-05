
import React, { useState, useMemo } from 'react';
import { Product, Language } from '../types';
import { Search, Info, PackageX, X, ArrowUpRight } from 'lucide-react';
import { translations } from '../i18n/translations';

interface ProductSectionProps {
  onSelectProduct?: (id: string) => void;
  currentFilter?: string;
  onFilterChange?: (filter: string) => void;
  preview?: boolean;
  onViewAll?: () => void;
  language: Language;
  products: Product[];
}

const ProductSection: React.FC<ProductSectionProps> = ({ 
  onSelectProduct, 
  currentFilter,
  onFilterChange,
  preview = false,
  onViewAll,
  language,
  products
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const t = translations[language];
  const allLabel = t.ui.all;
  
  const categories = useMemo(() => [allLabel, ...Array.from(new Set(products.map(p => p.category)))], [allLabel, products]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = currentFilter === allLabel || product.category === currentFilter;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [currentFilter, searchQuery, allLabel, products]);

  const displayProducts = useMemo(() => {
    return preview ? filteredProducts.slice(0, 4) : filteredProducts;
  }, [filteredProducts, preview]);

  const handleClear = () => {
    setSearchQuery('');
  };

  return (
    <section className="py-24 bg-white" id="product-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">—— {translations[language].nav.products} ——</h2>
          <p className="text-xl text-slate-400 font-medium mb-4 uppercase tracking-tighter">PRODUCT CENTER</p>
          <h3 className="text-4xl font-bold text-slate-900 mb-6">{language === 'zh' ? '浙江光大 - 工业流体控制专家' : 'Guangda - Flow Control Experts'}</h3>
          <p className="text-slate-500 max-w-2xl mx-auto">
            {language === 'zh' 
              ? '从标准硬密封蝶阀到定制化电动控制方案，我们通过精密制造和全检流程，为电力、石油、化工等行业提供安全保障。'
              : 'From standard hard seal butterfly valves to customized control solutions, we ensure safety for power and petro industries through precision.'}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-16 space-y-8 lg:space-y-0">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => onFilterChange?.(cat)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  currentFilter === cat 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 -translate-y-0.5' 
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="flex items-center w-full lg:w-auto">
            <div className="relative flex items-stretch w-full lg:w-[360px] group bg-white border border-slate-200 rounded-2xl p-1.5 shadow-sm hover:shadow-md focus-within:shadow-lg focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-500/5 transition-all duration-300">
              <div className="flex items-center pl-3 pr-2">
                <Search className="text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              </div>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.ui.search_placeholder} 
                className="flex-grow bg-transparent border-none focus:outline-none focus:ring-0 text-slate-700 text-sm py-2"
              />
              {searchQuery && (
                <button onClick={handleClear} className="p-2 text-slate-300 hover:text-slate-500 transition-colors">
                  <X size={14} />
                </button>
              )}
              <button className="ml-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-xl font-bold text-sm hover:from-blue-700 hover:to-blue-800 transition-all shadow-md active:scale-95 whitespace-nowrap">
                {t.ui.search_btn}
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {displayProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayProducts.map(product => (
              <div key={product.id} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-blue-200 hover:shadow-2xl transition-all duration-500">
                <div className="aspect-square relative overflow-hidden bg-slate-50">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-blue-600 px-3 py-1 rounded-full text-[10px] font-bold shadow-sm uppercase tracking-wider border border-blue-100">
                    {product.category}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors leading-tight h-14 overflow-hidden">{product.name}</h3>
                  <p className="text-slate-500 text-sm line-clamp-2 mb-6 h-10 leading-relaxed">{product.description}</p>
                  <div className="space-y-2 mb-8 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    {product.specs.slice(0, 2).map((spec, i) => (
                      <div key={i} className="flex items-center text-[11px] text-slate-500 font-medium">
                        <div className="w-1.5 h-1.5 bg-blue-500/40 rounded-full mr-2.5"></div>
                        {spec}
                      </div>
                    ))}
                  </div>
                  <button onClick={() => onSelectProduct?.(product.id)} className="w-full py-3.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-blue-600 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-slate-900/10 hover:shadow-blue-600/20">
                    <Info size={16} />
                    <span>{t.ui.details}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200">
            <div className="flex flex-col items-center">
              <PackageX size={36} className="text-slate-300 mb-6" />
              <h4 className="text-2xl font-bold text-slate-800 mb-2">{language === 'zh' ? '未找到匹配的产品' : 'No products found'}</h4>
              <button onClick={() => { setSearchQuery(''); onFilterChange?.(allLabel); }} className="text-blue-600 font-bold">{language === 'zh' ? '重置所有筛选' : 'Reset filters'}</button>
            </div>
          </div>
        )}

        {preview && displayProducts.length > 0 && (
          <div className="mt-16 text-center">
            <button onClick={onViewAll} className="inline-flex items-center space-x-3 text-blue-600 font-bold border-b-2 border-blue-600/20 pb-1 hover:border-blue-600 transition-all group">
              <span>{t.ui.more_products}</span>
              <ArrowUpRight size={18} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSection;
