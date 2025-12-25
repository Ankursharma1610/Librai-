
import React, { useState, useRef, useEffect } from 'react';
import { UserPreferences } from '../types';

interface PreferenceFormProps {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

interface FieldOption {
  id: string;
  label: string;
  options: string[];
}

const FIELD_DATA: Partial<Record<keyof UserPreferences, FieldOption>> = {
  genres: {
    id: 'genres',
    label: 'Favorite Genres',
    options: [
      'Sci-Fi', 'High Fantasy', 'Cyberpunk', 'Dystopian', 'Noir', 'Psychological Thriller', 
      'Historical Fiction', 'Magical Realism', 'Dark Academia', 'Cozy Mystery', 
      'Indian Mythological Fiction', 'Post-Colonial Literature', 'Southern Gothic', 'Space Opera', 'Satire'
    ]
  },
  favorites: {
    id: 'favorites',
    label: 'Inspirational Authors/Books',
    options: [
      'Arundhati Roy', 'Amitav Ghosh', 'Jhumpa Lahiri', 'Vikram Seth', 'Amish Tripathi', 
      'R.K. Narayan', 'Donna Tartt', 'Andy Weir', 'Blake Crouch', 'Neil Gaiman', 
      'Madeline Miller', 'Haruki Murakami', 'Kazuo Ishiguro', 'Emily St. John Mandel'
    ]
  },
  themes: {
    id: 'themes',
    label: 'Themes & Tropes',
    options: [
      'Found Family', 'Enemies to Lovers', 'Political Intrigue', 'Slow Burn', 
      'Partition History', 'Diasporic Identity', 'Dharmic Epic', 'Academic Obsession', 
      'Race Against Time', 'Unreliable Narrator', 'Small Town Secrets', 'Cosmic Horror'
    ]
  },
  avoid: {
    id: 'avoid',
    label: 'What to Avoid',
    options: [
      'Excessive Gore', 'Sad Endings', 'First-Person Narrration', 'Cliffhangers', 
      'Insta-love', 'Graphic Violence', 'Love Triangles', 'Grimdark Atmosphere'
    ]
  },
  mood: {
    id: 'mood',
    label: 'Reading Mood',
    options: [
      'Fast-paced & Light', 'Heavy & Emotional', 'Cerebral & Smart', 
      'Atmospheric & Haunting', 'Cozy & Warm', 'Lyrical & Dreamy', 'Gritty & Tense'
    ]
  }
};

const THEME_EXAMPLES = ['Found Family', 'Political Intrigue', 'Unreliable Narrator'];
const CUSTOM_THEME_EXAMPLE = "Gothic atmosphere, nonlinear timelines, found footage style";

const SURPRISE_SAMPLES: UserPreferences[] = [
  {
    genres: "Indian Mythological Fiction, High Fantasy",
    favorites: "Amish Tripathi, Madeline Miller",
    themes: "Dharmic Epic, Found Family",
    customThemes: "Ancient artifacts, Divine intervention",
    avoid: "Modern Technology",
    mood: "Atmospheric & Haunting"
  },
  {
    genres: "Post-Colonial Literature, Historical Fiction",
    favorites: "Amitav Ghosh, Arundhati Roy",
    themes: "Partition History, Cultural Heritage",
    customThemes: "Loss of language, ancestral memories",
    avoid: "First-Person Narration",
    mood: "Heavy & Emotional"
  },
  {
    genres: "Sci-Fi, Psychological Thriller",
    favorites: "Project Hail Mary, Blake Crouch",
    themes: "Race Against Time, Isolated Settings",
    customThemes: "Memory manipulation, Quantum entanglement",
    avoid: "High Fantasy jargon",
    mood: "Fast-paced & Light"
  }
];

export const PreferenceForm: React.FC<PreferenceFormProps> = ({ preferences, setPreferences, onSubmit, isLoading }) => {
  const [activeField, setActiveField] = useState<keyof UserPreferences | null>(null);
  const dropdownRef = useRef<HTMLFormElement>(null);
  
  // Track if examples are applied for revert functionality
  const [examplesApplied, setExamplesApplied] = useState({ themes: false, customThemes: false });
  const [previousStates, setPreviousStates] = useState({ themes: '', customThemes: '' });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveField(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = (field: keyof UserPreferences, value: string) => {
    const currentValues = preferences[field] ? preferences[field].split(', ').filter(v => v.length > 0) : [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    
    setPreferences(prev => ({
      ...prev,
      [field]: newValues.join(', ')
    }));
  };

  const handleSurpriseMe = (e: React.MouseEvent) => {
    e.preventDefault();
    const randomSample = SURPRISE_SAMPLES[Math.floor(Math.random() * SURPRISE_SAMPLES.length)];
    setPreferences(randomSample);
    setActiveField(null);
  };

  const toggleThemeExamples = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (examplesApplied.themes) {
      setPreferences(prev => ({ ...prev, themes: previousStates.themes }));
      setExamplesApplied(prev => ({ ...prev, themes: false }));
    } else {
      setPreviousStates(prev => ({ ...prev, themes: preferences.themes }));
      setPreferences(prev => ({ ...prev, themes: THEME_EXAMPLES.join(', ') }));
      setExamplesApplied(prev => ({ ...prev, themes: true }));
    }
  };

  const toggleCustomThemeExamples = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (examplesApplied.customThemes) {
      setPreferences(prev => ({ ...prev, customThemes: previousStates.customThemes }));
      setExamplesApplied(prev => ({ ...prev, customThemes: false }));
    } else {
      setPreviousStates(prev => ({ ...prev, customThemes: preferences.customThemes }));
      setPreferences(prev => ({ ...prev, customThemes: CUSTOM_THEME_EXAMPLE }));
      setExamplesApplied(prev => ({ ...prev, customThemes: true }));
    }
  };

  const renderSelectField = (fieldKey: keyof UserPreferences) => {
    const field = FIELD_DATA[fieldKey];
    if (!field) return null;
    const selectedList = preferences[fieldKey] ? preferences[fieldKey].split(', ').filter(v => v.length > 0) : [];
    const isActive = activeField === fieldKey;

    return (
      <div className="relative mb-6" key={fieldKey}>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-semibold text-amber-500 uppercase tracking-wider serif">
            {field.label}
          </label>
          {fieldKey === 'themes' && (
            <button
              onClick={toggleThemeExamples}
              className="text-[9px] uppercase tracking-tighter font-bold px-2 py-0.5 rounded border border-slate-700 text-slate-500 hover:text-amber-500 hover:border-amber-500/30 transition-all"
            >
              {examplesApplied.themes ? 'Revert' : 'Examples'}
            </button>
          )}
        </div>
        
        <div 
          onClick={() => setActiveField(isActive ? null : fieldKey)}
          className={`w-full bg-slate-800/50 border ${isActive ? 'border-amber-500 ring-1 ring-amber-500/20' : 'border-slate-700'} rounded-xl p-3 text-slate-100 cursor-pointer flex flex-wrap gap-2 min-h-[52px] items-center transition-all`}
        >
          {selectedList.length > 0 ? (
            selectedList.map(val => (
              <span key={val} className="bg-amber-600/20 text-amber-400 text-xs font-bold px-2 py-1 rounded border border-amber-600/30 flex items-center gap-1 group">
                {val}
                <button 
                  type="button" 
                  onClick={(e) => { e.stopPropagation(); toggleOption(fieldKey, val); }}
                  className="hover:text-white leading-none"
                >
                  ×
                </button>
              </span>
            ))
          ) : (
            <span className="text-slate-500 italic text-sm">Select options for {field.label.toLowerCase()}...</span>
          )}
          <div className="ml-auto">
            <svg className={`w-4 h-4 text-slate-500 transition-transform ${isActive ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {isActive && (
          <div className="absolute z-50 mt-2 w-full bg-slate-900 border border-slate-700 rounded-xl shadow-2xl max-h-60 overflow-y-auto p-4 animate-fade-in scrollbar-thin scrollbar-thumb-amber-900/50">
            <div className="grid grid-cols-2 gap-2">
              {field.options.map(option => (
                <button
                  key={option}
                  type="button"
                  onClick={(e) => { e.stopPropagation(); toggleOption(fieldKey, option); }}
                  className={`text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-2 ${
                    selectedList.includes(option) 
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <div className={`w-3 h-3 rounded-sm border shrink-0 ${selectedList.includes(option) ? 'bg-amber-500 border-amber-500' : 'border-slate-600'}`}>
                    {selectedList.includes(option) && (
                      <svg className="w-full h-full text-slate-900" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <span className="truncate">{option}</span>
                </button>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-slate-800">
              <input 
                placeholder="Or type custom entry and press enter..."
                className="w-full bg-transparent text-xs text-slate-400 focus:outline-none italic"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    const val = (e.target as HTMLInputElement).value.trim();
                    if (val && !selectedList.includes(val)) {
                      toggleOption(fieldKey, val);
                      (e.target as HTMLInputElement).value = '';
                    }
                  }
                }}
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-sm" ref={dropdownRef}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-slate-400 text-xs font-bold uppercase tracking-widest">Reader Profile</h2>
        <button
          onClick={handleSurpriseMe}
          className="text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 hover:bg-amber-500/20 transition-all active:scale-95"
        >
          ✨ Randomize Taste
        </button>
      </div>

      <div className="space-y-2">
        {renderSelectField('genres')}
        {renderSelectField('favorites')}
        {renderSelectField('themes')}
        
        {/* New Custom Themes Input */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-semibold text-amber-500 uppercase tracking-wider serif">
              Custom Themes
            </label>
            <button
              onClick={toggleCustomThemeExamples}
              className="text-[9px] uppercase tracking-tighter font-bold px-2 py-0.5 rounded border border-slate-700 text-slate-500 hover:text-amber-500 hover:border-amber-500/30 transition-all"
            >
              {examplesApplied.customThemes ? 'Revert' : 'Examples'}
            </button>
          </div>
          <input
            type="text"
            value={preferences.customThemes}
            onChange={(e) => setPreferences(prev => ({ ...prev, customThemes: e.target.value }))}
            placeholder="Type any specific themes or tropes..."
            className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-amber-500 transition-all text-sm placeholder:text-slate-500"
          />
        </div>

        {renderSelectField('avoid')}
        {renderSelectField('mood')}
      </div>

      <div className="pt-6">
        <button
          type="submit"
          disabled={isLoading}
          className="group relative w-full overflow-hidden bg-amber-600 hover:bg-amber-500 disabled:bg-slate-800 disabled:text-slate-600 disabled:cursor-not-allowed text-white font-bold py-5 rounded-xl transition-all shadow-lg hover:shadow-amber-500/20 active:scale-[0.98] serif text-xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          {isLoading ? 'Scanning the Archives...' : 'Generate Recommendations'}
        </button>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 5px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(245, 158, 11, 0.2);
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(245, 158, 11, 0.4);
        }
      `}</style>
    </form>
  );
};
