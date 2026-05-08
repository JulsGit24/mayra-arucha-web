import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Linkedin, Facebook } from 'lucide-react';
import './Footer.scss';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "VA Insurance LLC",
            "image": "",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Richmond",
              "addressRegion": "VA",
              "addressCountry": "US"
            },
            "areaServed": ["Virginia", "Maryland", "District of Columbia"]
          })
        }}
      />
      <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="logo">
            Mayra Arucha
          </Link>
          <p className="subtitle">{t('hero.subtitle')}</p>
        </div>
        
        <div className="footer-links">
          <div className="link-group">
            <h4>Menu</h4>
            <ul>
              <li><Link to="/">{t('nav.home')}</Link></li>
              <li><Link to="/about">{t('nav.about')}</Link></li>
              <li><Link to="/portfolio">{t('nav.portfolio')}</Link></li>
              <li><Link to="/contact">{t('nav.contact')}</Link></li>
            </ul>
          </div>
          <div className="link-group">
            <h4>Contact</h4>
            <ul>
              <li>Email: {t('contact.email')}</li>
              <li>📞 {t('contact.phone')}</li>
              <li>📍 <span dangerouslySetInnerHTML={{ __html: t('contact.address') }} /></li>
            </ul>
          </div>

          <div className="link-group">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={22} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook size={22} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-trust">
        <p className="experience-badge">✔ 20+ Years of Industry Experience</p>
        <p className="license-info">Licensed in Virginia, Maryland, and the District of Columbia</p>
        <div className="carrier-logos-text">
          <span>Authorized Retailer for:</span> Anthem • CareFirst • Kaiser Permanente • & More
        </div>
      </div>

      <div className="footer-disclaimer">
        <p>{t('footer.disclaimer')}</p>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} VA Insurance LLC. All rights reserved.</p>
      </div>
    </footer>
    </>
  );
};

export default Footer;
