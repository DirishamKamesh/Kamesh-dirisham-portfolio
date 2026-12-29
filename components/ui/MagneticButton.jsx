'use client';

import React, { useRef } from 'react';
import { useFinePointer } from '@/hooks/useFinePointer';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/lib/utils';

export function Magnetic({ children, strength = 0.28, className = '' }) {
  const ref = useRef(null);
  const hasFinePointer = useFinePointer();
  const reducedMotion = useReducedMotionPref();

  const handlePointerMove = (e) => {
    if (!hasFinePointer || reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = (e.clientX - centerX) * strength;
    const dy = (e.clientY - centerY) * strength;
    ref.current.style.setProperty('--mag-x', `${dx.toFixed(2)}px`);
    ref.current.style.setProperty('--mag-y', `${dy.toFixed(2)}px`);
  };

  const handlePointerLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty('--mag-x', '0px');
    ref.current.style.setProperty('--mag-y', '0px');
  };

  if (!hasFinePointer || reducedMotion) {
    return <div className={cn('magnetic-wrap', className)}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('magnetic-wrap', className)}
    >
      {children}
    </div>
  );
}
