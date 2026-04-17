'use client';

import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export function LiveClock() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) {
    return <div className="animate-pulse w-24 h-6 bg-slate-200 rounded-full"></div>;
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="flex items-center gap-2 text-slate-600 font-medium bg-card/80 backdrop-blur-md px-4 py-2 rounded-xl shadow-sm border border-border shadow-slate-200/50">
      <Clock size={16} className="text-[#5AA9E6]" />
      <span className="tabular-nums tracking-tight">{formatTime(time)}</span>
    </div>
  );
}
