'use client';
import { useState, useEffect } from 'react';
import { User, Mail, Bell, Shield, LogOut, ArrowRight, Camera } from 'lucide-react';
import Link from 'next/link';

export default function Profile() {
  const [petCount, setPetCount] = useState(1);
  const [petNames, setPetNames] = useState('Bruno');

  useEffect(() => {
    const customPets = JSON.parse(localStorage.getItem('petcare_pets') || '[]');
    const totalCount = 1 + customPets.length;
    setPetCount(totalCount);

    if (customPets.length > 0) {
      const names = ['Bruno', ...customPets.map((p: any) => p.name)];
      if (names.length <= 2) {
        setPetNames(names.join(' and '));
      } else {
        setPetNames(`${names.slice(0, 2).join(', ')} and ${names.length - 2} more`);
      }
    }
  }, []);

  return (
    <div className="max-w-6xl mx-auto md:px-8 py-8 px-4 animate-in pb-20 md:pb-8 h-full flex flex-col">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-foreground tracking-tight">My Profile</h1>
        <p className="text-slate-500 mt-1">Manage your account details and preferences.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="glass-card p-6 flex flex-col items-center text-center">
            <div className="relative group cursor-pointer">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-card shadow-xl bg-[url('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300')] bg-cover mb-4"></div>
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity mb-4">
                <Camera className="text-white" size={28} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-foreground">Dr. Sarah Woods</h2>
            <p className="text-slate-500 font-medium mt-1">Pet Parent to {petNames}</p>
            
            <div className="w-full h-px bg-border my-6"></div>
            
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Member Since</span>
                <span className="font-bold text-foreground">Oct 2024</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Active Pets</span>
                <span className="font-bold text-foreground">{petCount}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-6 md:p-8">
            <h3 className="text-xl font-bold text-foreground mb-6 border-b border-border pb-4">Personal Information</h3>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">First Name</label>
                  <input type="text" defaultValue="Sarah" className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all placeholder:text-slate-400 bg-background/50 focus:bg-card text-foreground font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">Last Name</label>
                  <input type="text" defaultValue="Woods" className="w-full px-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all placeholder:text-slate-400 bg-background/50 focus:bg-card text-foreground font-medium" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail size={18} className="text-slate-400" />
                  </div>
                  <input type="email" defaultValue="sarah@example.com" className="w-full pl-12 pr-4 py-3 rounded-xl border border-border focus:border-[#5AA9E6] focus:ring-1 focus:ring-[#5AA9E6] outline-none transition-all bg-background/50 focus:bg-card text-foreground font-medium" />
                </div>
              </div>

              <div className="pt-4">
                <button type="button" className="px-6 py-3 bg-[#5AA9E6] hover:bg-[#4e9ad6] text-white rounded-xl font-bold shadow-lg shadow-[#5AA9E6]/30 transition-all">
                  Save Changes
                </button>
              </div>
            </form>
          </div>

          <div className="glass-card overflow-hidden">
            <Link href="/settings" className="flex items-center justify-between p-6 hover:bg-background transition-colors border-b border-border">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-[#5AA9E6] flex items-center justify-center">
                  <Shield size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Password & Security</h4>
                  <p className="text-sm text-slate-500 font-medium">Update password and secure your account</p>
                </div>
              </div>
              <ArrowRight className="text-slate-400" size={20} />
            </Link>
            
            <Link href="/" className="flex items-center justify-between p-6 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-900/20 group-hover:bg-red-100 text-red-500 flex items-center justify-center transition-colors">
                  <LogOut size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-red-500">Sign Out</h4>
                  <p className="text-sm text-red-400 font-medium">Log out of this device</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
