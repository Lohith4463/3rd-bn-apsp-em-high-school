import { BookOpen, GraduationCap, Microscope } from 'lucide-react';

const PROGRAMS = [
  {
    icon: BookOpen,
    title: 'Foundational Learning',
    text: 'Nursery to primary classes build reading, writing, numeracy, expression, and classroom habits.',
  },
  {
    icon: Microscope,
    title: 'Middle School Growth',
    text: 'Conceptual science, mathematics, social studies, languages, projects, and guided practice.',
  },
  {
    icon: GraduationCap,
    title: 'High School Readiness',
    text: 'Focused preparation for Class 9 and 10 with tests, revision cycles, mentoring, and exam discipline.',
  },
];

export default function Academics() {
  return (
    <section id="academics" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Academics</span>
          <h2 className="section-title">Structured learning from early years to high school.</h2>
          <p className="section-body">
            A clear academic path helps students learn at the right pace while building curiosity,
            discipline, and confidence in core subjects.
          </p>
        </div>

        <div className="card-grid academics-grid">
          {PROGRAMS.map(({ icon: Icon, title, text }, index) => (
            <article className="card academic-card" key={title}>
              <span className="card-number">0{index + 1}</span>
              <div className="icon-box"><Icon size={26} /></div>
              <h3 className="card-title">{title}</h3>
              <p className="card-text">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
