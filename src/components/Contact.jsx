import { Clock, Mail, MapPin, Phone } from 'lucide-react';

const DETAILS = [
  { icon: MapPin, label: 'Address', text: 'APSP Battalion Campus, Kakinada, Andhra Pradesh 533001' },
  { icon: Phone, label: 'Phone', text: '+91 98765 43210' },
  { icon: Mail, label: 'Email', text: 'info@apspemhs.edu.in' },
  { icon: Clock, label: 'Office Hours', text: 'Monday to Saturday, 7:00 AM to 2:30 PM' },
];

export default function Contact() {
  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="contact-grid">
          <div>
            <span className="section-kicker">Contact</span>
            <h2 className="section-title">Visit or contact the school office.</h2>
            <p className="section-body">
              For admissions, certificates, fee details, or general enquiries, reach the office during
              school working hours.
            </p>

            <div className="contact-info mt-8">
              {DETAILS.map(({ icon: Icon, label, text }) => (
                <div className="card contact-item" key={label}>
                  <div className="icon-box m-0"><Icon size={22} /></div>
                  <div>
                    <h3 className="card-title text-base">{label}</h3>
                    <p className="card-text">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card map-frame">
            <iframe
              title="3rd BN APSP EM High School location"
              src="https://www.google.com/maps?q=Kakinada%20Andhra%20Pradesh&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
