'use client';

import { ArrowLeft, Edit3, Settings, Weight, Ruler, Activity, Bone } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { getPetImage } from '../../lib/utils';

export default function PetProfile() {
  const params = useParams();
  const id = params.id as string;
  
  const [pet, setPet] = useState<any>(null);

  useEffect(() => {
    // Look up pet in local storage first
    let foundPet = null;
    if (typeof window !== 'undefined') {
      const storedPets = JSON.parse(localStorage.getItem('petcare_pets') || '[]');
      const p = storedPets.find((p: any) => p.id === id);
      if (p) {
        const dynamicImages = getPetImage(p.species);
        foundPet = { ...p, image: dynamicImages.image, coverImage: dynamicImages.coverImage };
      }
    }
    
    // Fallback to bruno
    if (!foundPet) {
      if (id === 'bruno') {
        foundPet = {
          name: 'Bruno',
          species: 'Dog',
          breed: 'Golden Retriever',
          weight: '32',
          age: '3 years',
          gender: 'male',
          image: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=300',
          coverImage: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=1200'
        };
      } else {
        // generic fallback
        foundPet = {
          name: id.toUpperCase(),
          species: 'Unknown',
          breed: 'Unknown Breed',
          weight: '0',
          age: 'Unknown',
          gender: 'Unknown',
          image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=300',
          coverImage: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=1200'
        };
      }
    }
    setPet(foundPet);
  }, [id]);

  if (!pet) return <div className="h-full flex items-center justify-center p-8"><Activity className="animate-spin text-[#5AA9E6]" /></div>;

  return (
    <div className="max-w-6xl mx-auto md:px-8 py-8 px-4 animate-in pb-20 md:pb-8 h-full flex flex-col">
      {/* Header Cover */}
      <div 
        className="h-64 rounded-b-[3rem] bg-cover bg-center relative -mx-4 md:-mx-8 -mt-8 mb-16 shadow-md"
        style={{ backgroundImage: `url('${pet.coverImage}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-b-[3rem]"></div>
        
        <div className="absolute top-8 left-6 md:left-12 flex justify-between right-6 md:right-12">
          <Link href="/dashboard" className="w-10 h-10 bg-card/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-card/30 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <Link href={`/pets/${id}/edit`} className="w-10 h-10 bg-card/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-card/30 transition-colors">
            <Edit3 size={20} />
          </Link>
        </div>

        {/* Profile Info Overlayed */}
        <div className="absolute -bottom-12 left-6 md:left-12 flex items-end gap-6">
          <div className="w-32 h-32 rounded-[2rem] border-4 border-white bg-card shadow-xl overflow-hidden relative">
            <img src={pet.image} className="w-full h-full object-cover" alt={pet.name} />
          </div>
          <div className="pb-14 text-white">
            <h1 className="text-4xl font-extrabold tracking-tight capitalize">{pet.name}</h1>
            <p className="text-white/80 text-lg font-medium capitalize">{pet.breed}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* About section */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 capitalize">About {pet.name}</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              {pet.name} is a very energetic and friendly {pet.breed}. They love playing fetch, swimming, and eating treats. Great with other pets!
            </p>
          </section>

          {/* Quick Stats Grid */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-orange-50 dark:bg-orange-500/10 p-4 rounded-2xl border border-transparent dark:border-orange-500/20 flex flex-col items-center justify-center gap-2 transition-colors">
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-500/20 text-orange-500 flex items-center justify-center">
                <Weight size={20} />
              </div>
              <div className="text-slate-500 dark:text-slate-400 text-sm font-medium">Weight</div>
              <div className="font-bold text-slate-900 dark:text-orange-200 text-lg">{pet.weight ? `${pet.weight} kg` : '-'}</div>
            </div>
            
            <div className="bg-blue-50 dark:bg-blue-500/10 p-4 rounded-2xl border border-transparent dark:border-blue-500/20 flex flex-col items-center justify-center gap-2 transition-colors">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-500/20 text-[#5AA9E6] flex items-center justify-center">
                <Ruler size={20} />
              </div>
              <div className="text-slate-500 dark:text-slate-400 text-sm font-medium">Species</div>
              <div className="font-bold text-slate-900 dark:text-blue-200 text-lg capitalize">{pet.species}</div>
            </div>

            <div className="bg-green-50 dark:bg-green-500/10 p-4 rounded-2xl border border-transparent dark:border-green-500/20 flex flex-col items-center justify-center gap-2 transition-colors">
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-500/20 text-green-500 flex items-center justify-center">
                <Activity size={20} />
              </div>
              <div className="text-slate-500 dark:text-slate-400 text-sm font-medium">Age</div>
              <div className="font-bold text-slate-900 dark:text-green-200 text-lg capitalize">{pet.age}</div>
            </div>

            <div className="bg-purple-50 dark:bg-purple-500/10 p-4 rounded-2xl border border-transparent dark:border-purple-500/20 flex flex-col items-center justify-center gap-2 transition-colors">
              <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-500 flex items-center justify-center">
                <Settings size={20} />
              </div>
              <div className="text-slate-500 dark:text-slate-400 text-sm font-medium">Gender</div>
              <div className="font-bold text-slate-900 dark:text-purple-200 text-lg capitalize">{pet.gender}</div>
            </div>
          </section>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="glass-card p-6">
             <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
               <Bone className="text-[#5AA9E6]" size={20} /> Diet Plan
             </h3>
             <ul className="space-y-3">
               <li className="flex justify-between items-center text-sm">
                 <span className="text-slate-500">Morning</span>
                 <span className="font-medium text-foreground">{pet.dietMorning || 'Not specified'}</span>
               </li>
               <li className="flex justify-between items-center text-sm">
                 <span className="text-slate-500">Evening</span>
                 <span className="font-medium text-foreground">{pet.dietEvening || 'Not specified'}</span>
               </li>
               <li className="flex justify-between items-center text-sm">
                 <span className="text-slate-500">Allergies</span>
                 {pet.allergies ? (
                   <span className="font-medium text-red-500 bg-red-50 px-2 py-0.5 rounded">{pet.allergies}</span>
                 ) : (
                   <span className="font-medium text-slate-400 bg-background px-2 py-0.5 rounded">None</span>
                 )}
               </li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
