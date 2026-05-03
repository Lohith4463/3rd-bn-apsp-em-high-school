import { Link } from 'react-scroll';
import { ArrowRight, Bell, Search, Shield, Star } from 'lucide-react';
import useSchoolContent from '../hooks/useSchoolContent';

export default function Hero() {
  const { hero } = useSchoolContent();

  return (
    <section id="hero" className="hero-section" style={{ '--hero-image': `url("${hero.image}")` }}>
      <div className="hero-orbit hero-orbit-one" />
      <div className="hero-orbit hero-orbit-two" />

      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="hero-kicker">{hero.kicker}</p>
            <h1 className="hero-title">{hero.title}</h1>
            <p className="hero-tagline">
              {hero.tagline}
            </p>
            <div className="hero-actions">
              <Link to="admission" smooth duration={700} offset={-72} className="btn btn-primary">
                {hero.primaryButton} <ArrowRight size={18} />
              </Link>
              <Link to="about" smooth duration={700} offset={-72} className="btn btn-secondary">
                {hero.secondaryButton} <Search size={18} />
              </Link>
            </div>
          </div>

          <aside className="hero-panel" aria-label="School highlights">
            <div className="hero-crest">
              <Shield size={46} />
            </div>
            <div>
              <p className="hero-panel-kicker">School Code</p>
              <h2>{hero.panelTitle}</h2>
            </div>

            <div className="hero-mini-grid">
              <div>
                <strong>25+</strong>
                <span>Years</span>
              </div>
              <div>
                <strong>1500+</strong>
                <span>Students</span>
              </div>
            </div>

            <div className="hero-notice">
              <Bell size={18} />
              <span>{hero.notice}</span>
            </div>

            <div className="hero-rating">
              <Star size={18} />
              <span>Safe APSP campus learning environment</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
