
import React from 'react';
import { MessageCircle, Gift, Sparkles } from 'lucide-react';
import { MAMA_T_WHATSAPP } from '../constants';

const WhatsAppCapture: React.FC = () => {
  return (
    <section className="px-6 py-12">
      <div className="max-w-4xl mx-auto relative overflow-hidden bg-gradient-to-br from-green-600 to-emerald-800 rounded-[2.5rem] shadow-2xl p-10 md:p-16 text-white text-center">
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-black/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-lg mx-auto">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-3xl shadow-lg mb-8 animate-float">
            <Gift className="w-10 h-10 text-green-600" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">
            Get <span className="text-yellow-400">₦500 OFF</span> your next meal 🎉
          </h2>
          
          <p className="text-lg md:text-xl text-green-50/90 font-medium mb-10">
            Join our WhatsApp VIP list for exclusive weekly deals, secret menus, and immediate discounts.
          </p>

          <a 
            href={MAMA_T_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-green-700 text-xl font-extrabold rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 active:scale-95"
          >
            <MessageCircle className="w-6 h-6 fill-green-700" />
            👉 Chat on WhatsApp
            <Sparkles className="absolute -top-4 -right-4 w-8 h-8 text-yellow-300 animate-pulse" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhatsAppCapture;
