import { Bell, Moon, Smartphone, Shield, Key } from 'lucide-react';

export default function Settings() {
  return (
    <div className="max-w-4xl mx-auto md:px-8 py-8 px-4 animate-in pb-20 md:pb-8 h-full flex flex-col">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-foreground tracking-tight">Settings</h1>
        <p className="text-slate-500 mt-1">Configure your app preferences.</p>
      </header>

      <div className="space-y-6">
        
        {/* Notifications */}
        <section className="glass-card p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center">
              <Bell size={20} />
            </div>
            <h2 className="text-xl font-bold text-foreground">Notifications</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <h4 className="font-bold text-foreground">Push Notifications</h4>
                <p className="text-sm text-slate-500 font-medium">Get alerts for scheduled tasks.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#5AA9E6]"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between py-2 border-t border-border pt-4">
              <div>
                <h4 className="font-bold text-foreground">Email Reminders</h4>
                <p className="text-sm text-slate-500 font-medium">Daily summary of schedule.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" value="" className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#5AA9E6]"></div>
              </label>
            </div>
          </div>
        </section>

        {/* Appearance */}
        <section className="glass-card p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-500 flex items-center justify-center">
              <Moon size={20} />
            </div>
            <h2 className="text-xl font-bold text-foreground">Appearance</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div className="border-2 border-[#5AA9E6] bg-blue-50/50 rounded-2xl p-4 flex items-center justify-between cursor-pointer">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-card text-[#5AA9E6] flex items-center justify-center shadow-sm">
                   <span className="font-bold">A</span>
                 </div>
                 <span className="font-bold text-[#5AA9E6]">Light Mode</span>
               </div>
               <div className="w-5 h-5 rounded-full border-4 border-[#5AA9E6] bg-card"></div>
             </div>
             
             <div className="border-2 border-border hover:border-slate-300 bg-card rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-colors opacity-70">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center shadow-sm">
                   <Moon size={16} />
                 </div>
                 <span className="font-bold text-slate-600">Dark Mode</span>
               </div>
               <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>
             </div>
          </div>
        </section>

        {/* Security */}
        <section className="glass-card p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-green-100 text-green-500 flex items-center justify-center">
              <Shield size={20} />
            </div>
            <h2 className="text-xl font-bold text-foreground">Security</h2>
          </div>
          
           <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <Key size={18} className="text-slate-400" />
                <div>
                  <h4 className="font-bold text-foreground">Change Password</h4>
                  <p className="text-sm text-slate-500 font-medium">Last changed 3 months ago</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-sm transition-colors">
                Update
              </button>
            </div>
            
            <div className="flex items-center justify-between py-2 border-t border-border pt-4">
              <div className="flex items-center gap-3">
                <Smartphone size={18} className="text-slate-400" />
                <div>
                  <h4 className="font-bold text-foreground">Two-Factor Authentication</h4>
                  <p className="text-sm text-slate-500 font-medium">Add an extra layer of security</p>
                </div>
              </div>
               <button className="px-4 py-2 bg-[#5AA9E6]/10 hover:bg-[#5AA9E6]/20 text-[#5AA9E6] rounded-xl font-bold text-sm transition-colors">
                Enable
              </button>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
