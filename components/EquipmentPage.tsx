
import React from 'react';
import { Language } from '../types';
import { translations } from '../i18n/translations';
import { Settings, Cpu, Layers, Disc, Thermometer } from 'lucide-react';

interface EquipmentPageProps {
  language: Language;
}

const EquipmentPage: React.FC<EquipmentPageProps> = ({ language }) => {
  const t = translations[language].equipment_page;
  
  const equipment = [
    { title: t.item_1, desc: t.item_1_desc, icon: <Cpu size={32} />, img: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&q=80&w=800' },
    { title: t.item_2, desc: t.item_2_desc, icon: <Layers size={32} />, img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800' },
    { title: t.item_3, desc: t.item_3_desc, icon: <Disc size={32} />, img: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=800' },
    { title: t.item_4, desc: t.item_4_desc, icon: <Settings size={32} />, img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800' },
    { title: t.item_5, desc: t.item_5_desc, icon: <Thermometer size={32} />, img: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=800' }
  ];

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.title}</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            {t.desc}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {equipment.map((item, i) => (
            <div key={i} className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[16/10] overflow-hidden relative">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                  {item.icon}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EquipmentPage;
