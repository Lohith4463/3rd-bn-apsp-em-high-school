import { ArrowRight } from 'lucide-react';
import useSchoolContent from '../hooks/useSchoolContent';

export default function Notices() {
  const { notices } = useSchoolContent();

  return (
    <section id="notices" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Notice Board</span>
          <h2 className="section-title">Latest school updates.</h2>
          <p className="section-body">
            Important announcements are organized clearly so parents and students can scan them quickly.
          </p>
        </div>

        <div className="notice-list">
          {notices.map((notice, index) => (
            <article className="card notice-card" key={`${notice.title}-${index}`}>
              <span className="pin" />
              <div className="notice-date">{notice.date}</div>
              <div>
                <div className="notice-tag">{notice.tag}</div>
                <h3 className="card-title">{notice.title}</h3>
                <p className="card-text">{notice.text}</p>
              </div>
              <ArrowRight size={22} color="var(--gold)" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
