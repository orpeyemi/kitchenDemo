
import React from 'react';
import { Wifi, Utensils, ArrowRight } from 'lucide-react';

interface HeroProps {
  onContinue: () => void;
  onViewMenu: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContinue, onViewMenu }) => {
  return (
    <div className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 scale-110"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-gray-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 text-center max-w-2xl animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-orange-500/20 backdrop-blur-md rounded-full border border-orange-500/30 text-orange-200 text-sm font-semibold tracking-wide">
          <Wifi className="w-4 h-4 animate-pulse" />
          FREE WI-FI CONNECTED
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-xl">
          Welcome to <br/>
          <span className="text-orange-500">Mama T’s Kitchen 🍽️</span>
        </h1>
        
        <p className="text-xl text-gray-200 mb-10 font-medium max-w-lg mx-auto leading-relaxed">
          Enjoy free Wi-Fi while you explore our menu and special offers.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={onViewMenu}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white text-orange-600 font-bold rounded-2xl shadow-xl hover:bg-orange-50 transition-all active:scale-95 group"
          >
            <Utensils className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            View Menu
          </button>
          <button 
            onClick={onContinue}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 text-white font-bold rounded-2xl shadow-xl hover:bg-orange-600 transition-all active:scale-95 group"
          >
            Continue to Internet
            <Wifi className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Floating Badge */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowRight className="w-6 h-6 text-gray-400 rotate-90" />
      </div>
    </div>
  );
};

export default Hero;
