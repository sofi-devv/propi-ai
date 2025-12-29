
import React, { useEffect, useRef } from 'react';

interface WaveOptions {
  count: number;
  color: string;
  speed: number;
  amplitude: number;
  frequency: number;
  baseY: number;
  dash?: number[];
  lineWidth?: number;
  pulseSpeed?: number;
  isReactive?: boolean;
}

interface WaveVisualProps {
  userVolume?: number;
  aiVolume?: number;
  isActive?: boolean;
}

const WaveVisual: React.FC<WaveVisualProps> = ({ userVolume = 0, aiVolume = 0, isActive = false }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    window.addEventListener('resize', resize);
    resize();

    const drawWave = (opt: WaveOptions, reactiveVolume: number) => {
      const { count, color, speed, amplitude, frequency, baseY, dash, lineWidth = 1.8, pulseSpeed = 0.5, isReactive = true } = opt;
      const w = canvas.width / window.devicePixelRatio;
      const h = canvas.height / window.devicePixelRatio;

      ctx.save();
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      
      // If not reactive, volume boost is 0. If reactive, we use a softer multiplier
      const volumeBoost = isReactive ? reactiveVolume * 2.8 : 0;
      const globalPulse = (Math.sin(time * pulseSpeed) * 0.1 + 0.9) + (volumeBoost * 0.5);
      
      for (let i = 0; i < count; i++) {
        const lineTimeOffset = i * 0.45;
        const individualSpeed = speed * (1.1 + i * 0.1);
        const lineAmplitude = amplitude * (1.0 + Math.sin(time * 0.5 + i) * 0.2) * globalPulse;
        
        ctx.beginPath();
        ctx.lineWidth = isReactive ? lineWidth + (volumeBoost * 3) : lineWidth;
        ctx.strokeStyle = color;
        
        const alphaBase = isReactive ? 0.2 : 0.4;
        ctx.globalAlpha = Math.min(0.8, alphaBase + Math.sin(time * 0.6 + i * 0.5) * 0.1 + (volumeBoost * 0.4));
        
        if (dash) ctx.setLineDash(dash);

        for (let x = 0; x <= w; x += 2) {
          const xNorm = x / w;
          
          let y = Math.sin(xNorm * frequency + time * individualSpeed + lineTimeOffset) * lineAmplitude;
          y += Math.sin(xNorm * frequency * 2.2 - time * speed * 3) * (lineAmplitude * 0.2);
          
          // Only add jitter/volatility to reactive layers
          if (isReactive && volumeBoost > 0.05) {
             y += Math.sin(xNorm * 50 + time * 35) * (volumeBoost * 12);
          }

          const envelope = Math.pow(Math.sin(Math.PI * xNorm), 1.2);
          y *= envelope;

          const finalY = (baseY / 100) * h + y;

          if (x === 0) {
            ctx.moveTo(x, finalY);
          } else {
            ctx.lineTo(x, finalY);
          }
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Ambient Background Waves (NON-REACTIVE)
      // These move constantly and elegantly regardless of audio input.
      drawWave({
        count: 4,
        color: '#FF8D80',
        speed: 0.02,
        amplitude: 35,
        frequency: 2.8,
        baseY: 50,
        lineWidth: 1.5,
        isReactive: false
      }, 0);

      // 2. AI Voice Layer (REACTIVE to AI)
      drawWave({
        count: 6,
        color: '#FF8D80',
        speed: 0.05,
        amplitude: 45,
        frequency: 4.5,
        baseY: 50,
        lineWidth: 2.5,
        isReactive: true
      }, aiVolume);

      // 3. User Voice Layer (REACTIVE to User)
      drawWave({
        count: 4,
        color: '#4FD1C5',
        speed: -0.04,
        amplitude: 30,
        frequency: 6.5,
        baseY: 50,
        lineWidth: 2.0,
        isReactive: true
      }, userVolume);

      time += 0.04;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [userVolume, aiVolume, isActive]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[220px] md:h-[280px] pointer-events-none select-none z-10"
    >
      <canvas 
        ref={canvasRef} 
        className="block"
      />
    </div>
  );
};

export default WaveVisual;
