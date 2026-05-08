import { memo } from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { useTranslation } from 'react-i18next';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import AnimatedText from './AnimatedText';
import './InteractiveMap.scss';

const geoUrl = "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";

// The states where the business operates
const highlightedStates = ["Virginia", "Maryland", "District of Columbia"];

const MapChart = () => {
  const { t } = useTranslation();

  return (
    <div className="interactive-map-section">
      <div className="map-intro">
        <h3 className="section-subtitle">
          <AnimatedText text={t('services.map.subtitle') || "Our Reach"} />
        </h3>
        <h2>
          <AnimatedText text={t('services.map.title') || "Where We Operate"} delay={0.1} />
        </h2>
        <div className="map-desc">
          <AnimatedText 
            text={t('services.map.desc') || "Proudly serving clients across Virginia, Maryland, and the District of Columbia with localized, expert knowledge."} 
            as="p" 
            delay={0.2} 
          />
        </div>
      </div>

      <div className="map-wrapper">
        <ComposableMap projection="geoAlbersUsa" className="us-map">
          <Geographies geography={geoUrl}>
            {({ geographies }) => (
              <>
                {geographies.map(geo => {
                  const isHighlighted = highlightedStates.includes(geo.properties.name);
                  return (
                    <Geography
                      key={geo.rsmKey}
                      stroke="#dcdcdc"
                      geography={geo}
                      fill={isHighlighted ? "var(--color-accent)" : "#eaeaea"}
                      className={isHighlighted ? "highlighted-state" : "standard-state"}
                      data-tooltip-id={isHighlighted ? "state-tooltip" : undefined}
                      data-tooltip-html={
                        isHighlighted 
                          ? `<div><strong>${t(`services.map.states.${geo.properties.name}.title`)}</strong><br/>${t(`services.map.states.${geo.properties.name}.desc`)}</div>` 
                          : undefined
                      }
                      style={{
                        default: { outline: "none", transition: "all 250ms" },
                        hover: { 
                          fill: isHighlighted ? "var(--color-text)" : "#eaeaea", 
                          outline: "none",
                          cursor: isHighlighted ? "pointer" : "default" 
                        },
                        pressed: { outline: "none" },
                      }}
                    />
                  );
                })}
              </>
            )}
          </Geographies>
        </ComposableMap>
        
        <Tooltip 
          id="state-tooltip" 
          className="map-tooltip"
          place="top"
          effect="solid"
          html={true}
        />
      </div>
    </div>
  );
};

export default memo(MapChart);
