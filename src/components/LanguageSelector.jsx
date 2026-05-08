import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './LanguageSelector.scss';

const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    // Check if user has already made a selection
    const hasSelected = localStorage.getItem('userLanguageSelected');
    if (!hasSelected) {
      setIsVisible(true);
      // Optional: hide body scroll to prevent interaction behind the modal
      document.body.style.overflow = 'hidden';
    }
  }, []);

  const handleSelect = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('userLanguageSelected', 'true');
    setIsClosing(true);
    
    // allow animation to finish before unmounting
    setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = '';
    }, 600); // matches the CSS transition duration
  };

  if (!isVisible && !isClosing) return null;

  return (
    <div className={`language-selector-overlay ${isClosing ? 'closing' : ''}`}>
      <div className="language-selector-modal">
        <h2>Welcome / Bienvenido</h2>
        <p>
          Please select your preferred language<br/>
          Por favor, seleccione su idioma preferido
        </p>
        
        <div className="language-options">
          <button className="btn-primary" onClick={() => handleSelect('en')}>
            English
          </button>
          <button className="btn-primary" onClick={() => handleSelect('es')}>
            Español
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelector;
