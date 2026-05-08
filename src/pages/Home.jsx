import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import AnimatedText from '../components/AnimatedText';
import BrandCarousel from '../components/BrandCarousel';
import homeVideo from '../assets/video/home_video.mp4';
import './Home.scss';

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-bg-media">
          <video src={homeVideo} autoPlay loop muted playsInline />
        </div>
        
        <div className="hero-content">
          <h1>
            <AnimatedText text={t('hero.title')} as="span" />
          </h1>
          <AnimatedText 
            text={t('hero.subtitle')} 
            className="subtitle" 
            delay={0.2} 
          />
          
          <div className="hero-cta">
            <AnimatedText
              text={t('hero.cta')}
              as={Link}
              to="/portfolio"
              className="btn-primary"
              delay={0.4}
            />
          </div>
        </div>
      </section>

      <section className="home-about-section">
        <div className="home-about-container">
          <div className="about-image-wrapper">
            <img src="/images/me.png" alt="Mayra Arucha" className="about-image" />
          </div>
          <div className="about-content">
            <h2>
              <AnimatedText text={t('home.about.title')} />
            </h2>
            <h3 className="about-subtitle">
              <AnimatedText text={t('home.about.subtitle')} delay={0.1} />
            </h3>
            <div className="about-description">
              <AnimatedText text={t('home.about.description')} as="p" delay={0.2} />
            </div>
            <div className="about-cta">
               <AnimatedText
                text={t('nav.about')}
                as={Link}
                to="/about"
                className="btn-secondary"
                delay={0.3}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="home-brands-section">
        <div className="brands-intro">
           <h2>
              <AnimatedText text={t('home.brands.title')} delay={0.1} />
           </h2>
        </div>
        <BrandCarousel />
      </section>

      <section className="home-services-section">
        <div className="services-container">
          <div className="services-intro">
            <h3 className="section-subtitle">
              <AnimatedText text={t('home.services.subtitle')} />
            </h3>
            <h2>
              <AnimatedText text={t('home.services.title')} delay={0.1} />
            </h2>
          </div>
          
          <div className="services-grid">
            {['life', 'health', 'business'].map((item, index) => (
              <div key={item} className="service-card">
                <AnimatedText text={`0${index + 1}`} as="span" className="service-number" delay={0.1 * index} />
                <h4>
                  <AnimatedText text={t(`home.services.items.${item}.title`)} delay={0.2 + (0.1 * index)} />
                </h4>
                <div className="service-desc">
                  <AnimatedText text={t(`home.services.items.${item}.desc`)} as="p" delay={0.3 + (0.1 * index)} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-testimonials-section">
        <div className="testimonials-container">
          <div className="testimonials-header">
            <h3 className="section-subtitle">
              <AnimatedText text={t('home.testimonials.subtitle')} />
            </h3>
            <h2>
              <AnimatedText text={t('home.testimonials.title')} delay={0.1} />
            </h2>
          </div>

          <div className="testimonials-grid">
            {t('home.testimonials.items', { returnObjects: true })?.map((item, index) => (
              <div key={index} className="testimonial-card">
                <div className="quote-icon">"</div>
                <div className="quote-text">
                  <AnimatedText text={item.quote} as="p" delay={0.2 + (index * 0.1)} />
                </div>
                <div className="quote-author">
                  <AnimatedText text={item.author} as="h4" delay={0.3 + (index * 0.1)} />
                  <AnimatedText text={item.role} as="span" delay={0.4 + (index * 0.1)} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
