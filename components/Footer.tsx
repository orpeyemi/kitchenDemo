
import React from 'react';
import { Wifi, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onContinue: () => void;
}

const Footer: React.FC<FooterProps> = ({ onContinue }) => {
  return (
    <footer className="mt-20 border-t border-gray-200">
      <div className="max-w-4xl mx-auto py-20 px-6 text-center">
        <h3 className="text-3xl font-extrabold text-gray-900 mb-8">Ready to browse?</h3>
        
        <button 
          onClick={onContinue}
          className="inline-flex items-center gap-3 px-12 py-5 bg-gray-900 text-white font-black text-xl rounded-2xl shadow-2xl hover:bg-black transition-all active:scale-95 mb-10 group"
        >
          👉 Continue to Internet
          <Wifi className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        </button>

        <div className="flex flex-col items-center gap-3 text-gray-400">
          <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase">
            <ShieldCheck className="w-4 h-4" />
            Secure Connection Verified
          </div>
          <p className="text-sm font-medium">
            Powered by <span className="text-orange-600 font-bold">BistroFlow Wi-Fi</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
