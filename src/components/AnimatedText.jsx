import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AnimatedText = ({ text, as: Component = 'p', className = '', delay = 0, ...props }) => {
  const textRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;

    // Reset initial state for HMR or remounts
    gsap.set(el, { y: '100%', opacity: 0 });

    const anim = gsap.to(el, {
      y: '0%',
      opacity: 1,
      duration: 1.2,
      ease: 'power3.out',
      delay: delay,
      scrollTrigger: {
        trigger: el,
        start: 'top 90%', // Trigger when top of element is 90% down viewport
        toggleActions: 'play none none reverse',
      },
    });

    return () => {
      anim.kill();
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [delay, text]); // Re-run if text changes

  return (
    <span className="reveal-text-wrapper">
      <Component ref={textRef} className={`reveal-text ${className}`} {...props}>
        {text}
      </Component>
    </span>
  );
};

export default AnimatedText;
