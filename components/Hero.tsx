
import React, { useEffect, useState } from 'react';
import { Play, ArrowRight, Calendar, CheckCircle2, MessageSquare, Zap, Globe, ShieldCheck, ChevronDown } from 'lucide-react';

interface HeroProps {
  userVolume: number;
  aiVolume: number;
  isSessionActive: boolean;
}

const Hero: React.FC<HeroProps> = ({ userVolume, aiVolume, isSessionActive }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const getAnimationClass = (delay: string) => 
    `transition-all duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1) ${delay} ${
      isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-[0.98]'
    }`;

  const scrollToContent = () => {
    const propertiesSection = document.getElementById('properties-section');
    if (propertiesSection) {
      propertiesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const professionalAvatars = [
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100'
  ];

  return (
    <section className="relative pt-32 md:pt-44 pb-32 overflow-hidden bg-white">
      {/* Localized Mesh Gradients (Subtle Light Leaks) */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#FF8D80]/10 blur-[120px] rounded-full opacity-60"></div>
        <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-[#FF8D80]/5 blur-[100px] rounded-full opacity-40"></div>
        <div className="absolute bottom-[10%] left-[20%] w-[300px] h-[300px] bg-blue-50/50 blur-[100px] rounded-full opacity-30"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        
        {/* Main Headline Section - Smaller Sizing per request */}
        <div className={getAnimationClass('delay-100')}>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-[800] tracking-[-0.04em] mb-6 leading-[1.1] text-[#1A1A1A]">
            Connect better. <span className="text-[#FF8D80]">Sell faster.</span>
          </h1>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#1A1A1A] mb-8 opacity-70 tracking-tight">
            Powered by AI-agents designed for Real Estate teams.
          </h2>
        </div>

        {/* Subtitle */}
        <div className={getAnimationClass('delay-200')}>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed tracking-tight mb-12">
            Streamline interactions across brokers, clients, and sellers
            through autonomous AI-driven workflows.
          </p>
        </div>

        {/* Conversion Bar - Stronger Shadow as requested */}
        <div className={`${getAnimationClass('delay-300')} w-full max-w-xl mb-24`}>
          <div className="flex flex-col sm:flex-row items-center gap-3 p-1.5 bg-white border border-gray-100 rounded-[24px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_30px_70px_-10px_rgba(0,0,0,0.2)] transition-shadow">
            <input 
              type="email" 
              placeholder="Enter your work email" 
              className="flex-1 bg-transparent px-6 py-4 outline-none text-[#1A1A1A] font-medium placeholder:text-gray-300 w-full"
            />
            <button className="w-full sm:w-auto px-8 py-4 bg-[#1A1A1A] text-white rounded-[18px] font-bold flex items-center justify-center gap-2 hover:bg-[#FF8D80] transition-all group active:scale-95">
              Get a demo <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="mt-4 flex items-center justify-center gap-6 text-gray-300">
             <div className="flex items-center gap-1.5">
               <ShieldCheck size={14} className="text-[#FF8D80]/50" />
               <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Enterprise Secure</span>
             </div>
             <div className="flex items-center gap-1.5">
               <Globe size={14} className="text-[#FF8D80]/50" />
               <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Global Sync</span>
             </div>
          </div>
        </div>

        {/* Workflow Visuals */}
        <div className={`${getAnimationClass('delay-500')} w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-6 items-end relative`}>
          
          {/* Card 1: AI Interaction */}
          <div className="md:col-span-5 bg-white rounded-[32px] border border-gray-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.06)] p-10 relative overflow-hidden h-[460px] group flex flex-col justify-between text-left">
             <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#FF8D80] animate-pulse"></div>
                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Active Call Stage</span>
                  </div>
                  <div className="bg-[#FFF5F4] px-3 py-1 rounded-full border border-[#FF8D80]/10 flex items-center gap-2">
                     <span className="text-[10px] font-bold text-[#FF8D80]">Propí AI</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 max-w-[90%] transform -rotate-1">
                    <p className="text-xs text-gray-400 font-bold uppercase mb-1">User</p>
                    <p className="text-sm font-semibold text-[#1A1A1A]">"I'm looking for a waterfront penthouse with 3 bedrooms."</p>
                  </div>
                  <div className="bg-[#1A1A1A] rounded-2xl p-5 shadow-xl ml-auto max-w-[90%] transform rotate-1">
                    <p className="text-xs text-gray-500 font-bold uppercase mb-1">Propí Agent</p>
                    <p className="text-sm font-semibold text-white">"Found it. The Azure Penthouse fits your profile perfectly. Would you like a tour?"</p>
                  </div>
                </div>
             </div>

             {/* Functional Visual: Audio Spectrum */}
             <div className="mt-10 h-24 flex items-center justify-center gap-1.5 px-10">
                {[...Array(20)].map((_, i) => (
                  <div 
                    key={i} 
                    className="w-2 bg-[#FF8D80] rounded-full transition-all duration-300" 
                    style={{ 
                      height: `${20 + Math.sin(i * 0.4) * 60}%`,
                      opacity: 0.15 + Math.sin(i * 0.4) * 0.45,
                      animation: `shimmer 2.5s ease-in-out infinite ${i * 0.12}s`
                    }}
                  />
                ))}
             </div>

             <div className="flex items-center gap-4 mt-8 bg-gray-50/80 p-5 rounded-2xl border border-gray-100">
                <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center">
                   <Zap size={16} className="text-green-500" />
                </div>
                <div>
                   <p className="text-[10px] font-bold text-[#1A1A1A] uppercase tracking-tight">Syncing to CRM...</p>
                   <p className="text-[10px] text-gray-400">HubSpot entry updated</p>
                </div>
             </div>
          </div>

          {/* Card 2: Metrics */}
          <div className="md:col-span-3 bg-[#F0F9FB] rounded-[32px] p-8 flex flex-col justify-between text-left h-[460px] shadow-lg border border-[#E1F1F5]">
             <div>
               <h3 className="text-6xl font-[900] text-[#1A1A1A] tracking-tighter mb-4">3X</h3>
               <p className="text-[11px] font-bold text-[#1A1A1A] uppercase tracking-[0.2em] mb-4">Faster Response</p>
               <div className="w-12 h-1 bg-[#FF8D80] rounded-full mb-8"></div>
               <p className="text-sm font-semibold text-[#1A1A1A]/60 leading-relaxed">
                  Automatically qualify and engage leads before they go cold.
               </p>
             </div>
             
             <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-black uppercase tracking-tighter text-gray-400">Conversion</span>
                  <span className="text-[10px] font-bold text-green-500">+42%</span>
                </div>
                <div className="flex items-end gap-1.5 h-16">
                   {[30, 50, 40, 70, 45, 85, 60].map((h, i) => (
                     <div key={i} className="flex-1 bg-[#1A1A1A] rounded-t-sm" style={{ height: `${h}%` }}></div>
                   ))}
                </div>
             </div>
          </div>

          {/* Card 3: Mini Blocks - Increased 'Viewing Booked' card height for alignment */}
          <div className="md:col-span-4 flex flex-col gap-6 h-[460px]">
             {/* Small Card: Calendar (Enlarged) */}
             <div className="bg-white rounded-[32px] p-10 border border-gray-100 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)] text-left group flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-[#FFF5F4] flex items-center justify-center group-hover:bg-[#FF8D80] transition-colors group-hover:text-white text-[#FF8D80] shadow-sm">
                      <Calendar size={22} />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-[#1A1A1A] text-base tracking-tight">Viewing Booked</h4>
                      <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Azure Penthouse</p>
                    </div>
                  </div>
                  <div className="bg-gray-50/80 rounded-2xl p-6 border border-gray-100 mb-6">
                    <p className="text-sm font-extrabold text-[#1A1A1A] tracking-tight">Monday, 24 March • 10:00 AM</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2.5">
                    {professionalAvatars.map((url, i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-sm">
                        <img src={url} alt="professional avatar" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-50 flex items-center justify-center text-[10px] font-bold text-gray-400 shadow-sm">+2</div>
                  </div>
                  <div className="text-[10px] font-bold text-green-500 uppercase tracking-widest bg-green-50 px-3 py-1 rounded-full">Confirmed</div>
                </div>
             </div>

             {/* Small Card: Follow-up */}
             <div className="bg-[#1A1A1A] rounded-[32px] p-8 shadow-2xl text-left text-white relative overflow-hidden h-[180px] shrink-0">
                <div className="relative z-10">
                   <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                      <CheckCircle2 size={18} className="text-[#FF8D80]" />
                   </div>
                   <h4 className="text-lg font-bold mb-2 tracking-tight">Automated Follow-up</h4>
                   <p className="text-xs text-gray-400 leading-relaxed font-medium">
                      Agents dispatch personalized brochures after every interaction.
                   </p>
                </div>
                <div className="absolute -bottom-6 -right-6 opacity-5 rotate-12">
                   <MessageSquare size={140} />
                </div>
             </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className={`${getAnimationClass('delay-[1000ms]')} mt-16`}>
          <button 
            onClick={scrollToContent}
            className="flex flex-col items-center group opacity-40 hover:opacity-100 transition-opacity"
          >
             <span className="text-[10px] font-black uppercase tracking-[0.4em] mb-4 text-gray-400">Discover More</span>
             <ChevronDown className="text-gray-400 group-hover:text-[#FF8D80] transition-colors" size={24} strokeWidth={3} />
          </button>
        </div>

      </div>

      <style>{`
        @keyframes shimmer {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.4); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
