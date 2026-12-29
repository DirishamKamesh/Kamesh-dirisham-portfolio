'use client';

import React, { useRef, useState } from 'react';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';

const LAYERS = [
  { id: 'geometry', label: 'Solid Form' },
  { id: 'grid', label: 'Blueprint Grid' },
  { id: 'vectors', label: 'Vector Nodes' },
];

export function DKMonogram({ size = 'sm', className = '' }) {
  const reducedMotion = useReducedMotionPref();
  const { isDark } = useTheme();
  const sculptureRef = useRef(null);
  const [activeLayer, setActiveLayer] = useState('geometry');

  if (size === 'sm' || size === 'md') {
    return (
      <span
        className={cn(
          'dk-mono-badge',
          size === 'sm' ? 'is-sm' : 'is-md',
          className
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" fill="none">
          <path
            d="M12 14H24C31.732 14 38 20.268 38 28V36C38 43.732 31.732 50 24 50H12V14Z"
            stroke={isDark ? '#A8DADC' : '#1D3557'}
            strokeWidth="4.5"
          />
          <path d="M38 14V50" stroke="#E63946" strokeWidth="4.5" />
          <path
            d="M52 14L39 32L52 50"
            stroke="#E63946"
            strokeWidth="4.5"
            strokeLinecap="square"
          />
        </svg>
      </span>
    );
  }

  const handlePointerMove = (e) => {
    if (reducedMotion || !sculptureRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    sculptureRef.current.style.setProperty('--mono-x', `${normX.toFixed(2)}px`);
    sculptureRef.current.style.setProperty('--mono-y', `${normY.toFixed(2)}px`);
  };

  const handlePointerLeave = () => {
    if (!sculptureRef.current) return;
    sculptureRef.current.style.setProperty('--mono-x', '0px');
    sculptureRef.current.style.setProperty('--mono-y', '0px');
  };

  const frameFill = isDark ? '#0D1929' : '#F1FAEE';
  const dStroke = isDark ? '#F1FAEE' : '#1D3557';
  const dFill = isDark ? '#457B9D' : '#A8DADC';

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('dk-hero-card', className)}
    >
      <svg className="dk-hero-grid-svg" aria-hidden="true">
        <defs>
          <pattern
            id="dk-hero-grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke={isDark ? '#243E5C' : '#A8DADC'}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dk-hero-grid)" />
      </svg>

      <div className="dk-hero-top">
        <span className="dk-hero-id">IDENTITY MONOGRAM · DK-29</span>
        <span className="tabular-nums text-secondary">
          17.6868° N · 83.2185° E
        </span>
      </div>

      <div className="dk-hero-center">
        <div ref={sculptureRef} className="dk-hero-sculpture">
          <svg
            viewBox="0 0 280 280"
            role="img"
            aria-label="Dirisham Kamesh architectural DK monogram blueprint artwork"
          >
            <rect
              x="16"
              y="16"
              width="248"
              height="248"
              fill={frameFill}
              stroke="#457B9D"
              strokeWidth="2"
            />

            <path d="M8 28V8H28" stroke="#E63946" strokeWidth="2.5" fill="none" />
            <path
              d="M252 8H272V28"
              stroke="#E63946"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M8 252V272H28"
              stroke="#E63946"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M252 272H272V252"
              stroke="#E63946"
              strokeWidth="2.5"
              fill="none"
            />

            {(activeLayer === 'grid' || activeLayer === 'vectors') && (
              <g stroke="#457B9D" strokeDasharray="4 4" strokeWidth="1.25">
                <line x1="16" y1="16" x2="264" y2="264" />
                <line x1="264" y1="16" x2="16" y2="264" />
                <circle cx="140" cy="140" r="96" fill="none" />
              </g>
            )}

            <path
              d="M58 66H108C143.346 66 172 94.6538 172 130V150C172 185.346 143.346 214 108 214H58V66Z"
              fill={activeLayer === 'geometry' ? dFill : 'none'}
              fillOpacity={activeLayer === 'geometry' ? 0.35 : 0}
              stroke={dStroke}
              strokeWidth="10"
              className="dk-draw-d"
            />

            <rect
              x="80"
              y="92"
              width="34"
              height="96"
              rx="17"
              fill={frameFill}
              stroke="#A8DADC"
              strokeWidth="2"
            />

            <path
              d="M172 60V220"
              stroke="#E63946"
              strokeWidth="10"
              className="dk-draw-spine"
            />

            <path
              d="M228 66L176 140L228 214"
              fill="none"
              stroke="#E63946"
              strokeWidth="10"
              strokeLinecap="square"
              strokeLinejoin="miter"
              className="dk-draw-arms"
            />

            {activeLayer === 'vectors' && (
              <g fill="#A8DADC" stroke="#0D1929" strokeWidth="1.5">
                <rect x="53" y="61" width="10" height="10" />
                <rect x="53" y="209" width="10" height="10" />
                <rect x="167" y="55" width="10" height="10" />
                <rect x="167" y="215" width="10" height="10" />
                <rect x="223" y="61" width="10" height="10" />
                <rect x="223" y="209" width="10" height="10" />
              </g>
            )}
          </svg>
        </div>
      </div>

      <div className="dk-hero-controls">
        <span className="dk-layer-label">VIEWPORT LAYER</span>
        <div
          className="dk-layer-group"
          role="group"
          aria-label="Switch monogram construction layer"
        >
          {LAYERS.map((layer) => (
            <button
              key={layer.id}
              type="button"
              aria-pressed={activeLayer === layer.id}
              onClick={() => setActiveLayer(layer.id)}
              className={cn(
                'dk-layer-btn',
                activeLayer === layer.id && 'is-active'
              )}
            >
              {layer.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
