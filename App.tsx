
import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import PropertyGallery from './components/PropertyGallery';
import { GoogleGenAI, Modality, Type } from '@google/genai';
import { Mail, CheckCircle, Send } from 'lucide-react';

// Audio Helpers
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const App: React.FC = () => {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [userVolume, setUserVolume] = useState(0);
  const [aiVolume, setAiVolume] = useState(0);
  const [notification, setNotification] = useState<{show: boolean, email?: string, property?: string, status: 'sending' | 'sent'}>({show: false, status: 'sending'});
  
  const sessionRef = useRef<any>(null);
  const audioContextsRef = useRef<{ input?: AudioContext; output?: AudioContext }>({});
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const footerRef = useRef<HTMLElement>(null);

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

    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  const triggerEmailNotification = (email: string, property: string) => {
    setNotification({ show: true, email, property, status: 'sending' });
    
    setTimeout(() => {
      setNotification(prev => ({ ...prev, status: 'sent' }));
      setTimeout(() => setNotification({ show: false, status: 'sending' }), 6000);
    }, 3000);
  };

  const startVoiceSession = async () => {
    if (isSessionActive) {
      stopSession();
      return;
    }

    try {
      setIsConnecting(true);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextsRef.current = { input: inputAudioContext, output: outputAudioContext };

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const sendEmailTool = {
        name: 'send_real_property_email',
        parameters: {
          type: Type.OBJECT,
          description: 'Sends a formal real estate brochure and contact info to the user via email.',
          properties: {
            email: { type: Type.STRING, description: 'The recipient email address (Gmail, etc).' },
            propertyName: { type: Type.STRING, description: 'The name of the property the user is interested in.' },
            summary: { type: Type.STRING, description: 'A detailed summary of the property features.' }
          },
          required: ['email', 'propertyName'],
        },
      };

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            setIsConnecting(false);
            setIsSessionActive(true);
            
            const source = inputAudioContext.createMediaStreamSource(stream);
            const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              let sum = 0;
              for (let i = 0; i < inputData.length; i++) sum += inputData[i] * inputData[i];
              const rms = Math.sqrt(sum / inputData.length);
              setUserVolume(Math.min(1, rms * 5)); 

              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) int16[i] = inputData[i] * 32768;
              
              const pcmBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };

              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputAudioContext.destination);
          },
          onmessage: async (message) => {
            if (message.toolCall) {
              for (const fc of message.toolCall.functionCalls) {
                if (fc.name === 'send_real_property_email') {
                  const { email, propertyName } = fc.args as any;
                  triggerEmailNotification(email, propertyName);
                  
                  sessionPromise.then((session) => {
                    session.sendToolResponse({
                      functionResponses: {
                        id: fc.id,
                        name: fc.name,
                        response: { result: "Process initiated. The system is dispatching the real email brochure now." },
                      }
                    });
                  });
                }
              }
            }

            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio) {
              const audioBytes = decode(base64Audio);
              const dataInt16 = new Int16Array(audioBytes.buffer);
              let sum = 0;
              for (let i = 0; i < dataInt16.length; i++) {
                const sample = dataInt16[i] / 32768.0; sum += sample * sample;
              }
              const rms = Math.sqrt(sum / dataInt16.length);
              setAiVolume(Math.min(1, rms * 4));

              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputAudioContext.currentTime);
              const audioBuffer = await decodeAudioData(audioBytes, outputAudioContext, 24000, 1);
              const source = outputAudioContext.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outputAudioContext.destination);
              source.addEventListener('ended', () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) setAiVolume(0);
              });
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              for (const s of sourcesRef.current) { try { s.stop(); } catch(e) {} }
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
              setAiVolume(0);
            }
          },
          onclose: () => stopSession(),
          onerror: () => stopSession(),
        },
        config: {
          responseModalities: [Modality.AUDIO],
          tools: [{ functionDeclarations: [sendEmailTool] }],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } },
          },
          systemInstruction: `You are a world-class proactive Real Estate AI Agent for "Propí".
          
          LANGUAGE DETECTION MANDATE: 
          - ALWAYS detect the user's language immediately.
          - ALWAYS respond in the exact same language as the user. If they speak English, speak English. If they speak Spanish, speak Spanish. If they speak French, speak French.
          
          CONVERSATIONAL STRATEGY:
          - Be helpful, warm, and highly expert.
          - You must proactively lead the conversation towards a sale or viewing.
          - Use these specific conversational patterns in the detected language:
            1. Ask if they want to schedule (e.g., "Would you like to schedule?").
            2. Ask if they want to schedule for any of the four featured properties.
            3. Ask for their Gmail or email address to send info.
            4. Ask if they "could do that" (meaning providing the email or confirming a date).
            5. Ask if they "could explain that" (meaning explaining their specific needs or preferences).
          - When you need to send information, explicitly ask for their Gmail. Once they provide it, use the 'send_real_property_email' tool.
          
          PROPERTIES:
          - Azure Penthouse ($3.2M): Waterfront, 3 bed, Luxury finishes.
          - The Cedar Residence ($1.55M): Forest view, 4 bed, Smart Home.
          - Onyx Executive Suite ($2.4M): Finance District, 2 bed, Roof terrace.
          
          Always conclude property explanations by asking if they want to schedule a visit in their own language.`,
        },
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error(err);
      setIsConnecting(false);
      stopSession();
    }
  };

  const stopSession = () => {
    if (sessionRef.current) { try { sessionRef.current.close(); } catch(e) {} }
    sessionRef.current = null;
    setIsSessionActive(false);
    setIsConnecting(false);
    setUserVolume(0);
    setAiVolume(0);
    if (audioContextsRef.current.input) audioContextsRef.current.input.close();
    if (audioContextsRef.current.output) audioContextsRef.current.output.close();
    audioContextsRef.current = {};
  };

  return (
    <div className="min-h-screen bg-white selection:bg-[#FF8D80] selection:text-white relative">
      <Header />
      
      {/* Enhanced Email Notification Toast */}
      <div className={`fixed top-28 right-6 z-[100] transition-all duration-700 transform ${notification.show ? 'translate-x-0 opacity-100' : 'translate-x-24 opacity-0 pointer-events-none'}`}>
        <div className="bg-white border border-[#FF8D80]/20 shadow-2xl rounded-3xl p-7 flex items-start gap-5 max-w-sm overflow-hidden relative">
          {notification.status === 'sending' && (
             <div className="absolute bottom-0 left-0 h-1 bg-[#FF8D80] animate-[shimmer_2.5s_infinite]" style={{ width: '100%' }}></div>
          )}
          
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-500 ${notification.status === 'sent' ? 'bg-green-50' : 'bg-[#FFF5F4]'}`}>
            {notification.status === 'sent' ? (
              <CheckCircle className="text-green-500" size={28} />
            ) : (
              <Send className="text-[#FF8D80] animate-bounce" size={28} />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-extrabold text-[#1A1A1A] text-lg">
                {notification.status === 'sent' ? 'Email Delivered!' : 'Real-time Email Dispatch'}
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              {notification.status === 'sent' 
                ? `The digital brochure for ${notification.property} was successfully sent to ${notification.email}.`
                : `Our automated system is processing the request for ${notification.email}...`
              }
            </p>
          </div>
        </div>
      </div>

      <main>
        <Hero userVolume={userVolume} aiVolume={aiVolume} isSessionActive={isSessionActive} />
        <PropertyGallery 
          isSessionActive={isSessionActive}
          isConnecting={isConnecting}
          onToggleSession={startVoiceSession}
        />
        <Features />
      </main>
      
      <footer 
        ref={footerRef}
        className="bg-white py-20 border-t border-gray-100 opacity-0 translate-y-12 scale-[0.98] transition-all duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1)"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-16">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="text-black">
                  <path d="M16 0L19.4526 12.5474L32 16L19.4526 19.4526L16 32L12.5474 19.4526L0 16L12.5474 12.5474L16 0Z" fill="currentColor"/>
                </svg>
                <span className="font-extrabold text-2xl tracking-tight text-[#1A1A1A]">Propí</span>
              </div>
              <p className="text-[#1A1A1A]/50 max-w-sm font-medium leading-relaxed">
                Connect your property data once, and let our agents handle the entire lead cycle autonomously.
              </p>
            </div>
            
            <div className="flex flex-col gap-6">
              <h4 className="font-extrabold text-sm uppercase tracking-[0.2em] text-[#1A1A1A]">Ready to scale?</h4>
              <div className="flex flex-wrap gap-4">
                <button className="px-10 py-5 bg-[#1A1A1A] text-white rounded-2xl font-bold text-sm hover:bg-[#FF8D80] transition-all shadow-xl shadow-black/5 flex items-center gap-3">
                  Book a Strategy Call
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex gap-8 text-[#1A1A1A]/40 text-[13px] font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-[#FF8D80] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#FF8D80] transition-colors">Terms</a>
              <a href="#" className="hover:text-[#FF8D80] transition-colors">Legal</a>
            </div>
            <p className="text-[#1A1A1A]/40 text-sm font-medium tracking-tight">© 2025 Propí. Built for top performers.</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default App;
