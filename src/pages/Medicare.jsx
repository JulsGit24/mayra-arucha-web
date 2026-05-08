import { useTranslation } from 'react-i18next';
import AnimatedText from '../components/AnimatedText';
import './Medicare.scss';

const Medicare = () => {
  const { t } = useTranslation();

  return (
    <div className="medicare-page">
      <section className="medicare-hero">
        <div className="medicare-hero-container">
          <div className="medicare-hero-text">
            <h3 className="section-subtitle">
              <AnimatedText text={t('medicare.subtitle')} />
            </h3>
            <h1>
              <AnimatedText text={t('medicare.title')} delay={0.1} />
            </h1>
          </div>
          <div className="medicare-hero-media">
             <img src="/images/medicare/maya1.png" alt="Medicare Services" style={{filter: 'grayscale(30%)'}} />
          </div>
        </div>
      </section>

      <section className="medicare-content-section">
        <div className="content-container">
           <div className="bio-block">
              <AnimatedText text={t('medicare.intro')} as="p" delay={0.2} />
           </div>

           <div className="bio-extra">
               <div className="stat-card">
                  <AnimatedText text="A & B" as="h3" delay={0.3} />
                  <AnimatedText text="Original Medicare" as="p" delay={0.4} />
               </div>
               <div className="stat-card">
                  <AnimatedText text="Part C" as="h3" delay={0.4} />
                  <AnimatedText text="Medicare Advantage" as="p" delay={0.5} />
               </div>
               <div className="stat-card">
                  <AnimatedText text="Part D" as="h3" delay={0.5} />
                  <AnimatedText text="Prescription Drugs" as="p" delay={0.6} />
               </div>
           </div>
        </div>
      </section>

      <section className="medicare-extended-section">
        
        {/* Parts */}
        <div className="extended-block reverse">
          <div className="extended-text">
             <h2><AnimatedText text={t('medicare.parts_title')} /></h2>
             <AnimatedText text={t('medicare.part_a')} as="p" />
             <AnimatedText text={t('medicare.part_b')} as="p" />
             <AnimatedText text={t('medicare.part_c')} as="p" />
             <AnimatedText text={t('medicare.part_d')} as="p" />
          </div>
          <div className="extended-media">
            <img src="/images/medicare/maya2.png" alt="Consultation" />
          </div>
        </div>

        {/* Enrollment and Supplement */}
        <div className="extended-block">
          <div className="extended-media">
            <img src="/images/medicare/maya1.png" alt="Planning" />
          </div>
           <div className="extended-text">
             <h2><AnimatedText text={t('medicare.enrollment_title')} /></h2>
             <AnimatedText text={t('medicare.enrollment_desc')} as="p" />
             <br/>
             <h2><AnimatedText text={t('medicare.supplement_title')} /></h2>
             <AnimatedText text={t('medicare.supplement_desc')} as="p" />
          </div>
        </div>

      </section>

      <div className="disclaimer-wrapper">
         <p>{t('medicare.disclaimer')}</p>
      </div>
    </div>
  );
};

export default Medicare;
