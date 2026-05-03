import { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';

export default function LoadingScreen({ onDone }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let raf;
    const t0 = performance.now();
    const dur = 1600;
    const tick = now => {
      const p = Math.min(((now - t0) / dur) * 100, 100);
      setPct(Math.round(p));
      if (p < 100) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 150);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-7"
      style={{ background:'linear-gradient(150deg, #052e16, #064e3b)' }}>
      {/* Logo */}
      <div className="relative">
        <div className="w-20 h-20 rounded-2xl flex items-center justify-center"
          style={{ background:'rgba(251,191,36,0.15)', border:'1px solid rgba(251,191,36,0.25)' }}>
          <Shield size={36} style={{ color:'#fbbf24' }} strokeWidth={2}/>
        </div>
        {/* Spinning ring */}
        <div className="absolute -inset-4 rounded-full border border-dashed anim-spin-slow"
          style={{ borderColor:'rgba(251,191,36,0.15)' }}></div>
      </div>

      <div className="text-center">
        <h2 className="display-title text-white text-xl mb-1">3rd BN APSP EM High School</h2>
        <p className="text-xs font-semibold tracking-[3px] uppercase" style={{ color:'rgba(255,255,255,0.35)' }}>
          Kakinada · Andhra Pradesh
        </p>
      </div>

      {/* Progress */}
      <div className="flex flex-col items-center gap-2">
        <div className="w-40 h-1 rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,0.08)' }}>
          <div className="h-full rounded-full transition-all duration-100"
            style={{ width:`${pct}%`, background:'linear-gradient(90deg, #d97706, #fbbf24)' }}/>
        </div>
        <p className="text-[10px]" style={{ color:'rgba(255,255,255,0.25)' }}>Loading {pct}%</p>
      </div>
    </div>
  );
}
