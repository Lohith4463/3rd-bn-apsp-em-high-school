import { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { Menu, Shield, X } from 'lucide-react';

const NAV = [
  { label: 'Home', to: 'hero' },
  { label: 'About', to: 'about' },
  { label: 'Academics', to: 'academics' },
  { label: 'Facilities', to: 'facilities' },
  { label: 'Admissions', to: 'admission' },
  { label: 'Contact', to: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      <div className="container">
        <div className="nav-inner">
          <Link to="hero" smooth duration={600} className="brand" onClick={close}>
            <span className="brand-mark"><Shield size={22} strokeWidth={2.4} /></span>
            <span>
              <span className="brand-title block">3rd BN APSP</span>
              <span className="brand-subtitle block">EM High School</span>
            </span>
          </Link>

          <div className="nav-menu">
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} smooth duration={650} offset={-72} className="nav-link">
                {item.label}
              </Link>
            ))}
          </div>

          <button className="nav-toggle" aria-label="Toggle navigation" onClick={() => setOpen((value) => !value)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="mobile-menu">
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} smooth duration={650} offset={-72} className="nav-link" onClick={close}>
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
