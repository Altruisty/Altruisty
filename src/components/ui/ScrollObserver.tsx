'use client';

import React, { useEffect } from 'react';

const REVEAL_SELECTOR =
  '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, .tp_reveal_anim, .title-anim, .img-custom-anim-left, .img-custom-anim-right, .service-items, .case-study-box-items-2, .about-items';

export const ScrollObserver: React.FC = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const revealAllImmediately = () => {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
        el.classList.add('is-revealed');
      });
    };

    if (!('IntersectionObserver' in window)) {
      revealAllImmediately();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 80) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px 80px 0px',
        threshold: 0,
      }
    );

    const checkAndObserve = () => {
      const elements = document.querySelectorAll(REVEAL_SELECTOR);
      const viewportBottom = window.innerHeight + 80;
      elements.forEach((el) => {
        if (el.classList.contains('is-revealed')) return;
        const rect = el.getBoundingClientRect();
        // Reveal elements already inside or scrolled past above the viewport
        if (rect.top <= viewportBottom) {
          el.classList.add('is-revealed');
          observer.unobserve(el);
        } else {
          observer.observe(el);
        }
      });
    };

    let rafPending = false;
    const scheduleCheck = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        checkAndObserve();
      });
    };

    checkAndObserve();
    const initialTimer = window.setTimeout(checkAndObserve, 150);

    const mutationObserver = new MutationObserver(scheduleCheck);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    window.addEventListener('load', checkAndObserve, { passive: true });

    return () => {
      window.clearTimeout(initialTimer);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      window.removeEventListener('load', checkAndObserve);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
};
