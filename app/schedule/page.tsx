'use client';
import { useState, useEffect } from 'react';
import { CalendarDays, CheckCircle2, Clock, MapPin, Bone, Plus, Circle } from 'lucide-react';
import Link from 'next/link';
import { LiveClock } from '../components/LiveClock';

export default function Schedule() {
  const [scheduleItems, setScheduleItems] = useState([
    { id: 1, title: 'Morning Walk', time: '8:00 AM', pet: 'Bruno', duration: '30 mins', status: 'completed', type: 'walk', date: new Date().toDateString() },
    { id: 2, title: 'Breakfast', time: '9:00 AM', pet: 'Bruno', duration: '', status: 'completed', type: 'food', date: new Date().toDateString() },
    { id: 3, title: 'Lunch Time', time: '1:00 PM', pet: 'Bruno', duration: '', status: 'upcoming', type: 'food', date: new Date().toDateString() },
    { id: 4, title: 'Playtime', time: '4:00 PM', pet: 'Bruno', duration: '45 mins', status: 'upcoming', type: 'activity', date: new Date().toDateString() },
    { id: 5, title: 'Evening Walk', time: '6:00 PM', pet: 'Bruno', duration: '45 mins', status: 'upcoming', type: 'walk', date: new Date().toDateString() },
    { id: 6, title: 'Dinner', time: '7:30 PM', pet: 'Bruno', duration: '', status: 'upcoming', type: 'food', date: new Date().toDateString() }
  ]);

  const [dates, setDates] = useState<Date[]>([]);
  const [selectedDateStr, setSelectedDateStr] = useState<string>('');
  const [todayStr, setTodayStr] = useState<string>('');

  useEffect(() => {
    const now = new Date();
    const generatedDates = [];
    for (let i = -3; i <= 3; i++) {
       const d = new Date(now);
       d.setDate(now.getDate() + i);
       generatedDates.push(d);
    }
    setDates(generatedDates);
    setSelectedDateStr(now.toDateString());
    setTodayStr(now.toDateString());
    
    const customTasks = JSON.parse(localStorage.getItem('petcare_custom_tasks') || '[]');
    if (customTasks.length > 0) {
      setScheduleItems(prev => {
        const updated = prev.map(t => {
          const match = customTasks.find((ct: any) => ct.id === t.id);
          return match ? { ...t, ...match } : t;
        });
        const existingIds = new Set(updated.map(t => t.id));
        const toAdd = customTasks.filter((t: any) => !existingIds.has(t.id)).map((t: any) => ({
          ...t,
          date: t.date || new Date().toDateString()
        }));
        return [...updated, ...toAdd];
      });
    }
  }, []);

  const toggleScheduleItem = (id: number) => {
    setScheduleItems(prev => {
      const updated = prev.map(item => item.id === id ? { ...item, status: item.status === 'completed' ? 'upcoming' : 'completed' } : item);
      const activeItem = updated.find(item => item.id === id);
      
      if (activeItem) {
        const customTasks = JSON.parse(localStorage.getItem('petcare_custom_tasks') || '[]');
        const taskIndex = customTasks.findIndex((t: any) => t.id === id);
        
        if (taskIndex !== -1) {
          customTasks[taskIndex].status = activeItem.status;
          customTasks[taskIndex].completed = activeItem.status === 'completed';
        } else {
          customTasks.push({
            ...activeItem,
            completed: activeItem.status === 'completed'
          });
        }
        localStorage.setItem('petcare_custom_tasks', JSON.stringify(customTasks));
      }
      return updated;
    });
  };

  // Filter items for the selected date
  const filteredItems = scheduleItems.filter(item => {
    // If it's a default task (1-6) without a specific custom date, only show for Today
    if (item.id <= 6 && !item.date) return selectedDateStr === todayStr;
    // Otherwise match against the item's date
    return item.date === selectedDateStr;
  });

  return (
    <div className="max-w-6xl mx-auto md:px-8 py-8 px-4 animate-in pb-20 md:pb-8">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Daily Schedule</h1>
          <p className="text-slate-500 mt-1">{selectedDateStr ? new Date(selectedDateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Loading date...'}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <LiveClock />
          </div>
          <Link href="/reminders/new" className="flex items-center gap-2 px-4 py-2 bg-[#5AA9E6] text-white rounded-xl font-medium hover:bg-[#4e9ad6] transition-colors shadow-lg shadow-[#5AA9E6]/20">
            <Plus size={20} />
            <span className="hidden sm:inline">Add Task</span>
          </Link>
        </div>
      </header>

      {/* Date Strip */}
      <div className="flex gap-4 overflow-x-auto pb-4 mb-8 scrollbar-hide">
        {dates.map((d, index) => {
          const dateStr = d.toDateString();
          const isSelected = selectedDateStr === dateStr;
          const isToday = todayStr === dateStr;
          const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
          
          return (
            <div key={index} onClick={() => setSelectedDateStr(dateStr)} className={`flex-shrink-0 w-16 h-20 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-colors ${isSelected ? 'bg-[#5AA9E6] text-white shadow-lg shadow-[#5AA9E6]/25' : 'bg-card border border-border text-slate-500 ' + (isToday ? 'ring-2 ring-[#5AA9E6] ring-inset text-[#5AA9E6]' : 'hover:bg-background')}`}>
              <span className="text-xs font-medium mb-1">{daysOfWeek[d.getDay()]}</span>
              <span className="text-xl font-bold">{d.getDate()}</span>
            </div>
          );
        })}
      </div>

      <div className="glass-card p-6 min-h-[400px]">
        {filteredItems.length > 0 ? (
          <div className="relative border-l-2 border-border ml-4 pl-8 space-y-8 py-4">
            {filteredItems.map((item) => (
              <div key={item.id} className="relative group">
                <div className={`absolute -left-[43px] w-6 h-6 rounded-full border-4 border-white top-1 z-10 ${item.status === 'completed' ? 'bg-green-500' : 'bg-slate-200 group-hover:bg-[#5AA9E6] transition-colors'}`}></div>
                
                <div onClick={() => toggleScheduleItem(item.id)} className={`rounded-2xl p-5 border transition-all ${item.status === 'completed' ? 'bg-background border-border opacity-70' : 'bg-card border-border hover:border-[#5AA9E6] hover:shadow-md cursor-pointer'}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className={`font-bold text-lg ${item.status === 'completed' ? 'text-slate-500 line-through' : 'text-foreground'}`}>
                          {item.title}
                        </h3>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 bg-[#5AA9E6]/10 text-[#5AA9E6] rounded uppercase">{item.pet}</span>
                      </div>
                      <p className="text-slate-500 text-sm">{item.duration && `Duration: ${item.duration}`}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="font-bold text-foreground">{item.time}</span>
                      {item.status === 'completed' && (
                        <span className="flex items-center gap-1 text-green-500 text-sm font-medium mt-1">
                          <CheckCircle2 size={14} /> Done
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 py-20 mt-8">
            <CalendarDays size={48} className="text-slate-200 mb-4" />
            <p className="font-medium text-lg text-slate-500">No data found</p>
            <p className="text-sm mt-2 text-slate-400">There are no schedule tasks planned for {selectedDateStr ? new Date(selectedDateStr).toLocaleDateString('en-US', { weekday: 'long' }) : 'this date'}.</p>
          </div>
        )}
      </div>
    </div>
  );
}
