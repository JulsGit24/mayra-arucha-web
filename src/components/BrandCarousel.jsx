import { useState } from 'react';
import './BrandCarousel.scss';

const brands = [
  { name: 'Aetna', desc: 'Comprehensive health and Medicare solutions.' },
  { name: 'Humana', desc: 'Specialized in Medicare Advantage and senior care.' },
  { name: 'UnitedHealthcare', desc: 'Extensive network of providers globally.' },
  { name: 'Cigna', desc: 'Global health service company.' },
  { name: 'BlueCross', desc: 'Trusted local and national health coverage.' },
  { name: 'Mutual of Omaha', desc: 'Leading provider of life insurance and Medicare supplements.' }
];

const BrandCarousel = () => {
  const [hoveredBrand, setHoveredBrand] = useState(null);

  // Duplicate the array for a smooth infinite loop
  const carouselItems = [...brands, ...brands];

  return (
    <div className="brand-carousel-container">
      <div className="carousel-track">
        {carouselItems.map((brand, index) => (
          <div 
            key={`${brand.name}-${index}`} 
            className="brand-item"
            onMouseEnter={() => setHoveredBrand(brand.name)}
            onMouseLeave={() => setHoveredBrand(null)}
          >
            <div className="brand-logo-placeholder">
              <span>{brand.name}</span>
            </div>
            <div className={`brand-tooltip ${hoveredBrand === brand.name ? 'visible' : ''}`}>
              <p>{brand.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrandCarousel;
