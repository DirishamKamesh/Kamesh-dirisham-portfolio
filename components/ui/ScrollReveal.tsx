'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  yOffset = 18,
  className = '',
}: ScrollRevealProps) {
  const reducedMotion = useReducedMotionPref();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [timedOut, setTimedOut] = useState(false);

  // Safety fallback so content never stays stuck off-offset in iframes or fast jumps
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setTimedOut(true);
    }, 650);
    return () => window.clearTimeout(timer);
  }, []);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const revealed = inView || timedOut;

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0.92, y: yOffset }}
      transition={{
        duration: 0.45,
        delay: revealed ? delay : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
