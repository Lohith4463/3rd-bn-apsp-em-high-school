import useSchoolContent from '../hooks/useSchoolContent';

const STATS = [
  { value: '25+', label: 'Years' },
  { value: '1500+', label: 'Students' },
  { value: '75+', label: 'Staff' },
];

const VALUES = ['Safe campus', 'English medium', 'Activity-led growth'];

export default function About() {
  const { about } = useSchoolContent();

  return (
    <section id="about" className="section bg-white">
      <div className="container">
        <div className="about-grid">
          <div className="about-copy">
            <span className="section-kicker">{about.kicker}</span>
            <h2 className="section-title">{about.title}</h2>
            <p className="section-body">
              {about.text}
            </p>

            <div className="stats-row">
              {STATS.map((stat) => (
                <div className="card stat" key={stat.label}>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-visual">
            <div className="card about-image" style={{ '--about-image': `url("${about.image}")` }} aria-label="Students learning in a classroom" />
            <div className="about-badge">
              <strong>{about.badgeTitle}</strong>
              <span>{about.badgeText}</span>
            </div>
          </div>
        </div>

        <div className="value-strip">
          {VALUES.map((value) => (
            <span key={value}>{value}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
