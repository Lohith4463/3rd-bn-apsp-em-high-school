import { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { ArrowUp } from 'lucide-react';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', fn, { passive:true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <div id="floating-cluster"
      style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(16px)', pointerEvents: visible ? 'auto' : 'none', transition:'all 0.4s ease' }}>
      {/* Scroll to top */}
      <button onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
        aria-label="Back to top"
        className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
        style={{ background:'white', border:'1px solid #e5e7eb', boxShadow:'0 4px 12px rgba(0,0,0,0.08)', color:'#064e3b' }}
        onMouseEnter={e => { e.currentTarget.style.background='#064e3b'; e.currentTarget.style.color='white'; }}
        onMouseLeave={e => { e.currentTarget.style.background='white'; e.currentTarget.style.color='#064e3b'; }}>
        <ArrowUp size={16}/>
      </button>

      {/* Apply Now */}
      <Link to="admission" smooth duration={700}
        className="btn btn-accent cursor-pointer text-sm shadow-xl"
        style={{ boxShadow:'0 6px 20px rgba(217,119,6,0.35)' }}>
        ✦ Apply Now
      </Link>
    </div>
  );
}
