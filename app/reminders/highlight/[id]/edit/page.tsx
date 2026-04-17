'use client';
import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, CalendarIcon, MapPin, Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function EditHighlight({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [highlight, setHighlight] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = JSON.parse(localStorage.getItem('petcare_highlights') || '[]');
      const found = saved.find((h: any) => h.id === id);
      if (found) {
        setHighlight(found);
      } else {
        // Fallback for mock if needed
        if (id === 'h1') {
          setHighlight({
            id: 'h1',
            title: 'Next Vaccination',
            date: '12 Oct 2026',
            location: "Dr. Sarah's Clinic",
            color: 'bg-[#5AA9E6]',
            pet: 'Bruno'
          });
        }
      }
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const dateRaw = formData.get('date') as string;
    const location = formData.get('location') as string;

    const saved = JSON.parse(localStorage.getItem('petcare_highlights') || '[]');
    const index = saved.findIndex((h: any) => h.id === id);

    const updated = {
      ...highlight,
      title,
      date: dateRaw ? new Date(dateRaw).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : highlight.date,
      location,
      pet: formData.get('pet') as string || highlight.pet
    };

    if (index !== -1) {
      saved[index] = updated;
      localStorage.setItem('petcare_highlights', JSON.stringify(saved));
    } else {
      // If it was mock or missing
      localStorage.setItem('petcare_highlights', JSON.stringify([...saved, updated]));
    }

    router.push('/dashboard');
  };

  if (!highlight) return <div className="p-8 text-center text-slate-500">Loading flash card...</div>;

  return (
    <div className="max-w-3xl mx-auto md:px-8 py-8 px-4 animate-in pb-20 md:pb-8 h-full flex flex-col">
      <header className="flex items-center gap-4 mb-8">
        <Link href="/dashboard" className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center text-slate-500 hover:bg-background transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Edit Flash Card</h1>
          <p className="text-slate-500 mt-1">Update critical pet reminders.</p>
        </div>
      </header>

      <div className="glass-card p-6 md:p-8 flex-1">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Reminder Title</label>
            <input 
              type="text" 
              name="title"
              defaultValue={highlight.title}
              required
              className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Event Date</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <CalendarIcon size={18} className="text-slate-400" />
              </div>
              <input 
                type="date" 
                name="date"
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-slate-700"
              />
              <p className="text-xs text-slate-400 mt-1 ml-1">Current: {highlight.date}</p>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Location / Clinic</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <MapPin size={18} className="text-slate-400" />
              </div>
              <input 
                type="text" 
                name="location"
                defaultValue={highlight.location}
                placeholder="e.g. Dr. Sarah's Clinic" 
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-slate-700"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Pet Name</label>
            <input 
              type="text" 
              name="pet"
              defaultValue={highlight.pet}
              placeholder="e.g. Bruno" 
              className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-slate-700"
            />
          </div>

          <div className="pt-6">
            <button type="submit" className="w-full py-4 bg-[#5AA9E6] hover:bg-[#4e9ad6] text-white rounded-xl font-bold text-lg shadow-lg shadow-[#5AA9E6]/30 transition-all transform active:scale-[0.98]">
              Update Flash Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
