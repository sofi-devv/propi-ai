
import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Sparkles, TrendingUp, Calendar, Mic, Loader2, Square, ArrowUpRight, DollarSign } from 'lucide-react';

interface PropertyGalleryProps {
  isSessionActive: boolean;
  isConnecting: boolean;
  onToggleSession: () => void;
}

const properties = [
  {
    id: 'azure',
    name: 'Azure Penthouse',
    price: '$3,200,000',
    location: 'Downtown Waterfront',
    features: '3 Bed • 3.5 Bath • 2,400 sqft',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    tag: 'Top Recommendation',
    match: 98
  },
  {
    id: 'cedar',
    name: 'The Cedar Residence',
    price: '$1,550,000',
    location: 'Highland Forest',
    features: '4 Bed • 4 Bath • 3,200 sqft',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    tag: 'Family Favorite',
    match: 94
  },
  {
    id: 'onyx',
    name: 'Onyx Executive Suite',
    price: '$2,400,000',
    location: 'Financial District',
    features: '2 Bed • 2 Bath • 1,800 sqft',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800',
    tag: 'Executive Choice',
    match: 91
  }
];

const PropertyGallery: React.FC<PropertyGalleryProps> = ({ isSessionActive, isConnecting, onToggleSession }) => {
  const suggestions = [
    "i want to search similar options to the house azure",
    "i want to schedule a visit at the cedar house",
    "i want to know more details about onyx propert",
    "Tell me about the Azure Penthouse"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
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

  useEffect(() => {
    const interval = setInterval(() => {
      setIsExiting(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % suggestions.length);
        setIsExiting(false);
      }, 500);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !scrollRefs.current.includes(el)) {
      scrollRefs.current.push(el);
    }
  };

  const revealClass = "opacity-0 translate-y-12 scale-[0.98] transition-all duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1)";

  return (
    <section id="properties-section" className="bg-white py-24 md:py-32 border-t border-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Gallery Header */}
        <div 
          ref={addToRefs}
          className={`flex flex-col lg:flex-row items-center justify-between mb-24 gap-12 ${revealClass}`}
        >
          <div className="flex-1 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-[#FF8D80] font-bold text-[10px] uppercase tracking-[0.3em] mb-4">
              <Sparkles size={12} />
              Interactive Agent Portfolio
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1A1A1A] tracking-tight leading-[1.1] max-w-2xl mb-8">
              Try asking the AI about <br className="hidden lg:block" /> these exclusive listings.
            </h2>
            
            <div className="flex flex-col md:flex-row items-center justify-center lg:justify-start gap-4">
               <span className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] shrink-0">Try saying:</span>
               <div className="relative min-h-[40px] flex items-center">
                  <div 
                    className={`transition-all duration-500 transform ${
                      isExiting ? 'opacity-0 -translate-x-2' : 'opacity-100 translate-x-0'
                    }`}
                  >
                    <p className="text-[#FF8D80] font-bold text-sm md:text-base tracking-tight bg-[#FFF5F4] px-6 py-2 rounded-full border border-[#FF8D80]/10">
                      "{suggestions[currentIndex]}"
                    </p>
                  </div>
               </div>
            </div>
          </div>

          <div className="relative shrink-0 flex items-center justify-center p-4">
            <div className={`absolute w-[180px] h-[180px] md:w-[240px] md:h-[240px] bg-[#FF8D80]/10 rounded-full blur-3xl transition-opacity duration-1000 ${isSessionActive ? 'opacity-100 animate-pulse' : 'opacity-0'}`}></div>
            
            <button 
              onClick={onToggleSession}
              disabled={isConnecting}
              className={`group relative w-36 h-36 md:w-48 md:h-48 rounded-full font-bold transition-all duration-500 flex flex-col items-center justify-center shadow-2xl active:scale-95 z-10 overflow-hidden shadow-[#FF8D80]/20 ${
                isSessionActive 
                  ? 'bg-red-500 text-white animate-liquid' 
                  : 'bg-gradient-to-br from-[#FF8D80] to-[#FFB1A8] text-white hover:scale-105 animate-liquid-slow'
              }`}
            >
              <div className="mb-2 transition-transform duration-500 group-hover:scale-110">
                {isConnecting ? (
                  <Loader2 className="animate-spin" size={36} />
                ) : isSessionActive ? (
                  <Square size={32} fill="currentColor" />
                ) : (
                  <Mic size={40} />
                )}
              </div>
              <div className="flex flex-col items-center leading-none">
                <span className="uppercase tracking-[0.2em] text-[10px] opacity-80 mb-2 font-black">
                  {isConnecting ? 'Waiting' : 'Instant AI'}
                </span>
                <span className="text-sm md:text-base whitespace-nowrap font-bold">
                  {isConnecting ? 'Connecting' : isSessionActive ? 'End Call' : 'Start Talking'}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Properties Grid - Re-styled for Workflow Card look */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {properties.map((prop, idx) => (
            <div 
              key={prop.id} 
              ref={addToRefs}
              style={{ transitionDelay: `${idx * 150}ms` }}
              className={`group relative bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.06)] hover:shadow-[0_48px_96px_-24px_rgba(255,141,128,0.15)] ${revealClass} flex flex-col hover:-translate-y-2 transition-all duration-500 pb-10`}
            >
              {/* Image Area */}
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={prop.image} 
                  alt={prop.name} 
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                />
                
                {/* Modern Badges */}
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  <span className="bg-white/90 backdrop-blur-md text-[#1A1A1A] text-[9px] font-black uppercase tracking-[0.2em] px-3 py-2 rounded-lg border border-white/20 shadow-sm">
                    {prop.tag}
                  </span>
                </div>

                <div className="absolute bottom-6 left-6">
                  <div className="bg-white px-4 py-2 rounded-2xl flex items-center gap-2 shadow-xl border border-white/50">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="font-black text-[10px] text-[#1A1A1A] uppercase tracking-tighter">AI Analysis: {prop.match}% Match</span>
                  </div>
                </div>

                {/* Corner Action Button */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                   <div className="w-10 h-10 bg-[#FF8D80] rounded-full flex items-center justify-center text-white shadow-xl">
                      <ArrowUpRight size={18} />
                   </div>
                </div>
              </div>

              {/* Content Area - Styled like Workflow Cards */}
              <div className="p-10 flex flex-col flex-grow text-left">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-[800] text-[#1A1A1A] leading-tight tracking-tight">{prop.name}</h3>
                </div>
                
                <div className="flex flex-col gap-5 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#F0F9FB] flex items-center justify-center text-[#4FD1C5]">
                      <MapPin size={14} />
                    </div>
                    <span className="text-[13px] font-bold text-[#1A1A1A] opacity-60 tracking-tight">{prop.location}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#FFF5F4] flex items-center justify-center text-[#FF8D80]">
                      <DollarSign size={14} />
                    </div>
                    <span className="text-[15px] font-[800] text-[#1A1A1A] tracking-tight">{prop.price}</span>
                  </div>
                </div>

                <div className="bg-gray-50/80 rounded-2xl p-5 border border-gray-100 mb-0">
                  <p className="text-[11px] text-gray-400 font-black uppercase tracking-widest mb-2">Specifications</p>
                  <p className="text-xs text-[#1A1A1A] font-bold leading-relaxed">
                    {prop.features}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes liquid {
          0%, 100% { border-radius: 65% 35% 35% 65% / 65% 35% 65% 35%; transform: scale(1); }
          33% { border-radius: 40% 60% 70% 30% / 50% 60% 30% 60%; transform: scale(1.02); }
          66% { border-radius: 50% 50% 50% 50% / 50% 50% 50% 50%; transform: scale(0.98); }
        }
        @keyframes liquid-slow {
          0%, 100% { border-radius: 50%; }
          25% { border-radius: 58% 42% 55% 45% / 45% 55% 42% 58%; }
          50% { border-radius: 45% 55% 48% 52% / 58% 42% 52% 48%; }
          75% { border-radius: 52% 48% 60% 40% / 40% 60% 48% 52%; }
        }
        .animate-liquid {
          animation: liquid 3s ease-in-out infinite;
        }
        .animate-liquid-slow {
          animation: liquid-slow 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default PropertyGallery;
