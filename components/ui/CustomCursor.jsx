'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useFinePointer } from '@/hooks/useFinePointer';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/lib/utils';

export function CustomCursor() {
  const hasFinePointer = useFinePointer();
  const reducedMotion = useReducedMotionPref();
  const cursorRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState(null);
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    if (!hasFinePointer || reducedMotion) return;

    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
      setVisible((prev) => (prev ? prev : true));

      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      const labeledEl = target.closest('[data-cursor-label]');
      if (labeledEl) {
        setHoverLabel(labeledEl.getAttribute('data-cursor-label'));
        setIsInteractive(true);
        return;
      }

      const clickable = target.closest('a, button, input, textarea, select');
      setHoverLabel(null);
      setIsInteractive(Boolean(clickable));
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [hasFinePointer, reducedMotion]);

  if (!hasFinePointer || reducedMotion) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="custom-cursor"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className={cn(
          'custom-cursor-inner',
          hoverLabel ? 'is-labeled' : isInteractive && 'is-interactive'
        )}
      >
        {hoverLabel ? <span>{hoverLabel}</span> : null}
      </div>
    </div>
  );
}
