import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';
import './Contact.scss';

const Contact = () => {
  const { t } = useTranslation();
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submittedName, setSubmittedName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const name = e.target.name.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;
    const message = e.target.message.value;
    
    try {
      // Send the payload to our PHP backend script
      const response = await fetch('/sendmail.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, phone, message }),
      });
      
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        setSubmittedName(name);
        setSubmitStatus('success');
        e.target.reset();
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (error) {
      console.error('Email sending error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const closePopup = () => {
    setSubmitStatus(null);
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>
          <AnimatedText text={t('contact.title')} />
        </h1>
        <div className="contact-subtitle">
          <AnimatedText text={t('contact.subtitle')} as="p" delay={0.1} />
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-grid">
          
          {/* Contact Info Column */}
          <div className="contact-info">
            <h2>
              <AnimatedText text={t('contact.info_title')} delay={0.2} />
            </h2>
            
            <div className="info-block">
               <AnimatedText text="Email" as="p" className="info-label" delay={0.3} />
               <a href={`mailto:${t('contact.email')}`} className="info-value hover-underline">
                 <AnimatedText text={t('contact.email')} as="span" delay={0.3} />
               </a>
            </div>

            <div className="info-block">
               <AnimatedText text="Phone" as="p" className="info-label" delay={0.4} />
               <a href={`tel:${t('contact.phone')}`} className="info-value hover-underline">
                 <AnimatedText text={t('contact.phone')} as="span" delay={0.4} />
               </a>
            </div>

            <div className="info-block">
               <AnimatedText text="Office" as="p" className="info-label" delay={0.5} />
               <p className="info-value" dangerouslySetInnerHTML={{__html: t('contact.address')}}></p>
            </div>
          </div>

          {/* Form Column */}
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input type="text" id="name" required placeholder=" " />
                <label htmlFor="name">{t('contact.form.name_label')}</label>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <input type="email" id="email" required placeholder=" " />
                  <label htmlFor="email">{t('contact.form.email_label')}</label>
                </div>
                <div className="form-group">
                  <input type="tel" id="phone" required placeholder=" " />
                  <label htmlFor="phone">{t('contact.form.phone_label')}</label>
                </div>
              </div>

              <div className="form-group">
                <textarea id="message" rows="4" required placeholder=" "></textarea>
                <label htmlFor="message">{t('contact.form.message_label')}</label>
              </div>

              <button type="submit" className="btn-primary" disabled={isSubmitting}>
                {isSubmitting ? '...' : t('contact.form.submit')}
              </button>
            </form>
          </div>
          
        </div>
      </div>

      {/* Pop-up Modal */}
      {submitStatus && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close" onClick={closePopup}>
              <X size={24} />
            </button>
            <div className={`popup-icon ${submitStatus}`}>
              {submitStatus === 'success' ? '✓' : '!'}
            </div>
            <h3>
              {submitStatus === 'success' 
                ? t('contact.popup.success_title', { name: submittedName })
                : t('contact.popup.error_title')}
            </h3>
            <p>
              {submitStatus === 'success'
                ? t('contact.popup.success_msg')
                : t('contact.popup.error_msg', { phone: t('contact.phone') })}
            </p>
            <button className="btn-primary popup-action" onClick={closePopup}>
              {t('contact.popup.close')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
