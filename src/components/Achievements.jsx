import { Medal, Trophy } from 'lucide-react';
import useSchoolContent from '../hooks/useSchoolContent';

export default function Achievements() {
  const { achievements } = useSchoolContent();

  return (
    <section id="achievements" className="section bg-white">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Toppers and Achievements</span>
          <h2 className="section-title">Celebrating student excellence.</h2>
          <p className="section-body">
            Academic toppers and merit achievers are highlighted to encourage students and recognize
            consistent effort across every academic year.
          </p>
        </div>

        <div className="achievement-grid">
          {achievements.map((student, index) => (
            <article className="card achievement-card" key={`${student.name}-${index}`}>
              <div className="achievement-photo" style={{ backgroundImage: `url("${student.photo}")` }}>
                <span><Trophy size={16} /> {student.score}</span>
              </div>
              <div className="achievement-body">
                <div className="achievement-rank"><Medal size={16} /> Topper Highlight</div>
                <h3>{student.name}</h3>
                <p>{student.message}</p>
                <div className="achievement-meta">
                  <span>{student.className}</span>
                  <span>{student.exam}</span>
                  <span>{student.year}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
