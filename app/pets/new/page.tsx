'use client';

import Link from 'next/link';
import { ArrowLeft, Camera, Bone, Weight, Ruler } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AddPet() {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    
    if (!name) return;

    const species = formData.get('species') as string;
    let image = 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400';
    let coverImage = 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=1200';

    if (species) {
      const s = species.toLowerCase();
      if (s.includes('cat')) {
        image = 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400';
        coverImage = 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&q=80&w=1200';
      } else if (s.includes('rabbit')) {
        image = 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&q=80&w=400';
        coverImage = 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&q=80&w=1200';
      } else if (s.includes('bird')) {
        image = 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&q=80&w=400';
        coverImage = 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&q=80&w=1200';
      }
    }

    const newPet = {
      id: name.toLowerCase().replace(/\s+/g, '-'),
      name,
      species: formData.get('species'),
      breed: formData.get('breed') || 'Unknown Breed',
      weight: formData.get('weight'),
      age: formData.get('age') || 'Unknown Age',
      gender: formData.get('gender') || 'unknown',
      image,
      coverImage
    };

    const existing = JSON.parse(localStorage.getItem('petcare_pets') || '[]');
    localStorage.setItem('petcare_pets', JSON.stringify([...existing, newPet]));
    
    router.push('/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto md:px-8 py-8 px-4 animate-in pb-20 md:pb-8 h-full flex flex-col">
      <header className="flex items-center gap-4 mb-8">
        <Link href="/dashboard" className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center text-slate-500 hover:bg-background transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Add New Pet</h1>
          <p className="text-slate-500 mt-1">Let's set up a profile for your furry friend.</p>
        </div>
      </header>

      <div className="glass-card p-6 md:p-8 flex-1">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="flex flex-col items-center justify-center mb-8">
            <div className="relative group cursor-pointer">
              <div className="w-32 h-32 rounded-full border-2 border-dashed border-slate-300 bg-background flex items-center justify-center text-slate-400 group-hover:border-[#5AA9E6] group-hover:text-[#5AA9E6] group-hover:bg-[#5AA9E6]/5 transition-all overflow-hidden mb-2 shadow-sm">
                <Camera size={32} />
              </div>
            </div>
            <span className="text-sm font-semibold text-slate-600">Upload Photo (Optional)</span>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Pet Name</label>
            <input 
              type="text" 
              name="name"
              required
              placeholder="e.g. Bella" 
              className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all placeholder:text-slate-400 bg-background/50 focus:bg-card"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">Species</label>
              <select name="species" defaultValue="dog" className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-slate-700">
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="bird">Bird</option>
                <option value="rabbit">Rabbit</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">Breed</label>
              <input 
                type="text" 
                name="breed"
                placeholder="e.g. Golden Retriever" 
                className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all placeholder:text-slate-400 bg-background/50 focus:bg-card"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
               <label className="block text-sm font-semibold text-slate-700">Weight (kg)</label>
               <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Weight size={18} className="text-slate-400" />
                </div>
                <input 
                  type="number" 
                  name="weight"
                  placeholder="e.g. 15" 
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-slate-700"
                />
              </div>
            </div>
            <div className="space-y-2">
               <label className="block text-sm font-semibold text-slate-700">Age</label>
               <input 
                 type="text" 
                 name="age"
                 placeholder="e.g. 2 years" 
                 className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all placeholder:text-slate-400 bg-background/50 focus:bg-card text-slate-700"
               />
            </div>
          </div>

          <div className="space-y-2">
             <label className="block text-sm font-semibold text-slate-700">Gender</label>
             <div className="flex gap-4">
                <label className="flex-1 cursor-pointer">
                  <input type="radio" name="gender" value="male" className="peer sr-only" />
                  <div className="text-center px-4 py-3 rounded-xl border border-border font-medium peer-checked:bg-[#5AA9E6]/10 peer-checked:border-[#5AA9E6] peer-checked:text-[#5AA9E6] hover:bg-background transition-colors">
                    Male
                  </div>
                </label>
                <label className="flex-1 cursor-pointer">
                  <input type="radio" name="gender" value="female" className="peer sr-only" />
                  <div className="text-center px-4 py-3 rounded-xl border border-border font-medium peer-checked:bg-[#5AA9E6]/10 peer-checked:border-[#5AA9E6] peer-checked:text-[#5AA9E6] hover:bg-background transition-colors">
                    Female
                  </div>
                </label>
             </div>
          </div>

          <div className="pt-6">
            <button type="submit" className="w-full py-4 bg-[#5AA9E6] hover:bg-[#4e9ad6] text-white rounded-xl font-bold text-lg shadow-lg shadow-[#5AA9E6]/30 transition-all transform active:scale-[0.98]">
              Create Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
