'use client';
import { useState, useEffect, useRef } from 'react';
import { Bell, X, Calendar, Clock, PawPrint } from 'lucide-react';

export function NotificationManager() {
  const [activeNotification, setActiveNotification] = useState<any>(null);
  const notifiedIds = useRef<Set<string>>(new Set());
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Check every 30 seconds
    const interval = setInterval(() => {
      checkReminders();
    }, 30000);

    // Initial check
    checkReminders();

    return () => clearInterval(interval);
  }, []);

  const checkReminders = () => {
    const customTasks = JSON.parse(localStorage.getItem('petcare_custom_tasks') || '[]');
    const now = new Date();
    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();
    const currentDay = now.toDateString();

    customTasks.forEach((task: any) => {
      // Basic time parser for "8:00 AM" or "1:30 PM"
      if (!task.time || task.status === 'completed') return;
      
      const [timePart, ampm] = task.time.split(' ');
      let [hours, minutes] = timePart.split(':').map(Number);
      
      if (ampm === 'PM' && hours < 12) hours += 12;
      if (ampm === 'AM' && hours === 12) hours = 0;

      // Check if task is for today and it's currently that time
      const taskDate = task.date || new Date().toDateString();
      
      if (taskDate === currentDay && hours === currentHours && minutes === currentMinutes) {
        const uniqueKey = `${task.id}-${currentDay}-${task.time}`;
        if (!notifiedIds.current.has(uniqueKey)) {
          triggerNotification(task);
          notifiedIds.current.add(uniqueKey);
        }
      }
    });

    // Also check default Bruno tasks (simulated)
    const defaults = [
      { id: 'd1', title: 'Morning Walk', time: '8:00 AM', pet: 'Bruno' },
      { id: 'd2', title: 'Breakfast', time: '9:00 AM', pet: 'Bruno' },
      { id: 'd3', title: 'Lunch Time', time: '1:00 PM', pet: 'Bruno' }
    ];

    defaults.forEach(task => {
        const [timePart, ampm] = task.time.split(' ');
        let [hours, minutes] = timePart.split(':').map(Number);
        if (ampm === 'PM' && hours < 12) hours += 12;
        if (ampm === 'AM' && hours === 12) hours = 0;

        if (hours === currentHours && minutes === currentMinutes) {
            const uniqueKey = `${task.id}-${currentDay}-${task.time}`;
            if (!notifiedIds.current.has(uniqueKey)) {
              triggerNotification(task);
              notifiedIds.current.add(uniqueKey);
            }
        }
    });
  };

  const triggerNotification = (task: any) => {
    setActiveNotification(task);
    if (audioRef.current) {
        audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
    
    // Auto-hide after 10 seconds
    setTimeout(() => {
      setActiveNotification(null);
    }, 10000);
  };

  return (
    <>
      <audio ref={audioRef} src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3" preload="auto" />
      
      {activeNotification && (
        <div className="fixed top-6 right-6 z-[9999] animate-in slide-in-from-right-full duration-500">
          <div className="glass-card !bg-card p-0 overflow-hidden shadow-2xl border-l-[6px] border-[#5AA9E6] w-80 md:w-96">
            <div className="p-5">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#5AA9E6]/10 rounded-2xl flex items-center justify-center text-[#5AA9E6]">
                    <Bell className="animate-bounce" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-lg">Pet Reminder!</h4>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Happening Now</p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveNotification(null)}
                  className="p-1 hover:bg-muted rounded-lg transition-colors text-muted-foreground"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="bg-background/50 rounded-2xl p-4 border border-border/50">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <PawPrint size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground leading-tight">{activeNotification.title}</h3>
                    <p className="text-sm text-muted-foreground">For: {activeNotification.pet || 'Your Pet'}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground border-t border-border/50 pt-3 mt-1">
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} className="text-[#5AA9E6]" />
                    {activeNotification.time}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-[#5AA9E6]" />
                    Today
                  </div>
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                <button 
                  onClick={() => setActiveNotification(null)}
                  className="flex-1 py-2.5 bg-[#5AA9E6] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#5AA9E6]/30 hover:bg-[#4e9ad6] transition-all"
                >
                  I'm on it!
                </button>
                <button 
                  onClick={() => setActiveNotification(null)}
                  className="px-4 py-2.5 border border-border text-muted-foreground rounded-xl font-bold text-sm hover:bg-muted transition-all"
                >
                  Later
                </button>
              </div>
            </div>
            
            <div className="h-1 bg-slate-100 dark:bg-slate-800 w-full overflow-hidden">
                <div className="h-full bg-[#5AA9E6] animate-progress w-full"></div>
            </div>
          </div>
        </div>
      )}
      <style jsx>{`
        @keyframes progress {
          from { transform: translateX(0); }
          to { transform: translateX(-100%); }
        }
        .animate-progress {
          animation: progress 10s linear forwards;
        }
      `}</style>
    </>
  );
}
