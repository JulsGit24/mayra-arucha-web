import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import './Header.scss';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleLanguage = () => {
    const newLang = i18n.language.startsWith('es') ? 'en' : 'es';
    i18n.changeLanguage(newLang);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Determine if we need light or dark text initially
  const isHomePage = location.pathname === '/';
  const headerClass = `header ${isScrolled ? 'scrolled' : ''} ${!isHomePage ? 'internal-page' : ''}`;

  return (
    <header className={headerClass}>
      <div className="header-container">
        <Link to="/" className="logo">
          VA INSURANCE LLC
        </Link>

        <nav className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>{t('nav.home')}</Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>{t('nav.about')}</Link>
          <Link to="/portfolio" className={location.pathname === '/portfolio' ? 'active' : ''}>{t('nav.portfolio')}</Link>
          <Link to="/medicare" className={location.pathname === '/medicare' ? 'active' : ''}>{t('nav.medicare')}</Link>
          <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>{t('nav.contact')}</Link>
          
          <button className="lang-switcher" onClick={toggleLanguage}>
            {i18n.language.startsWith('es') ? 'EN' : 'ES'}
          </button>

          <Link to="/contact" className="header-cta-btn">
            {t('nav.book_consultation')}
          </Link>
        </nav>

        <button 
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'menu-open' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
