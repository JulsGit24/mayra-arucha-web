import { useTranslation } from 'react-i18next';
import AnimatedText from '../components/AnimatedText';
import './About.scss';

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero-container">
          <div className="about-hero-text">
            <h3 className="section-subtitle">
              <AnimatedText text={t('about.subtitle')} />
            </h3>
            <h1>
              <AnimatedText text={t('about.title')} delay={0.1} />
            </h1>
          </div>
          <div className="about-hero-media">
             <img src="/images/me.png" alt="Mayra Arucha Portrait" />
          </div>
        </div>
      </section>

      <section className="about-content-section">
        <div className="content-container">
           <div className="bio-block">
              <AnimatedText text={t('about.content')} as="p" delay={0.2} />
           </div>

           <div className="bio-extra">
               <div className="stat-card">
                  <AnimatedText text="20+" as="h3" delay={0.3} />
                  <AnimatedText text={t('about.stats.years')} as="p" delay={0.4} />
               </div>
               <div className="stat-card">
                  <AnimatedText text="1000+" as="h3" delay={0.4} />
                  <AnimatedText text={t('about.stats.clients')} as="p" delay={0.5} />
               </div>
               <div className="stat-card">
                  <AnimatedText text="24/7" as="h3" delay={0.5} />
                  <AnimatedText text={t('about.stats.support')} as="p" delay={0.6} />
               </div>
           </div>
        </div>
      </section>

      <section className="about-extended-section">
        
        {/* First staggered block */}
        <div className="extended-block reverse">
          <div className="extended-text">
             <AnimatedText text={t('about.content2')} as="p" delay={0.2} />
          </div>
          <div className="extended-media">
            <img src="/images/me2.png" alt="Mayra Arucha Professional" />
          </div>
        </div>

        {/* Second staggered block */}
        <div className="extended-block">
          <div className="extended-media">
            <img src="/images/me3.png" alt="Mayra Arucha Office" />
          </div>
           <div className="extended-text">
             <AnimatedText text={t('about.content3')} as="p" delay={0.2} />
          </div>
        </div>

      </section>
    </div>
  );
};

export default About;
