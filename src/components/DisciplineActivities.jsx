const ITEMS = [
  {
    step: '01',
    title: 'Morning Assembly',
    text: 'Prayer, pledge, announcements, and a calm start to the school day.',
  },
  {
    step: '02',
    title: 'Academic Routine',
    text: 'Organized periods, regular evaluation, revision, and teacher guidance.',
  },
  {
    step: '03',
    title: 'Sports Practice',
    text: 'Physical training and games encourage fitness, teamwork, and discipline.',
  },
  {
    step: '04',
    title: 'Cultural Activities',
    text: 'Debate, art, music, and school events help students express themselves.',
  },
];

export default function DisciplineActivities() {
  return (
    <section id="activities" className="section section-dark">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Discipline and Activities</span>
          <h2 className="section-title">A balanced routine with purpose.</h2>
          <p className="section-body">
            Students learn structure through daily practices while still receiving space for sports,
            creativity, teamwork, and leadership.
          </p>
        </div>

        <div className="timeline">
          {ITEMS.map((item) => (
            <article className="timeline-card" key={item.title}>
              <span className="timeline-dot" />
              <div className="timeline-step">{item.step}</div>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-text">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
