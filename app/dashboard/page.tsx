'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PlusCircle, Bell, CheckCircle2, Clock, CalendarDays, Plus, Circle, Trash2, Edit2 } from 'lucide-react';
import { LiveClock } from '../components/LiveClock';
import { getPetImage } from '../lib/utils';
import { SmartSuggestions } from '../components/SmartSuggestions';

export default function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Morning Walk', desc: 'Bruno • 30 mins', time: '8:00 AM', completed: false, pet: 'Bruno', type: 'walk', color: 'bg-orange-100 text-orange-500' },
    { id: 2, title: 'Breakfast', desc: 'Bruno • Dry Kibble', time: '9:00 AM', completed: false, pet: 'Bruno', type: 'food', color: 'bg-blue-50 text-[#5AA9E6]' },
    { id: 3, title: 'Lunch Time', desc: 'Bruno • Wet Food', time: '1:00 PM', completed: false, pet: 'Bruno', type: 'food', color: 'bg-blue-50 text-[#5AA9E6]' },
    { id: 4, title: 'Playtime', desc: 'Bruno • Fetch', time: '4:00 PM', completed: false, pet: 'Bruno', type: 'activity', color: 'bg-purple-100 text-purple-500' },
    { id: 5, title: 'Evening Walk', desc: 'Bruno • 45 mins', time: '6:00 PM', completed: false, pet: 'Bruno', type: 'walk', color: 'bg-slate-100 text-slate-500' },
    { id: 6, title: 'Dinner', desc: 'Bruno • Treats', time: '7:30 PM', completed: false, pet: 'Bruno', type: 'food', color: 'bg-blue-50 text-[#5AA9E6]' }
  ]);

  const [highlights, setHighlights] = useState<any[]>([
    {
      id: 'h1',
      title: 'Next Vaccination',
      date: '12 Oct 2026',
      location: "Dr. Sarah's Clinic",
      color: 'bg-[#5AA9E6]',
      pet: 'Bruno'
    }
  ]);

  const [notifications, setNotifications] = useState<any[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [myPets, setMyPets] = useState([
    { id: 'bruno', name: 'Bruno', breed: 'Golden Retriever', age: '3 Years', image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=150', coverImage: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=400' }
  ]);

  const [todayStr, setTodayStr] = useState('');
  const [selectedPetForSuggestions, setSelectedPetForSuggestions] = useState<any>(null);

  useEffect(() => {
    setTodayStr(new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }));
    const customTasks = JSON.parse(localStorage.getItem('petcare_custom_tasks') || '[]');
    if (customTasks.length > 0) {
      setTasks(prev => {
        const updated = prev.map(t => {
          const match = customTasks.find((ct: any) => ct.id === t.id);
          return match ? { ...t, ...match } : t;
        });
        const existingIds = new Set(updated.map(t => t.id));
        const brandNew = customTasks.filter((ct: any) => !existingIds.has(ct.id));
        return [...updated, ...brandNew];
      });
    }

    const customPets = JSON.parse(localStorage.getItem('petcare_pets') || '[]');
    if (customPets.length > 0) {
      setMyPets(prev => {
        const existingIds = new Set(prev.map(p => p.id));
        const toAdd = customPets.filter((p: any) => !existingIds.has(p.id)).map((p: any) => {
           const dynamicImages = getPetImage(p.species);
           return { ...p, image: dynamicImages.image, coverImage: dynamicImages.coverImage };
        });
        return [...prev, ...toAdd];
      });
    }

    const savedHighlights = JSON.parse(localStorage.getItem('petcare_highlights') || '[]');
    if (savedHighlights.length > 0) {
      setHighlights(prev => {
        const existingIds = new Set(prev.map(h => h.id));
        const toAdd = savedHighlights.filter((h: any) => !existingIds.has(h.id));
        return [...prev, ...toAdd];
      });
    }
  }, []);

  useEffect(() => {
    if (myPets.length > 0 && !selectedPetForSuggestions) {
      setSelectedPetForSuggestions(myPets[0]);
    }
  }, [myPets, selectedPetForSuggestions]);

  const toggleTask = (id: number) => {
    setTasks(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
      const activeItem = updated.find(t => t.id === id);
      
      if (activeItem) {
        const customTasks = JSON.parse(localStorage.getItem('petcare_custom_tasks') || '[]');
        const taskIndex = customTasks.findIndex((t: any) => t.id === id);
        
        if (taskIndex !== -1) {
          customTasks[taskIndex].completed = activeItem.completed;
          customTasks[taskIndex].status = activeItem.completed ? 'completed' : 'upcoming';
        } else {
          // If it's a static task, migrate it to persistence
          customTasks.push({
            ...activeItem,
            status: activeItem.completed ? 'completed' : 'upcoming',
            pet: 'Bruno' // Default for static
          });
        }
        localStorage.setItem('petcare_custom_tasks', JSON.stringify(customTasks));
      }
      return updated;
    });
  };

  const deleteHighlight = (id: string) => {
    if (window.confirm("Delete this flash card?")) {
      const remaining = highlights.filter(h => h.id !== id);
      setHighlights(remaining);
      localStorage.setItem('petcare_highlights', JSON.stringify(remaining));
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="max-w-6xl mx-auto md:px-8 py-8 px-4 animate-in pb-20 md:pb-8">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Dashboard</h1>
          <p className="text-slate-500 mt-1">{todayStr || 'Loading today...'}</p>
        </div>
        <div className="flex items-center gap-3 relative">
          <div className="hidden sm:block">
            <LiveClock />
          </div>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2.5 rounded-xl bg-card border border-border text-slate-500 hover:bg-background transition-colors"
          >
            <Bell size={20} />
            {notifications.length > 0 && (
               <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
            )}
          </button>
          
          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute top-full right-0 mt-2 w-72 bg-card rounded-2xl shadow-xl border border-border z-50 overflow-hidden animate-in fade-in slide-in-from-top-4">
              <div className="px-4 py-3 border-b border-border flex justify-between items-center bg-background/50">
                <span className="font-bold text-foreground">Notifications</span>
                {notifications.length > 0 && (
                  <span className="text-xs font-semibold px-2 py-1 bg-[#5AA9E6]/10 text-[#5AA9E6] rounded-md">{notifications.length} New</span>
                )}
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length > 0 ? (
                  <div className="flex flex-col">
                    {notifications.map((notif, idx) => (
                      <div key={idx} className="p-4 border-b border-slate-50 hover:bg-background transition-colors cursor-pointer">
                        <p className="text-sm text-foreground">{notif.message}</p>
                        <span className="text-xs text-slate-400 mt-1 block">{notif.time}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center flex flex-col items-center justify-center text-slate-400">
                    <Bell size={32} className="mb-2 text-slate-200" strokeWidth={1.5} />
                    <p className="text-sm">No new notifications</p>
                  </div>
                )}
              </div>
            </div>
          )}
          <Link href="/profile" className="w-10 h-10 rounded-xl bg-slate-200 overflow-hidden border border-border bg-[url('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100')] bg-cover hover:ring-2 hover:ring-[#5AA9E6] transition-all">
          </Link>
        </div>
      </header>

      {/* Quick Stats / Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 overflow-x-auto pb-2 scrollbar-hide">
         {highlights.map((h, idx) => (
           <div key={h.id || idx} className={`${h.color || 'bg-[#5AA9E6]'} rounded-3xl p-6 text-white shadow-lg shadow-[#5AA9E6]/25 relative overflow-hidden group min-w-[300px]`}>
              <div className="absolute top-0 right-0 p-4 opacity-10 transform scale-150 group-hover:scale-175 transition-transform duration-500">
                 <CalendarDays size={120} />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-white font-bold text-xl">
                  {h.title} {h.pet && <span className="text-[#5AA9E6] bg-white px-2 py-0.5 rounded-lg text-sm ml-2">for {h.pet}</span>}
                </h2>
              </div>
              <div className="text-3xl font-bold my-2">{h.date}</div>
              <div className="flex items-center justify-between mt-4 relative z-20">
                <div className="flex items-center gap-2 text-sm text-white/90 bg-card/20 w-fit px-3 py-1 rounded-full backdrop-blur-md">
                  <Clock size={14} /> {h.location || h.desc}
                </div>
                <div className="flex gap-2">
                   <Link href={`/reminders/highlight/${h.id}/edit`} className="p-1.5 bg-card/10 hover:bg-card/20 rounded-xl transition-colors">
                     <Edit2 size={16} />
                   </Link>
                   <button onClick={() => deleteHighlight(h.id)} className="p-1.5 bg-card/10 hover:bg-card/20 rounded-xl transition-colors text-white/90">
                     <Trash2 size={16} />
                   </button>
                </div>
              </div>
           </div>
         ))}
         
         <div className="glass-card p-6 flex flex-col justify-center">
            <div className="text-slate-500 font-medium mb-1">Today's Tasks</div>
            <div className="flex items-end gap-3">
              <span className="text-4xl font-bold text-foreground">{completedCount}</span>
              <span className="text-slate-400 font-medium mb-1">/ {tasks.length} Completed</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 mt-4 overflow-hidden">
              <div className="bg-green-500 h-full rounded-full transition-all duration-500" style={{ width: `${(completedCount / tasks.length) * 100}%` }}></div>
            </div>
         </div>

         <Link href="/reminders/new" className="glass-card p-6 flex flex-col items-center justify-center border-dashed border-2 hover:border-[#5AA9E6] hover:bg-[#5AA9E6]/5 transition-all cursor-pointer group">
            <div className="w-12 h-12 rounded-full bg-[#5AA9E6]/10 text-[#5AA9E6] flex items-center justify-center group-hover:scale-110 transition-transform">
              <PlusCircle size={24} />
            </div>
            <span className="mt-3 font-medium text-slate-600 group-hover:text-[#5AA9E6]">Add Reminder</span>
         </Link>
      </div>


      <div className="mb-12">
        <div className="flex items-center gap-4 mb-6 overflow-x-auto pb-2 scrollbar-hide">
            {myPets.map(pet => (
                <button 
                    key={pet.id} 
                    onClick={() => setSelectedPetForSuggestions(pet)}
                    className={`flex-shrink-0 px-4 py-2 rounded-2xl font-bold transition-all ${
                        selectedPetForSuggestions?.id === pet.id 
                        ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                        : 'bg-card border border-border text-slate-500 hover:border-indigo-500'
                    }`}
                >
                    {pet.name}
                </button>
            ))}
        </div>
        {selectedPetForSuggestions && (
            <SmartSuggestions pet={selectedPetForSuggestions} />
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">Daily Schedule</h2>
            <Link href="/schedule" className="text-sm font-medium text-[#5AA9E6] hover:underline">View All</Link>
          </div>
          
          <div className="space-y-4">
            {tasks.map(task => (
              <div key={task.id} className={`glass-card p-4 flex items-center gap-4 transition-all ${task.completed ? 'opacity-70' : 'hover:shadow-lg border-l-4 border-l-[#5AA9E6]'}`}>
                <div className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${task.color}`}>
                  {task.time.split(' ')[0]}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className={`font-bold text-lg ${task.completed ? 'text-slate-500 line-through' : 'text-foreground'}`}>{task.title}</h3>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 bg-[#5AA9E6]/10 text-[#5AA9E6] rounded uppercase">{task.pet}</span>
                  </div>
                  <p className="text-sm text-slate-500">{task.desc.split('•')[1] || task.desc}</p>
                </div>
                <button onClick={() => toggleTask(task.id)} className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${task.completed ? 'text-green-500 bg-green-50' : 'border-2 border-slate-200 hover:border-[#5AA9E6] text-transparent'}`}>
                  {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} className="opacity-0 hover:opacity-10" />}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">My Pets</h2>
            <Link href="/pets/new" className="text-[#5AA9E6] hover:bg-[#5AA9E6]/10 p-1.5 rounded-lg transition-colors">
              <Plus size={20} />
            </Link>
          </div>
          <div className="space-y-4">
            {myPets.map(pet => (
              <div key={pet.id} className="glass-card overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                 <div className="h-32 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${pet.coverImage}')` }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                 </div>
                 <div className="p-5 pt-0 relative">
                   <div className="w-18 h-18 rounded-2xl border-4 border-card bg-card shadow-lg overflow-hidden absolute -top-9 left-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                     <img src={pet.image} className="w-full h-full object-cover" alt={pet.name || 'Pet'} />
                   </div>
                   <div className="mt-12 pl-[80px]">
                     <div className="flex justify-between items-start mb-1">
                       <h3 className="font-black text-3xl text-[#5AA9E6] uppercase tracking-tighter">
                         {pet.name || pet.id || 'Unnamed Pet'}
                       </h3>
                       {pet.species && (
                         <span className="text-[10px] font-bold px-2 py-0.5 bg-[#5AA9E6]/10 text-[#5AA9E6] rounded-full uppercase tracking-wider">
                           {pet.species}
                         </span>
                       )}
                     </div>
                     <p className="text-sm font-medium text-slate-500 mb-5">
                       {pet.breed} • {pet.age}
                     </p>
                     <Link href={`/pets/${pet.id}`} className="flex items-center justify-center gap-2 w-full py-3 bg-[#5AA9E6] hover:bg-[#4e9ad6] text-white rounded-xl font-bold transition-all shadow-md shadow-[#5AA9E6]/20">
                       View Profile
                     </Link>
                   </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
