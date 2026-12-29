'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/lib/utils';

export function ScrollReveal({
  children,
  delay = 0,
  yOffset = 18,
  className = '',
}) {
  const reducedMotion = useReducedMotionPref();
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setTimeout(() => {
      setTimedOut(true);
    }, 650);

    const el = ref.current;
    let observer = null;

    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setInView(true);
              observer.disconnect();
              break;
            }
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(el);
    }

    return () => {
      window.clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const revealed = inView || timedOut;

  return (
    <div
      ref={ref}
      style={{
        '--reveal-y': `${yOffset}px`,
        '--reveal-delay': `${Math.round(delay * 1000)}ms`,
      }}
      className={cn('scroll-reveal', revealed && 'is-revealed', className)}
    >
      {children}
    </div>
  );
}
