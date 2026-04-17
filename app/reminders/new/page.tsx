'use client';

import Link from 'next/link';
import { ArrowLeft, Clock, CalendarIcon, AlignLeft, PawPrint } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { getPetImage } from '../../lib/utils';

export default function AddReminder() {
  const router = useRouter();
  
  const [myPets, setMyPets] = useState<any[]>([
    {
      id: 'bruno',
      name: 'Bruno',
      image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=150'
    }
  ]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const customPets = JSON.parse(localStorage.getItem('petcare_pets') || '[]');
      if (customPets.length > 0) {
        setMyPets(prev => {
          const existingIds = new Set(prev.map(p => p.id));
          const toAdd = customPets.filter((p: any) => !existingIds.has(p.id)).map((p: any) => {
             const dynamicImages = getPetImage(p.species);
             return { ...p, image: dynamicImages.image };
          });
          return [...prev, ...toAdd];
        });
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const rawTime = formData.get('time') as string;
    const category = formData.get('category') as string;
    const notes = formData.get('notes') as string;
    const isImportant = formData.get('isImportant') === 'on';
    const date = formData.get('date') as string;
    const location = formData.get('location') as string;

    if (!title) return;

    // Convert 24h to 12h time string
    let formattedTime = '12:00 PM';
    if (rawTime) {
      const [h, m] = rawTime.split(':');
      let hour = parseInt(h, 10);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      hour = hour % 12 || 12;
      formattedTime = `${hour}:${m} ${ampm}`;
    }

    // Extract selected pet info
    const petId = formData.get('pet') as string;
    const selectedPet = myPets.find(p => p.id === petId);
    const petName = selectedPet ? selectedPet.name : 'Bruno';

    const newTask = {
      id: Date.now(),
      title: title,
      time: formattedTime,
      pet: petName,
      duration: '',
      status: 'upcoming',
      type: category ? category.toLowerCase() : 'other',
      date: date ? new Date(date).toDateString() : new Date().toDateString(),
      // Dashboard extra properties
      desc: notes ? `${petName} • ${notes}` : `${petName} • New Reminder`,
      completed: false,
      color: 'bg-purple-100 text-purple-600'
    };

    if (isImportant) {
      const highlight = {
        id: `h-${Date.now()}`,
        title: title,
        date: date ? new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Soon',
        location: location || petName,
        pet: petName,
        color: 'bg-[#5AA9E6]'
      };
      const existingHighlights = JSON.parse(localStorage.getItem('petcare_highlights') || '[]');
      localStorage.setItem('petcare_highlights', JSON.stringify([...existingHighlights, highlight]));
    }

    const existing = JSON.parse(localStorage.getItem('petcare_custom_tasks') || '[]');
    localStorage.setItem('petcare_custom_tasks', JSON.stringify([...existing, newTask]));
    
    router.push('/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto md:px-8 py-8 px-4 animate-in pb-20 md:pb-8 h-full flex flex-col">
      <header className="flex items-center gap-4 mb-8">
        <Link href="/dashboard" className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center text-slate-500 hover:bg-background transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Add Reminder</h1>
          <p className="text-slate-500 mt-1">Create a new task for your pet.</p>
        </div>
      </header>

      <div className="glass-card p-6 md:p-8 flex-1">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-slate-700">Select Pet</label>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {myPets.map((pet, index) => (
               <label key={pet.id} className="relative group cursor-pointer shrink-0">
                 <input type="radio" name="pet" value={pet.id} className="peer sr-only" defaultChecked={index === 0} />
                 <div className="w-20 h-20 rounded-2xl border-2 border-transparent peer-checked:border-[#5AA9E6] overflow-hidden bg-slate-100 transition-all">
                   <img src={pet.image} className="w-full h-full object-cover" alt={pet.name} />
                 </div>
                 <div className="absolute top-0 left-0 w-20 h-20 bg-black/40 rounded-2xl flex items-center justify-center opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">
                   <PawPrint className="text-white" size={24} />
                 </div>
                 <div className="text-center mt-2 text-sm font-medium text-slate-700 peer-checked:text-[#5AA9E6]">{pet.name}</div>
               </label>
              ))}
               
               <Link href="/pets/new" className="w-20 h-20 shrink-0 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 hover:bg-background transition-colors cursor-pointer">
                 <span className="text-2xl font-light">+</span>
                 <span className="text-xs font-medium mt-1">Add</span>
               </Link>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Task Title</label>
            <input 
              type="text" 
              name="title"
              required
              placeholder="e.g. Give Medication" 
              className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all placeholder:text-slate-400 bg-background/50 focus:bg-card"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">Date</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <CalendarIcon size={18} className="text-slate-400" />
                </div>
                <input 
                  type="date" 
                  name="date"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-slate-700"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">Time</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Clock size={18} className="text-slate-400" />
                </div>
                <input 
                  type="time" 
                  name="time"
                  required
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-slate-700"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Category</label>
            <div className="flex flex-wrap gap-2">
              {['Walk', 'Food', 'Medication', 'Grooming', 'Vet', 'Other'].map((cat) => (
                <label key={cat} className="cursor-pointer">
                  <input type="radio" name="category" value={cat} className="peer sr-only" />
                  <div className="px-4 py-2 rounded-lg border border-border text-slate-600 font-medium peer-checked:bg-[#5AA9E6]/10 peer-checked:border-[#5AA9E6] peer-checked:text-[#5AA9E6] hover:bg-background transition-colors">
                    {cat}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Notes (Optional)</label>
            <div className="relative">
              <div className="absolute top-3 left-4 pointer-events-none">
                <AlignLeft size={18} className="text-slate-400" />
              </div>
              <textarea 
                name="notes"
                rows={3}
                placeholder="Add any additional details here..." 
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all placeholder:text-slate-400 bg-background/50 focus:bg-card resize-none"
              ></textarea>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
             <label className="flex items-center gap-3 cursor-pointer group">
               <div className="relative">
                 <input type="checkbox" name="isImportant" className="peer sr-only" />
                 <div className="w-12 h-6 bg-slate-200 rounded-full peer-checked:bg-[#5AA9E6] transition-colors"></div>
                 <div className="absolute left-1 top-1 w-4 h-4 bg-card rounded-full peer-checked:translate-x-6 transition-transform"></div>
               </div>
               <span className="font-semibold text-slate-700">Add to Flash Cards (Important)</span>
             </label>
             
             <div className="space-y-2 opacity-100 transition-opacity">
               <label className="block text-sm font-semibold text-slate-700">Location / Clinic (for Flash Card)</label>
               <input 
                 type="text" 
                 name="location"
                 placeholder="e.g. Dr. Sarah's Clinic" 
                 className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] outline-none bg-background/50 focus:bg-card text-slate-700"
               />
             </div>
          </div>

          <div className="pt-4">
            <button type="submit" className="w-full py-4 bg-[#5AA9E6] hover:bg-[#4e9ad6] text-white rounded-xl font-bold text-lg shadow-lg shadow-[#5AA9E6]/30 transition-all transform active:scale-[0.98]">
              Create Reminder
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
