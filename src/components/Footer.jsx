import { Link } from 'react-scroll';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';

const QUICK_LINKS = [
  { label: 'Home', to: 'hero' },
  { label: 'About', to: 'about' },
  { label: 'Academics', to: 'academics' },
  { label: 'Facilities', to: 'facilities' },
  { label: 'Admissions', to: 'admission' },
  { label: 'Contact', to: 'contact' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-list">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} smooth duration={650} offset={-72} className="cursor-pointer">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Contact Info</h3>
            <ul className="footer-list">
              <li>3rd BN APSP EM High School</li>
              <li>APSP Battalion Campus, Kakinada</li>
              <li>+91 98765 43210</li>
              <li>info@apspemhs.edu.in</li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Social Media</h3>
            <p className="footer-copy mb-5">Follow school updates, events, and announcements.</p>
            <div className="social-row">
              <a className="social-link" href="#" aria-label="Facebook"><FaFacebookF size={18} /></a>
              <a className="social-link" href="#" aria-label="Instagram"><FaInstagram size={18} /></a>
              <a className="social-link" href="#" aria-label="YouTube"><FaYoutube size={18} /></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          Copyright {new Date().getFullYear()} 3rd BN APSP EM High School, Kakinada. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
