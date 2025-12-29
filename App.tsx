
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import MenuPreview from './components/MenuPreview';
import WhatsAppCapture from './components/WhatsAppCapture';
import PromoSection from './components/PromoSection';
import Footer from './components/Footer';
import AIConcierge from './components/AIConcierge';
import { Wifi, Loader2, CheckCircle2 } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'splash' | 'connecting'>('splash');
  const [progress, setProgress] = useState(0);

  const handleContinue = () => {
    setView('connecting');
    // Scroll to top for connection view
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewMenu = () => {
    const menuEl = document.getElementById('menu-preview');
    menuEl?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (view === 'connecting') {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            // In a real app, we would redirect here
            setTimeout(() => {
              alert("Connected! Welcome to the Internet.");
              setView('splash');
              setProgress(0);
            }, 1000);
            return 100;
          }
          return prev + Math.random() * 15;
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [view]);

  if (view === 'connecting') {
    return (
      <div className="fixed inset-0 bg-white z-[100] flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center">
          <div className="relative inline-flex items-center justify-center w-24 h-24 mb-8">
            <div className="absolute inset-0 bg-orange-500/10 rounded-full animate-ping"></div>
            <div className="relative bg-white border-2 border-orange-500 p-6 rounded-full">
              {progress < 100 ? (
                <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
              ) : (
                <CheckCircle2 className="w-10 h-10 text-green-500 animate-bounce" />
              )}
            </div>
          </div>
          
          <h2 className="text-3xl font-black text-gray-900 mb-2">
            {progress < 100 ? 'Authenticating...' : 'Access Granted!'}
          </h2>
          <p className="text-gray-500 font-medium mb-12">
            BistroFlow is securing your connection to Mama T's Wi-Fi.
          </p>

          <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden mb-6 shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-orange-400 to-orange-600 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between text-xs font-black text-gray-400 tracking-widest uppercase">
            <span>Encrypting Traffic</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen selection:bg-orange-200">
      <Hero 
        onContinue={handleContinue} 
        onViewMenu={handleViewMenu} 
      />
      
      <main>
        <MenuPreview onFullMenu={handleViewMenu} />
        
        <div className="bg-gray-50 py-10">
          <WhatsAppCapture />
        </div>
        
        <PromoSection />
      </main>

      <Footer onContinue={handleContinue} />
      
      {/* Interactive AI Floating Concierge */}
      <AIConcierge />

      {/* Persistent Navigation Context */}
      <div className="fixed top-0 left-0 right-0 p-4 z-50 pointer-events-none">
        <div className="max-w-6xl mx-auto flex justify-between items-center pointer-events-auto">
          <div className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg border border-white/50 flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
             <span className="text-xs font-black text-gray-900 tracking-tighter uppercase">Mama T's Kitchen</span>
          </div>
          
          <div className="bg-gray-900/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2 group cursor-pointer" onClick={handleContinue}>
             <span className="text-white text-xs font-black tracking-tighter uppercase">Get Online</span>
             <Wifi className="w-4 h-4 text-orange-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
