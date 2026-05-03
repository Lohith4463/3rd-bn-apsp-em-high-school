import { Bus, Dumbbell, FlaskConical, LibraryBig } from 'lucide-react';
import useSchoolContent from '../hooks/useSchoolContent';

const ICONS = [FlaskConical, LibraryBig, Dumbbell, Bus];

export default function Facilities() {
  const { facilities } = useSchoolContent();

  return (
    <section id="facilities" className="section bg-white">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Facilities</span>
          <h2 className="section-title">Essential infrastructure for daily school life.</h2>
          <p className="section-body">
            Clean, practical facilities support academics, physical activity, reading, and safe travel.
          </p>
        </div>

        <div className="card-grid facilities-grid">
          {facilities.map(({ label, text }, index) => {
            const Icon = ICONS[index] || FlaskConical;
            return (
            <div className="card facility-item" key={`${label}-${index}`}>
              <div className="icon-box"><Icon size={26} /></div>
              <h3 className="card-title">{label}</h3>
              <p>{text}</p>
            </div>
          )})}
        </div>
      </div>
    </section>
  );
}
