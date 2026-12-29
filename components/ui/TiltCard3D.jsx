'use client';

import React, { useRef } from 'react';
import { useFinePointer } from '@/hooks/useFinePointer';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/lib/utils';

export function TiltCard3D({ children, maxTilt = 4.5, className = '' }) {
  const cardRef = useRef(null);
  const hasFinePointer = useFinePointer();
  const reducedMotion = useReducedMotionPref();

  const handlePointerMove = (e) => {
    if (!hasFinePointer || reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;

    cardRef.current.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--spot-x', `${(px * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty('--spot-y', `${(py * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty('--spot-opacity', '1');
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--rx', '0deg');
    cardRef.current.style.setProperty('--ry', '0deg');
    cardRef.current.style.setProperty('--spot-opacity', '0');
  };

  if (!hasFinePointer || reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={cn('tilt-perspective', className)}>
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="tilt-inner"
      >
        <div aria-hidden="true" className="tilt-spotlight" />
        {children}
      </div>
    </div>
  );
}
