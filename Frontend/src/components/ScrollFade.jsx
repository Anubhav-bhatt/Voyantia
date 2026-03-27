import { useEffect, useRef, useState } from 'react';

/**
 * Hook that tracks element visibility via IntersectionObserver.
 * Returns [ref, isVisible]. Elements fade in when scrolling into view
 * and fade out when scrolling out.
 */
export const useScrollFade = (threshold = 0.15) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold, rootMargin: '0px 0px -60px 0px' }
    );

    observer.observe(el);
    return () => observer.unobserve(el);
  }, [threshold]);

  return [ref, isVisible];
};

/**
 * Wrapper component that applies scroll fade animation to children.
 */
export const ScrollFade = ({ children, className = '', delay = 0 }) => {
  const [ref, isVisible] = useScrollFade();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};
