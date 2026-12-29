'use client';

import { useEffect, useState } from 'react';

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Skip JS scroll listener when the browser supports CSS scroll-driven animations.
    if (
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline: scroll()')
    ) {
      return;
    }

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="mwg-scroll-progress pointer-events-none fixed left-0 top-0 z-[60] h-0.5 bg-brand-ocean transition-[width] duration-150"
      style={{ width: `${progress * 100}%` }}
      aria-hidden="true"
    />
  );
}
