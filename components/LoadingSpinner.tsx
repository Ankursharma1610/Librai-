
import React, { useState, useEffect } from 'react';

const MESSAGES = [
  "Awakening the digital consciousness...",
  "Searching the infinite shelves...",
  "Consulting the ghosts of literature past...",
  "Translating your soul's current frequency...",
  "Unlocking the forbidden archives...",
  "Curating a symphony of pages...",
];

export const LoadingSpinner: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-24 space-y-12">
      <div className="relative">
        {/* Artistic Loader */}
        <div className="w-32 h-32 relative">
           <div className="absolute inset-0 border-[1px] border-amber-500/10 rounded-full"></div>
           <div className="absolute inset-2 border-[1px] border-amber-500/20 rounded-full animate-[spin_3s_linear_infinite]"></div>
           <div className="absolute inset-4 border-[1px] border-amber-500/40 rounded-full animate-[spin_2s_linear_infinite_reverse]"></div>
           <div className="absolute inset-[3rem] bg-amber-500 rounded-full shadow-[0_0_40px_rgba(245,158,11,0.4)] animate-pulse"></div>
        </div>
      </div>
      
      <div className="text-center space-y-4 max-w-xs">
        <p className="text-amber-200/90 font-medium italic animate-fade-in-out serif text-2xl tracking-tight leading-snug">
          {MESSAGES[msgIndex]}
        </p>
        <div className="flex justify-center gap-1.5">
           <div className="w-1 h-1 bg-amber-500/40 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
           <div className="w-1 h-1 bg-amber-500/40 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
           <div className="w-1 h-1 bg-amber-500/40 rounded-full animate-bounce"></div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in-out {
          0%, 100% { opacity: 0; transform: translateY(5px); filter: blur(2px); }
          10%, 90% { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .animate-fade-in-out {
          animation: fade-in-out 2.8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
