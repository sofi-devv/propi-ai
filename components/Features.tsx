
import React, { useEffect, useRef } from 'react';
import { Database, Zap, Shield, TrendingUp, Users, CheckCircle2, MessageSquare } from 'lucide-react';

const Features: React.FC = () => {
  const scrollRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0', 'scale-100');
            entry.target.classList.remove('opacity-0', 'translate-y-12', 'scale-[0.98]');
          }
        });
      },
      { threshold: 0.1 }
    );

    scrollRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !scrollRefs.current.includes(el)) {
      scrollRefs.current.push(el);
    }
  };

  const revealClass = "opacity-0 translate-y-12 scale-[0.98] transition-all duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1)";

  return (
    <section className="bg-white py-24 md:py-40 w-full overflow-hidden border-t border-gray-50">
      <div className="max-w-7xl mx-auto px-6 w-full">
        {/* Main Heading Section */}
        <div 
          ref={addToRefs}
          className={`max-w-4xl mx-auto text-center mb-32 ${revealClass}`}
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
            The Proactive Expert
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1A1A1A] leading-[1.1] tracking-tight">
            Meet the proactive expert designed to drive your sales and engage leads autonomously.
          </h2>
          <p className="mt-8 text-[#1A1A1A]/60 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            From digital brokerage platforms to embedded lead qualifying, our infrastructure adapts to your needs without rebuilding from scratch.
          </p>
        </div>

        {/* Feature Sections - Alternating Layout */}
        <div className="flex flex-col gap-24 md:gap-40">
          
          {/* Feature 1: Personalized experiences at scale */}
          <div 
            ref={addToRefs}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center ${revealClass}`}
          >
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-2 text-[#FF8D80] mb-6">
                <CheckCircle2 size={18} />
                <span className="font-bold text-[10px] uppercase tracking-widest">Profiling Engine</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] mb-6 leading-tight">
                Personalized experiences at scale
              </h3>
              <p className="text-[#1A1A1A]/70 text-lg leading-relaxed mb-8">
                Our <span className="font-bold text-[#1A1A1A]">Machine Learning</span> models analyze your databases to cluster properties and deliver high-precision recommendations tailored to specific buyer profiles.
              </p>
              <div className="flex items-center gap-3">
                <span className="px-5 py-2.5 bg-[#FFF5F4] text-[#FF8D80] rounded-xl text-[10px] font-black uppercase tracking-widest border border-[#FF8D80]/20">
                  Engine active
                </span>
                <span className="px-5 py-2.5 bg-gray-50 text-gray-400 rounded-xl text-[10px] font-black uppercase tracking-widest border border-gray-100">
                  ML Optimized
                </span>
              </div>
            </div>
            <div className="order-1 lg:order-2 bg-gray-50 rounded-[32px] p-8 md:p-16 flex justify-center items-center relative overflow-hidden group">
              {/* Lead Profile UI Simulation */}
              <div className="bg-white rounded-2xl p-6 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] w-full max-w-sm border border-gray-100 relative z-10 transition-transform duration-700 group-hover:scale-[1.02]">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden ring-4 ring-gray-50">
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="Lead" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1A1A1A] text-sm">Alex Morgan</h4>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-[#1A1A1A]/40 font-bold uppercase">Identity Verified</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-1 h-1 bg-[#FF8D80] rounded-full"></div>
                    <div className="w-1 h-1 bg-gray-200 rounded-full"></div>
                  </div>
                </div>
                
                <div className="space-y-5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#1A1A1A]/40 font-bold uppercase tracking-tighter">Interest</span>
                    <span className="font-bold text-[#1A1A1A]">Luxury Waterfront Loft</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#1A1A1A]/40 font-bold uppercase tracking-tighter">Last Activity</span>
                    <span className="font-bold text-[#1A1A1A]">12m ago • Active</span>
                  </div>
                  <div className="flex flex-col gap-3 pt-4 border-t border-gray-50">
                    <span className="text-[10px] text-[#1A1A1A]/40 font-black uppercase tracking-widest">Tentative Suggestions</span>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-lg text-[10px] font-bold text-gray-500">Azure Penthouse</span>
                      <span className="px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-lg text-[10px] font-bold text-gray-500">Cedar Residence</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Powered by your databases */}
          <div 
            ref={addToRefs}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center ${revealClass}`}
          >
            <div className="bg-gray-50 rounded-[32px] p-8 md:p-16 flex justify-center items-center overflow-hidden h-full min-h-[400px] group">
              <div className="relative w-full max-w-sm transition-transform duration-700 group-hover:scale-[1.02]">
                <div className="bg-white rounded-2xl p-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] w-full border border-gray-100 text-center relative z-10">
                  <div className="flex justify-center mb-10">
                    <div className="w-20 h-20 rounded-2xl bg-[#FFF5F4] flex items-center justify-center shadow-lg shadow-[#FF8D80]/10">
                      <Database className="text-[#FF8D80]" size={32} />
                    </div>
                  </div>
                  <h4 className="font-extrabold text-[#1A1A1A] text-lg mb-2">Propí Infrastructure</h4>
                  <p className="text-xs text-[#1A1A1A]/40 mb-8 font-bold uppercase tracking-widest">Real-time Data Stream</p>
                  
                  <div className="grid grid-cols-3 gap-4">
                     <div className="bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-center shadow-sm">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg" alt="Salesforce" className="w-full h-8 object-contain opacity-40 grayscale" />
                     </div>
                     <div className="bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-center shadow-sm">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/3/3f/HubSpot_Logo.svg" alt="HubSpot" className="w-full h-8 object-contain opacity-40 grayscale" />
                     </div>
                     <div className="bg-white p-3 rounded-xl border border-gray-100 flex items-center justify-center shadow-sm">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-full h-8 object-contain opacity-40 grayscale" />
                     </div>
                  </div>
                </div>
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gray-200 -z-0"></div>
                <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gray-200 -z-0"></div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-[#FF8D80] mb-6">
                <Shield size={18} />
                <span className="font-bold text-[10px] uppercase tracking-widest">Data Integrity</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] mb-6 leading-tight">
                Powered by your databases
              </h3>
              <p className="text-[#1A1A1A]/70 text-lg leading-relaxed mb-8">
                Connect your listings and CRM to provide <span className="font-bold text-[#1A1A1A]">accurate, real-time responses</span> based on your actual data. Sync in minutes, scale forever.
              </p>
              <div className="flex items-center gap-3">
                <span className="px-5 py-2.5 bg-[#FFF5F4] text-[#FF8D80] rounded-xl text-[10px] font-black uppercase tracking-widest border border-[#FF8D80]/20">Database Linked</span>
              </div>
            </div>
          </div>

          {/* Feature 3: Proactive Multi-Channel Engagement */}
          <div 
            ref={addToRefs}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center ${revealClass}`}
          >
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-2 text-[#FF8D80] mb-6">
                <Zap size={18} />
                <span className="font-bold text-[10px] uppercase tracking-widest">Autonomous Growth</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] mb-6 leading-tight">
                Proactive Multi-Channel Engagement
              </h3>
              <p className="text-[#1A1A1A]/70 text-lg leading-relaxed mb-8">
                Our agents autonomously initiate calls and messages to <span className="font-bold text-[#1A1A1A]">qualify leads and move them</span> through the sales funnel while maintaining full visibility.
              </p>
              <div className="flex items-center gap-3">
                <span className="px-5 py-2.5 bg-[#FFF5F4] text-[#FF8D80] rounded-xl text-[10px] font-black uppercase tracking-widest border border-[#FF8D80]/20">Scale active</span>
              </div>
            </div>
            <div className="order-1 lg:order-2 bg-gray-50 rounded-[32px] p-8 md:p-16 flex justify-center items-center group">
              <div className="w-full max-w-sm space-y-6 transition-transform duration-700 group-hover:scale-[1.02]">
                 <div className="bg-white rounded-2xl p-6 shadow-xl shadow-black/5 border border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                        <Users className="text-gray-400" size={18} />
                      </div>
                      <div>
                        <div className="text-lg font-black text-[#1A1A1A]">124K+</div>
                        <div className="text-[10px] text-[#1A1A1A]/40 font-bold uppercase tracking-tight">Active Accounts</div>
                      </div>
                    </div>
                    <div className="flex -space-x-2">
                       {[1,2,3].map(i => (
                         <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                           <img src={`https://i.pravatar.cc/100?u=user${i}`} alt="avatar" />
                         </div>
                       ))}
                    </div>
                 </div>

                 <div className="bg-white rounded-2xl p-8 shadow-xl shadow-black/5 border border-gray-100 relative overflow-hidden group/box">
                    <div className="relative z-10 flex items-center gap-6">
                      <div className="w-14 h-14 rounded-2xl bg-[#FFF5F4] flex items-center justify-center shrink-0">
                         <TrendingUp className="text-[#FF8D80]" size={28} />
                      </div>
                      <div>
                        <div className="text-[10px] text-[#1A1A1A]/40 font-bold uppercase mb-1 tracking-widest">Real-time Conversions</div>
                        <div className="text-2xl font-black text-[#1A1A1A] tracking-tight flex items-baseline gap-1">
                          $1.2M+
                          <span className="text-[10px] text-[#FF8D80] font-bold">+12%</span>
                        </div>
                      </div>
                    </div>
                 </div>

                 <div className="bg-white rounded-full px-6 py-4 shadow-lg shadow-black/5 border border-gray-50 flex items-center gap-4 translate-x-4">
                    <div className="w-2 h-2 rounded-full bg-[#FF8D80] animate-pulse"></div>
                    <span className="text-xs font-bold text-[#1A1A1A]">Autonomous agent active</span>
                    <MessageSquare size={14} className="text-gray-300 ml-auto" />
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;
