'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Calendar, ClipboardList, PlusCircle, Settings, PawPrint, Sun, Moon } from 'lucide-react';
import { cn } from '../lib/utils';

import { useState, useEffect } from 'react';

export function Sidebar() {
  const pathname = usePathname();
  const [myPets, setMyPets] = useState<any[]>([{ id: 'bruno', name: 'Bruno' }]);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Theme init
      const isDarkMode = localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      setIsDark(isDarkMode);
      if (isDarkMode) {
        document.documentElement.classList.add('dark');
      }

      // Pets init
      const customPets = JSON.parse(localStorage.getItem('petcare_pets') || '[]');
      if (customPets.length > 0) {
        setMyPets(prev => {
          const existingIds = new Set(prev.map(p => p.id));
          const toAdd = customPets.filter((p: any) => !existingIds.has(p.id));
          return [...prev, ...toAdd];
        });
      }
    }
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const links = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Pets', href: '/pets/bruno', icon: PawPrint },
    { name: 'Activity Log', href: '/activity', icon: ClipboardList },
    { name: 'Schedule', href: '/schedule', icon: Calendar },
  ];

  if (pathname === '/') return null;

  return (
    <>
      <aside className="hidden md:flex flex-col w-64 bg-card border-r border-border h-full">
        <div className="p-6 pb-2.5">
          <div className="flex items-center gap-2 font-bold text-xl text-foreground">
            <div className="bg-[#5AA9E6] p-2 rounded-xl text-white">
              <PawPrint size={24} />
            </div>
            PetCare
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-8 space-y-2">
          {links.map((link) => {
            const isActive = pathname.startsWith(link.href);
            const Icon = link.icon;
            
            return (
              <div key={link.name}>
                <Link
                  href={link.name === 'Pets' ? `/pets/${myPets[0]?.id || 'bruno'}` : link.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium",
                    isActive 
                      ? "bg-[#5AA9E6]/10 text-[#5AA9E6]" 
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  )}
                >
                  <Icon size={20} className={cn(
                      "transition-colors",
                      isActive ? "text-[#5AA9E6]" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                  )} />
                  {link.name}
                </Link>
                {link.name === 'Pets' && (
                  <div className="pl-12 pr-4 pt-1 pb-3 space-y-3">
                    {myPets.map(p => (
                      <Link 
                        key={p.id} 
                        href={`/pets/${p.id}`} 
                        className={cn(
                          "block text-sm transition-colors font-medium",
                           pathname === `/pets/${p.id}` ? "text-[#5AA9E6]" : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {p.name}
                      </Link>
                    ))}
                    <Link href="/pets/new" className="block text-sm text-[#5AA9E6] hover:text-[#4e9ad6] font-medium transition-colors">
                      + Add Pet
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-border space-y-2">
          <button 
            onClick={toggleTheme}
            className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-xl transition-colors font-medium text-muted-foreground hover:bg-muted/50 hover:text-foreground"
          >
            {isDark ? (
              <Sun size={20} className="text-yellow-500" />
            ) : (
              <Moon size={20} className="text-slate-400" />
            )}
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>

          <Link href="/profile" className={cn(
            "flex items-center gap-3 px-4 py-3 w-full text-left rounded-xl transition-colors font-medium",
             pathname.startsWith('/profile') ? "bg-[#5AA9E6]/10 text-[#5AA9E6]" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
          )}>
            <div className={`w-8 h-8 rounded-full bg-slate-200 overflow-hidden border ${pathname.startsWith('/profile') ? 'border-[#5AA9E6]' : 'border-border'} bg-[url('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100')] bg-cover relative left-[-4px]`}></div>
            Profile
          </Link>
          <Link href="/settings" className={cn(
            "flex items-center gap-3 px-4 py-3 w-full text-left rounded-xl transition-colors font-medium",
             pathname.startsWith('/settings') ? "bg-[#5AA9E6]/10 text-[#5AA9E6]" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
          )}>
            <Settings size={20} className={pathname.startsWith('/settings') ? "text-[#5AA9E6]" : "text-slate-400"} />
            Settings
          </Link>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-md border-t border-border p-2 flex justify-around items-center z-50 safe-area-bottom pb-6">
        {links.map((link) => {
          const isActive = pathname.startsWith(link.href);
          const Icon = link.icon;
          
          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex flex-col items-center justify-center w-16 h-12 rounded-xl transition-all duration-200",
                isActive ? "text-[#5AA9E6]" : "text-muted-foreground"
              )}
            >
              <Icon size={22} className={cn(
                  isActive ? "text-[#5AA9E6]" : "text-slate-400"
              )} />
              <span className="text-[10px] mt-1 font-medium">{link.name}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
