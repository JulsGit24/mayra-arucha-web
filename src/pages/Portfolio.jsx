import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import AnimatedText from '../components/AnimatedText';
import InteractiveMap from '../components/InteractiveMap';
import './Portfolio.scss';

const Portfolio = () => {
  const { t } = useTranslation();

  const services = ['life', 'health', 'business'];

  return (
    <div className="portfolio-page">
      <div className="portfolio-header">
        <h3 className="section-subtitle">
          <AnimatedText text={t('home.services.subtitle')} />
        </h3>
        <h1>
          <AnimatedText text={t('services.title')} delay={0.1} />
        </h1>
        <div className="portfolio-intro">
          <AnimatedText text={t('services.subtitle')} as="p" delay={0.2} />
        </div>
      </div>

      <div className="portfolio-list">
        {services.map((item, index) => (
          <section key={item} className="portfolio-item">
            <div className="portfolio-item-content">
              <div className="item-meta">
                <AnimatedText text={`0${index + 1}`} as="span" className="item-number" />
              </div>
              <div className="item-details">
                <h2>
                  <AnimatedText text={t(`home.services.items.${item}.title`)} delay={0.1} />
                </h2>
                <div className="item-desc">
                  <AnimatedText text={t(`home.services.items.${item}.desc`)} as="p" delay={0.2} />
                </div>
                <div className="item-action">
                  <AnimatedText 
                    text={t('nav.contact')} 
                    as={Link}
                    to="/contact"
                    className="btn-secondary" 
                    delay={0.3} 
                  />
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <InteractiveMap />
    </div>
  );
};

export default Portfolio;
