import Link from 'next/link';
import { PawPrint, Lock, Mail } from 'lucide-react';

export default function Login() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-gradient-to-br from-[#F8FAFC] to-blue-50 relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#5AA9E6]/20 blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-400/20 blur-[100px]" />

      <div className="w-full max-w-md animate-in relative z-10">
        <div className="glass-card overflow-hidden shadow-2xl shadow-[#5AA9E6]/10">
          
          <div className="p-8 text-center bg-card/50 backdrop-blur-sm border-b border-white/50">
            <div className="mx-auto w-16 h-16 bg-[#5AA9E6] rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-[#5AA9E6]/30 transform rotate-12 hover:rotate-0 transition-transform duration-300">
              <PawPrint size={32} />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground mb-2">Welcome Back</h1>
            <p className="text-slate-500 font-medium">Log in to manage your pet's schedule.</p>
          </div>

          <div className="p-8 bg-card/80 backdrop-blur-md">
            <form className="space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-700">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail size={18} className="text-slate-400 group-focus-within:text-[#5AA9E6] transition-colors" />
                  </div>
                  <input 
                    type="email" 
                    placeholder="hello@example.com" 
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-border focus:border-[#5AA9E6] focus:ring-4 focus:ring-[#5AA9E6]/10 outline-none transition-all placeholder:text-slate-400 bg-card/50 focus:bg-card text-slate-700 font-medium"
                    defaultValue="user@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-bold text-slate-700">Password</label>
                  <a href="#" className="flex-shrink-0 text-sm font-bold text-[#5AA9E6] hover:text-[#4e9ad6] transition-colors">Forgot?</a>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock size={18} className="text-slate-400 group-focus-within:text-[#5AA9E6] transition-colors" />
                  </div>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-border focus:border-[#5AA9E6] focus:ring-4 focus:ring-[#5AA9E6]/10 outline-none transition-all placeholder:text-slate-400 bg-card/50 focus:bg-card text-slate-700 font-medium font-mono"
                    defaultValue="password123"
                  />
                </div>
              </div>

              <div className="pt-2">
                <Link 
                  href="/dashboard"
                  className="relative flex items-center justify-center w-full py-4 text-white font-bold text-lg rounded-xl overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-[#5AA9E6] transition-transform duration-300 group-hover:scale-[1.02]" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite]" />
                  <span className="relative z-10 flex items-center gap-2">
                    Sign In to PetCare
                    <PawPrint size={18} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                  </span>
                </Link>
              </div>
            </form>

            <div className="mt-8 text-center">
              <p className="text-slate-500 font-medium">
                Don't have an account?{' '}
                <a href="#" className="font-bold text-[#5AA9E6] hover:underline transition-all">Sign up</a>
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}} />
    </div>
  );
}
