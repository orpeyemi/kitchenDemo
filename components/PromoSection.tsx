
import React from 'react';
import { Clock, Beer } from 'lucide-react';

const PromoSection: React.FC = () => {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 items-center bg-orange-100 rounded-[2rem] p-8 md:p-12 border-2 border-dashed border-orange-300">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-200 text-orange-800 rounded-full text-sm font-bold mb-4 uppercase tracking-wider">
            <Clock className="w-4 h-4" />
            Limited Time Offer
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">Happy Hour: 4pm – 6pm</h2>
          <p className="text-xl font-bold text-orange-600">Buy 1 Get 1 Free on Drinks 🍹</p>
        </div>
        
        <div className="relative group">
          <div className="absolute inset-0 bg-orange-500 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <div className="relative bg-white p-8 rounded-full shadow-lg border-4 border-orange-500 animate-float">
             <Beer className="w-16 h-16 text-orange-500" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;
