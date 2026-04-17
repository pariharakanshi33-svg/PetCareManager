'use client';

import { useState, useEffect } from 'react';
import { Zap, Moon, Wind, Scissors, ShieldAlert, Heart, Baby, ThermometerSun, Droplets, Scale, Utensils, Plus, Check, Sparkles } from 'lucide-react';
import { Suggestion, generateSuggestions } from '../lib/suggestions';
import { getBreedInfo, getCurrentWeather } from '../lib/api';

const iconMap: Record<string, any> = {
  Zap, Moon, Wind, Scissors, ShieldAlert, Heart, Baby, ThermometerSun, Droplets, Scale, Utensils
};

export function SmartSuggestions({ pet }: { pet: any }) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const breedInfo = await getBreedInfo(pet.species, pet.breed);
        
        // Try to get geolocation for weather
        let weather = null;
        try {
          const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 3000 });
          });
          weather = await getCurrentWeather(pos.coords.latitude, pos.coords.longitude);
        } catch (e) {
          weather = await getCurrentWeather(); // fallback to default city
        }

        const generated = generateSuggestions(pet, breedInfo, weather);
        setSuggestions(generated);
      } catch (err) {
        console.error('Failed to load suggestions:', err);
      } finally {
        setLoading(false);
      }
    }

    if (pet) loadData();
  }, [pet]);

  const addToReminders = (suggestion: Suggestion) => {
    const existing = JSON.parse(localStorage.getItem('petcare_custom_tasks') || '[]');
    const newTask = {
      id: Date.now() + Math.random(),
      title: suggestion.title,
      desc: `${pet.name} • ${suggestion.description.substring(0, 30)}...`,
      time: '9:00 AM', // Default time
      completed: false,
      pet: pet.name,
      type: suggestion.type,
      color: 'bg-indigo-50 text-indigo-500'
    };
    
    localStorage.setItem('petcare_custom_tasks', JSON.stringify([...existing, newTask]));
    setAddedIds(prev => new Set(prev).add(suggestion.id));
    
    // Dispatch event to notify dashboard (optional but good practice)
    window.dispatchEvent(new Event('storage'));
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse mt-8">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-56 bg-card border border-border rounded-3xl"></div>
        ))}
      </div>
    );
  }

  if (suggestions.length === 0) return null;

  return (
    <div className="space-y-6 mt-8 relative">
      <div className="absolute -inset-6 bg-gradient-to-r from-[#5AA9E6]/10 via-purple-500/10 to-pink-500/10 blur-3xl -z-10 rounded-[3rem]"></div>
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pl-2">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-[#5AA9E6] to-purple-500 shadow-xl shadow-[#5AA9E6]/30 text-white transform -rotate-6 hover:rotate-0 transition-transform">
            <Sparkles size={26} strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#5AA9E6] to-purple-500 tracking-tighter">AI Care Insights</h2>
            <p className="text-sm font-semibold text-slate-500/80 mt-0.5">Tailored recommendations for {pet.name}</p>
          </div>
        </div>
        <span className="text-xs font-bold px-3 py-1.5 bg-gradient-to-r from-[#5AA9E6]/10 to-purple-500/10 border border-[#5AA9E6]/20 text-[#5AA9E6] rounded-full shadow-[0_0_15px_rgba(90,169,230,0.15)] flex items-center gap-1.5">
          <Zap size={14} className="animate-pulse" /> Live Analysis
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {suggestions.map((s) => {
          const Icon = iconMap[s.icon] || Zap;
          const isAdded = addedIds.has(s.id);
          
          return (
            <div key={s.id} className="relative group rounded-[2rem] overflow-hidden hover:-translate-y-2 transition-all duration-500 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:shadow-[#5AA9E6]/20 bg-card border border-border">
              <div className="absolute inset-x-0 -top-px h-1 bg-gradient-to-r from-transparent via-[#5AA9E6] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 p-6 flex flex-col h-full bg-gradient-to-b from-slate-50/50 to-transparent">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3.5 rounded-2xl bg-[#5AA9E6]/10 text-[#5AA9E6] ring-1 ring-[#5AA9E6]/20 relative group-hover:bg-[#5AA9E6] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    <Icon size={24} className="relative z-10" />
                  </div>
                  <button 
                    onClick={() => addToReminders(s)}
                    disabled={isAdded}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      isAdded 
                      ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                      : 'bg-background text-slate-500 ring-1 ring-border hover:ring-[#5AA9E6] hover:text-[#5AA9E6] hover:shadow-[0_0_20px_rgba(90,169,230,0.15)]'
                    }`}
                  >
                    {isAdded ? <Check size={16} /> : <Plus size={16} />}
                    {isAdded ? 'Added' : 'Reminder'}
                  </button>
                </div>
                
                <h3 className="font-extrabold text-lg text-foreground mb-2 group-hover:text-[#5AA9E6] transition-colors leading-tight">
                  {s.title}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed font-medium mb-4">
                  {s.description}
                </p>
                
                <div className="mt-auto flex items-center justify-between">
                   <div className="text-[10px] font-bold text-[#5AA9E6] uppercase tracking-widest bg-[#5AA9E6]/5 px-2.5 py-1 rounded-lg border border-[#5AA9E6]/10 truncate">
                     {s.category}
                   </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
