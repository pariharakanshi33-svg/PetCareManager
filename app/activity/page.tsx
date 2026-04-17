'use client';
import { useState, useEffect } from 'react';
import { CheckCircle2, Clock, MapPin, Bone, Stethoscope, Droplets, Utensils, PawPrint } from 'lucide-react';
import { getPetImage } from '../lib/utils';

const DEFAULT_BRUNO_TASKS = [
  { id: 1, title: 'Morning Walk', time: '8:00 AM', pet: 'Bruno', type: 'walk', color: 'bg-orange-100 text-orange-500' },
  { id: 2, title: 'Breakfast', time: '9:00 AM', pet: 'Bruno', type: 'food', color: 'bg-blue-100 text-[#5AA9E6]' },
  { id: 3, title: 'Lunch Time', time: '1:00 PM', pet: 'Bruno', type: 'food', color: 'bg-blue-100 text-[#5AA9E6]' },
  { id: 4, title: 'Playtime', time: '4:00 PM', pet: 'Bruno', type: 'activity', color: 'bg-purple-100 text-purple-500' },
  { id: 5, title: 'Evening Walk', time: '6:00 PM', pet: 'Bruno', type: 'walk', color: 'bg-orange-100 text-orange-500' },
  { id: 6, title: 'Dinner', time: '7:30 PM', pet: 'Bruno', type: 'food', color: 'bg-blue-100 text-[#5AA9E6]' }
];

export default function ActivityLog() {
  const [activePetId, setActivePetId] = useState('bruno');
  const [myPets, setMyPets] = useState<any[]>([
    { id: 'bruno', name: 'Bruno', species: 'Dog' }
  ]);
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Load pets
      const savedPets = JSON.parse(localStorage.getItem('petcare_pets') || '[]');
      if (savedPets.length > 0) {
        setMyPets(prev => {
          const existingIds = new Set(prev.map(p => p.id));
          const toAdd = savedPets.filter((p: any) => !existingIds.has(p.id));
          return [...prev, ...toAdd];
        });
      }

      const customTasks = JSON.parse(localStorage.getItem('petcare_custom_tasks') || '[]');
      const iconMap: any = {
        walk: MapPin,
        food: Utensils,
        medication: Stethoscope,
        grooming: Droplets,
        vet: Stethoscope,
        activity: Bone,
        other: Bone
      };

      // Combine default Bruno tasks with custom tasks
      const allRawTasks = [...customTasks];
      
      // Add default Bruno tasks if they haven't been 'customized' or completed (to avoid duplicates)
      DEFAULT_BRUNO_TASKS.forEach(dt => {
        if (!allRawTasks.some(t => t.id === dt.id)) {
           allRawTasks.push({ ...dt, status: 'upcoming' });
        }
      });

      const mergedActivities = allRawTasks
        .map((t: any) => ({
          ...t,
          icon: iconMap[t.type] || iconMap.other,
          color: t.color || 'bg-slate-100 text-slate-500',
          date: 'Today',
          status: t.status || (t.completed ? 'completed' : 'upcoming'),
          notes: t.desc?.split(' • ')[1] || ''
        }));

      setActivities(mergedActivities);
    }
  }, []);

  const filteredActivities = activities.filter(a => a.pet.toLowerCase() === activePetId.toLowerCase());

  return (
    <div className="max-w-6xl mx-auto md:px-8 py-8 px-4 animate-in pb-20 md:pb-8 min-h-full">
      <header className="mb-0">
        <h1 className="text-3xl font-bold text-foreground tracking-tight">Activity Log</h1>
        <p className="text-slate-500 mt-1">Track your pets' daily activities and upcoming tasks.</p>
      </header>

      {/* Pet Selector */}
      <div className="flex gap-4 overflow-x-auto py-8 scrollbar-hide">
        {myPets.map((pet) => (
          <button
            key={pet.id}
            onClick={() => setActivePetId(pet.id)}
            className={`flex items-center gap-3 px-6 py-3 rounded-2xl transition-all shrink-0 font-medium ${
              activePetId === pet.id 
                ? 'bg-[#5AA9E6] text-white shadow-lg shadow-[#5AA9E6]/25' 
                : 'bg-card border border-border text-slate-600 hover:bg-background'
            }`}
          >
            <PawPrint size={18} />
            {pet.name}
          </button>
        ))}
      </div>

      <div className={`space-y-8 relative ${filteredActivities.length > 0 ? 'before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent' : ''}`}>
        {filteredActivities.length > 0 ? (
          filteredActivities.map((activity, index) => {
            const Icon = activity.icon;
            const isCompleted = activity.status === 'completed';
            return (
              <div key={activity.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-card shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activity.color}`}>
                    <Icon size={18} />
                  </div>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-card p-5 group-hover:shadow-md transition-shadow">
                  {isCompleted && (
                    <div className="mb-2">
                       <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-green-500 text-white uppercase tracking-tighter shadow-sm shadow-green-200 animate-in fade-in zoom-in-75 duration-300">
                         COMPLETED
                       </span>
                    </div>
                  )}
                  
                  {!isCompleted && (
                    <div className="mb-2">
                       <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-400 uppercase tracking-tighter">
                         PLANNED
                       </span>
                    </div>
                  )}

                  <div className="flex justify-between items-start mb-2">
                    <h3 className={`font-bold text-lg ${isCompleted ? 'text-slate-700' : 'text-foreground'}`}>{activity.title}</h3>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-background text-slate-400 border border-border">
                      {activity.date}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
                    <div className="flex items-center gap-1 font-medium">
                      <Clock size={14} className="text-[#5AA9E6]" /> {activity.time}
                    </div>
                    {activity.duration && (
                      <div className="flex items-center gap-1">
                        <Clock size={14} /> {activity.duration}
                      </div>
                    )}
                  </div>
                  {activity.notes && (
                    <p className="text-sm text-slate-600 bg-background/50 p-3 rounded-xl border border-slate-50 italic">
                      "{activity.notes}"
                    </p>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
             <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
               <PawPrint size={32} className="text-slate-300" />
             </div>
             <p className="font-medium text-lg text-slate-500">No activities logged yet</p>
             <p className="text-sm mt-2 text-center max-w-[250px]">Reminders for {myPets.find(p => p.id === activePetId)?.name || activePetId} will appear here as a timeline.</p>
          </div>
        )}
      </div>
    </div>
  );
}
