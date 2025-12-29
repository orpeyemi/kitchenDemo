
import React, { useState } from 'react';
import { Bot, Send, X, Loader2, Sparkles } from 'lucide-react';
import { getMenuRecommendation } from '../services/geminiService';

const AIConcierge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    setResponse(null);
    const result = await getMenuRecommendation(input);
    setResponse(result || "I couldn't get a recommendation right now. Try our Jollof!");
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-3 bg-gray-900 text-white p-4 rounded-3xl shadow-2xl hover:scale-105 transition-all"
        >
          <div className="bg-orange-500 p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <Bot className="w-6 h-6" />
          </div>
          <span className="font-bold pr-2 hidden md:block">AI Foodie Concierge</span>
        </button>
      ) : (
        <div className="glass w-[90vw] max-w-md rounded-[2.5rem] shadow-3xl border border-white/50 overflow-hidden animate-fade-in">
          <div className="bg-gray-900 p-6 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-orange-500 p-2 rounded-xl">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-white font-bold leading-none">Mama T's Concierge</h4>
                <p className="text-gray-400 text-xs mt-1">Ask me for a recommendation!</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6">
            <div className="bg-gray-50 rounded-3xl p-4 min-h-[150px] flex flex-col justify-center mb-6">
              {isLoading ? (
                <div className="flex flex-col items-center gap-3 text-orange-500">
                  <Loader2 className="w-8 h-8 animate-spin" />
                  <p className="text-sm font-bold">Thinking of the perfect dish...</p>
                </div>
              ) : response ? (
                <div className="animate-fade-in">
                  <p className="text-gray-800 font-medium italic text-lg leading-relaxed">
                    "{response}"
                  </p>
                </div>
              ) : (
                <p className="text-gray-400 text-center text-sm font-medium">
                  "I'm hungry for something spicy..." <br/>
                  "What's your best value deal?" <br/>
                  "I want something light."
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Talk to our AI..."
                className="w-full bg-white border-2 border-gray-100 rounded-2xl py-4 pl-6 pr-14 focus:border-orange-500 focus:outline-none transition-all font-medium"
              />
              <button 
                type="submit"
                disabled={isLoading}
                className="absolute right-2 top-2 bg-gray-900 text-white p-2.5 rounded-xl hover:bg-orange-500 disabled:opacity-50 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIConcierge;
