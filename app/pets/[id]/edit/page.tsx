'use client';

import Link from 'next/link';
import { ArrowLeft, Camera, Weight } from 'lucide-react';
import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function EditPet({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();

  const [pet, setPet] = useState<any>({
    name: '',
    species: '',
    breed: '',
    weight: '',
    age: '',
    gender: ''
  });

  useEffect(() => {
    let foundPet = null;
    if (typeof window !== 'undefined') {
      const storedPets = JSON.parse(localStorage.getItem('petcare_pets') || '[]');
      foundPet = storedPets.find((p: any) => p.id === id);
    }
    if (!foundPet) {
      if (id === 'bruno') {
        foundPet = { name: 'Bruno', species: 'Dog', breed: 'Golden Retriever', weight: '32', age: '3 years', gender: 'male' };
      }
    }
    if (foundPet) {
      setPet(foundPet);
    }
  }, [id]);

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const existing = JSON.parse(localStorage.getItem('petcare_pets') || '[]');
    const index = existing.findIndex((p: any) => p.id === id);

    const updatedData = {
      name: formData.get('name'),
      species: formData.get('species'),
      breed: formData.get('breed'),
      weight: formData.get('weight'),
      age: formData.get('age'),
      gender: formData.get('gender'),
      dietMorning: formData.get('dietMorning'),
      dietEvening: formData.get('dietEvening'),
      allergies: formData.get('allergies')
    };

    if (index !== -1) {
      existing[index] = { ...existing[index], ...updatedData };
      localStorage.setItem('petcare_pets', JSON.stringify(existing));
    } else if (id === 'bruno') {
      // Create bruno if he didn't exist strictly inside localStorage
      existing.push({ id: 'bruno', ...pet, ...updatedData });
      localStorage.setItem('petcare_pets', JSON.stringify(existing));
    }

    router.push(`/pets/${id}`);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this profile?")) {
      const existing = JSON.parse(localStorage.getItem('petcare_pets') || '[]');
      const filtered = existing.filter((p: any) => p.id !== id);
      localStorage.setItem('petcare_pets', JSON.stringify(filtered));
      router.push('/dashboard');
    }
  };

  return (
    <div className="max-w-3xl mx-auto md:px-8 py-8 px-4 animate-in pb-20 md:pb-8 h-full flex flex-col">
      <header className="flex items-center gap-4 mb-8">
        <Link href={`/pets/${id}`} className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center text-slate-500 hover:bg-background transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Edit Profile</h1>
          <p className="text-slate-500 mt-1">Update {pet.name}'s information.</p>
        </div>
      </header>

      <div className="glass-card p-6 md:p-8 flex-1">
        <form onSubmit={handleUpdate} className="space-y-6">

          <div className="flex flex-col items-center justify-center mb-8">
            <div className="relative group cursor-pointer">
              <div className="w-32 h-32 rounded-full border-4 border-white shadow-md bg-[url('https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=300')] bg-cover flex items-center justify-center overflow-hidden mb-2">
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera size={28} className="text-white" />
                </div>
              </div>
            </div>
            <span className="text-sm font-semibold text-slate-600">Change Photo</span>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Pet Name</label>
            <input
              type="text"
              name="name"
              defaultValue={pet.name}
              className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-slate-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">Species</label>
              <select name="species" value={pet.species || 'Dog'} onChange={e => setPet({ ...pet, species: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-slate-700">
                <option>Dog</option>
                <option>Cat</option>
                <option>Bird</option>
                <option>Rabbit</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">Breed</label>
              <input
                type="text"
                name="breed"
                defaultValue={pet.breed}
                className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-slate-700"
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
                  defaultValue={pet.weight}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-slate-700"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">Age</label>
              <input
                type="text"
                name="age"
                defaultValue={pet.age}
                className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-slate-700"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Gender</label>
            <div className="flex gap-4">
              <label className="flex-1 cursor-pointer">
                <input type="radio" name="gender" value="male" defaultChecked={pet.gender === 'male'} className="peer sr-only" />
                <div className="text-center px-4 py-3 rounded-xl border border-border font-medium peer-checked:bg-[#5AA9E6]/10 peer-checked:border-[#5AA9E6] peer-checked:text-[#5AA9E6] hover:bg-background transition-colors">
                  Male
                </div>
              </label>
              <label className="flex-1 cursor-pointer">
                <input type="radio" name="gender" value="female" defaultChecked={pet.gender === 'female'} className="peer sr-only" />
                <div className="text-center px-4 py-3 rounded-xl border border-border font-medium peer-checked:bg-[#5AA9E6]/10 peer-checked:border-[#5AA9E6] peer-checked:text-[#5AA9E6] hover:bg-background transition-colors">
                  Female
                </div>
              </label>
            </div>
          </div>

          <div className="pt-2 border-t border-border mt-6">
            <h3 className="font-bold text-foreground mb-4 pb-2">Diet & Health Plan</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Morning Diet</label>
                <input
                  type="text"
                  name="dietMorning"
                  defaultValue={pet.dietMorning || ''}
                  placeholder="e.g. Dry Kibble (1 cup)"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] outline-none bg-background/50 focus:bg-card text-slate-700"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Evening Diet</label>
                <input
                  type="text"
                  name="dietEvening"
                  defaultValue={pet.dietEvening || ''}
                  placeholder="e.g. Wet Food + Kibble"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] outline-none bg-background/50 focus:bg-card text-slate-700"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Allergies</label>
                <input
                  type="text"
                  name="allergies"
                  defaultValue={pet.allergies || ''}
                  placeholder="e.g. Chicken"
                  className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] outline-none bg-background/50 focus:bg-card text-slate-700"
                />
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button type="submit" className="w-full py-4 bg-[#5AA9E6] hover:bg-[#4e9ad6] text-white rounded-xl font-bold text-lg shadow-lg shadow-[#5AA9E6]/30 transition-all transform active:scale-[0.98]">
              Save Changes
            </button>
            <button onClick={handleDelete} type="button" className="w-full mt-4 py-4 bg-card hover:bg-red-50 border-2 border-red-100 text-red-500 rounded-xl font-bold text-lg transition-all">
              Delete Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
