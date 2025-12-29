
import React from 'react';
import { MENU_ITEMS } from '../constants';
import { ChevronRight } from 'lucide-react';

interface MenuPreviewProps {
  onFullMenu: () => void;
}

const MenuPreview: React.FC<MenuPreviewProps> = ({ onFullMenu }) => {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto" id="menu-preview">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-sm font-bold text-orange-600 tracking-widest uppercase mb-2">Our Specialties</h2>
          <h3 className="text-4xl font-extrabold text-gray-900">Today’s Popular Dishes</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {MENU_ITEMS.map((item) => (
          <div key={item.id} className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div className="h-56 overflow-hidden relative">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-white font-bold text-sm">
                {item.price}
              </div>
            </div>
            <div className="p-6">
              <h4 className="text-xl font-bold mb-2 group-hover:text-orange-600 transition-colors">{item.name}</h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{item.description}</p>
              <div className="h-1 w-full bg-gray-50 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 w-0 group-hover:w-full transition-all duration-500"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button 
          onClick={onFullMenu}
          className="inline-flex items-center gap-2 text-lg font-bold text-orange-600 hover:text-orange-700 transition-colors group"
        >
          👉 View Full Menu
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
};

export default MenuPreview;
