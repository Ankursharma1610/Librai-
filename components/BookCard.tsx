
import React from 'react';
import { BookRecommendation } from '../types';

interface BookCardProps {
  book: BookRecommendation;
  index: number;
}

export const BookCard: React.FC<BookCardProps> = ({ book, index }) => {
  return (
    <div className="group relative flex flex-col md:flex-row bg-[#1a1f2e]/40 border border-slate-800/60 rounded-2xl overflow-hidden transition-all duration-500 hover:border-amber-500/40 hover:bg-[#1a1f2e]/60 hover:shadow-2xl hover:shadow-amber-900/10 active:scale-[0.99]">
      {/* Decorative Book Spine */}
      <div className="w-full md:w-3 bg-gradient-to-b from-amber-700/40 via-amber-600/40 to-amber-900/40 md:h-auto h-2 transition-all group-hover:from-amber-500 group-hover:to-amber-800"></div>
      
      <div className="flex-1 p-8 md:p-12 relative">
        {/* Subtle Background Pattern */}
        <div className="absolute top-0 right-0 p-8 text-slate-800 font-black text-9xl pointer-events-none opacity-5 serif select-none leading-none translate-x-4 -translate-y-4">
          {(index + 1).toString().padStart(2, '0')}
        </div>
        
        <div className="relative z-10">
          <header className="mb-6">
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 leading-[1.1] group-hover:text-amber-200 transition-colors serif tracking-tight">
              {book.title}
            </h3>
            <p className="text-xl text-amber-500/70 serif italic tracking-wide">
              by <span className="text-amber-500 font-medium not-italic">{book.author}</span>
            </p>
          </header>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {book.vibe.split(' ').map((word, i) => (
              <span key={i} className="px-3 py-1 bg-amber-500/5 text-amber-400/80 rounded border border-amber-500/10 text-[10px] font-bold uppercase tracking-[0.2em] mono">
                {word}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-4 h-px bg-slate-700"></span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold mono">Narrative Focus</span>
              </div>
              <p className="text-slate-300 text-lg leading-relaxed font-light">
                {book.hook}
              </p>
            </div>

            <div className="space-y-4 md:border-l md:border-slate-800/40 md:pl-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-4 h-px bg-amber-900/40"></span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500/60 font-bold mono">Librarian's Note</span>
              </div>
              <p className="text-slate-400 leading-relaxed italic text-base font-light">
                "{book.whyItFits}"
              </p>
            </div>
          </div>
          
          {/* Creative Interaction Prompt */}
          <div className="mt-10 flex items-center gap-6 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
             <button className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500 hover:text-amber-400 flex items-center gap-2 mono transition-colors">
               Explore Details 
               <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
             </button>
             <div className="h-px flex-1 bg-gradient-to-r from-amber-500/20 to-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
