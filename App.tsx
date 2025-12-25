
import React, { useState, useRef } from 'react';
import { UserPreferences, BookRecommendation } from './types';
import { PreferenceForm } from './components/PreferenceForm';
import { BookCard } from './components/BookCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { getBookRecommendations } from './services/geminiService';

const App: React.FC = () => {
  const [preferences, setPreferences] = useState<UserPreferences>({
    genres: '',
    favorites: '',
    themes: '',
    customThemes: '',
    avoid: '',
    mood: '',
  });
  const [recommendations, setRecommendations] = useState<BookRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const data = await getBookRecommendations(preferences);
      setRecommendations(data);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError('The archives are momentarily sealed. Please verify your connection.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative bg-[#0a0c10] overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[60%] bg-amber-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/linen.png')] opacity-[0.03]"></div>
      </div>

      <main className="relative z-10">
        {/* Fullscreen Hero Header */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center reveal">
          <div className="mb-8 inline-flex items-center gap-3 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-amber-500/80 mono">Personalized Curation v4.0</span>
          </div>
          
          <h1 className="text-8xl md:text-[12rem] font-black tracking-tighter text-white serif italic mb-6 leading-none select-none">
            The <span className="text-amber-500">Librarian</span>
          </h1>
          
          <p className="max-w-xl text-lg md:text-xl text-slate-400 font-light leading-relaxed mb-12 tracking-wide">
            Transcend the ordinary algorithm. Share your soul's current literary appetite, and let our curator traverse the <span className="text-amber-200/80 italic serif">infinite archives</span> for your next chapter.
          </p>

          <button 
            onClick={() => document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' })}
            className="group flex flex-col items-center gap-4 transition-all"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-slate-500 group-hover:text-amber-500 transition-colors mono">Begin Inquiry</span>
            <div className="w-px h-24 bg-gradient-to-b from-amber-500/50 to-transparent group-hover:h-32 transition-all duration-700"></div>
          </button> section
        </section>

        {/* Main Workspace */}
        <section id="workspace" className="max-w-7xl mx-auto px-6 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Inquiry Side */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="sticky top-12">
              <div className="mb-12">
                <h2 className="text-4xl font-bold text-white serif italic mb-4">Curator's Ledger</h2>
                <div className="h-px w-12 bg-amber-500 mb-6"></div>
                <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                  Provide the coordinates for your journey. The more precise your tastes, the more accurate the artifact discovery.
                </p>
              </div>

              <PreferenceForm 
                preferences={preferences} 
                setPreferences={setPreferences} 
                onSubmit={handleSubmit}
                isLoading={isLoading}
              />
            </div>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-7 xl:col-span-8 min-h-[600px]" ref={resultsRef}>
            {isLoading && (
              <div className="h-full flex items-center justify-center">
                <LoadingSpinner />
              </div>
            )}
            
            {error && (
              <div className="bg-red-500/5 border border-red-500/20 p-16 rounded-3xl text-red-400 text-center animate-shake backdrop-blur-md">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="serif text-3xl mb-4">A Muted Archive</h3>
                <p className="text-slate-400 font-light max-w-sm mx-auto">{error}</p>
                <button onClick={() => window.location.reload()} className="mt-8 text-xs font-bold uppercase tracking-widest text-red-400 underline decoration-red-500/30 hover:decoration-red-400 transition-all">Retry Access</button>
              </div>
            )}

            {!isLoading && recommendations.length > 0 && (
              <div className="space-y-16 animate-slide-up">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-12">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-amber-500/60 mono mb-3 block">Access Granted</span>
                    <h2 className="text-6xl font-black text-white serif italic">The Selection</h2>
                  </div>
                  <div className="text-slate-600 mono text-xs uppercase tracking-widest">
                    Matched Artifacts: 0{recommendations.length}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 gap-12">
                  {recommendations.map((book, idx) => (
                    <BookCard key={idx} book={book} index={idx} />
                  ))}
                </div>
                
                <div className="pt-12 text-center">
                   <button 
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="group inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.4em] text-slate-500 hover:text-amber-500 transition-all"
                   >
                     <span className="w-8 h-px bg-slate-800 group-hover:w-12 group-hover:bg-amber-500 transition-all"></span>
                     New Inquiry
                     <span className="w-8 h-px bg-slate-800 group-hover:w-12 group-hover:bg-amber-500 transition-all"></span>
                   </button>
                </div>
              </div>
            )}

            {!isLoading && recommendations.length === 0 && !error && (
              <div className="h-full flex flex-col items-center justify-center py-20 px-12 relative group">
                <div className="absolute inset-0 border border-slate-800/40 rounded-[4rem] group-hover:border-amber-500/10 transition-colors duration-1000"></div>
                
                <div className="relative w-32 h-44 border border-slate-800 rounded-lg flex flex-col p-4 mb-8 opacity-20 transform -rotate-6 transition-transform group-hover:rotate-0 duration-700">
                  <div className="w-full h-1 bg-slate-800 mb-2"></div>
                  <div className="w-3/4 h-1 bg-slate-800 mb-6"></div>
                  <div className="flex-1 border-2 border-dashed border-slate-800 rounded"></div>
                </div>

                <h3 className="text-3xl font-bold text-slate-700 mb-4 serif italic">Manifest Your Shelf</h3>
                <p className="text-center text-slate-500 font-light max-w-sm leading-relaxed">
                  The archives remain dormant until your profile is complete. Submit the ledger on the left to invoke the curation.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="py-24 border-t border-slate-900/50 bg-black/40 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-4">
              <span className="text-2xl font-bold text-white serif italic">The Librarian</span>
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500/40"></div>
              <span className="text-[10px] mono text-slate-600 uppercase tracking-widest">© 2025 Neural Codex Archives</span>
           </div>
           <p className="text-slate-600 text-xs font-light tracking-wide italic">
             "So many books, so little time." — Frank Zappa
           </p>
        </div>
      </footer>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
          20%, 40%, 60%, 80% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.6s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default App;
