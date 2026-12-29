'use client';

import React, { useState } from 'react';
import {
  Code2,
  Palette,
  Braces,
  Atom,
  GitBranch,
  Terminal,
  CheckCircle2,
} from 'lucide-react';
import { frontendToolkitItems } from '@/data/skills';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { soundController } from '@/lib/sound';
import { cn } from '@/lib/utils';

const TOOLKIT_ICONS = {
  html5: Code2,
  css3: Palette,
  javascript: Braces,
  react: Atom,
  git: GitBranch,
};

function resolveIconTone(accentColor) {
  if (accentColor === '#E63946') return 'is-red';
  if (accentColor === '#457B9D') return 'is-tech';
  return 'is-accent';
}

export function TechStackSection() {
  const [activeId, setActiveId] = useState('html5');

  const activeItem =
    frontendToolkitItems.find((item) => item.id === activeId) ??
    frontendToolkitItems[0];

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="portfolio-section tech-section"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid tech-bg-grid"
      />

      <div className="container tech-stack-wrap">
        <ScrollReveal className="section-header-row">
          <div className="section-header-copy">
            <div className="section-kicker">
              <Terminal className="icon-35" aria-hidden="true" />
              <span>02. FRONTEND TOOLKIT · CORE ARCHITECTURE</span>
            </div>
            <h2 id="tech-stack-heading" className="section-title">
              Core Frontend Tech Stack
            </h2>
            <p className="section-subtitle">
              The core web technologies and version control tools I use to build
              responsive user interfaces and collaborate on software projects.
            </p>
          </div>

          <div aria-live="polite" className="tech-readout">
            <span className="text-secondary">SELECTED SPEC: </span>
            <span className="text-primary fw-semibold">{activeItem.name}</span>
            <span className="text-tech" style={{ marginLeft: '0.5rem' }}>
              · {activeItem.badge}
            </span>
          </div>
        </ScrollReveal>

        <div
          role="list"
          aria-label="Core frontend technologies"
          className="tech-grid"
        >
          {frontendToolkitItems.map((item) => {
            const IconComponent = TOOLKIT_ICONS[item.id] ?? Code2;
            const isSelected = activeId === item.id;

            return (
              <article
                key={item.id}
                role="listitem"
                onClick={() => {
                  soundController.playSubtleTick(560);
                  setActiveId(item.id);
                }}
                onMouseEnter={() => {
                  setActiveId(item.id);
                }}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    soundController.playSubtleTick(560);
                    setActiveId(item.id);
                  }
                }}
                aria-label={`${item.name} — ${item.role}`}
                className={cn('tech-card', isSelected && 'is-selected')}
              >
                <div aria-hidden="true" className="tech-card-accent" />

                <div className="tech-card-top">
                  <div className="tech-card-meta">
                    <span className="tech-card-idx tabular-nums">
                      {item.index}
                    </span>
                    <span className="tech-card-badge">{item.badge}</span>
                  </div>

                  <div className="tech-icon-box">
                    <IconComponent
                      className={cn(
                        'tech-icon-svg',
                        resolveIconTone(item.accentColor)
                      )}
                    />
                  </div>

                  <div>
                    <h3 className="tech-card-name">{item.name}</h3>
                    <p className="tech-card-role">{item.role}</p>
                  </div>

                  <p className="tech-card-desc">{item.description}</p>
                </div>

                <div className="tech-card-footer">
                  <div className="tech-verified-row">
                    <CheckCircle2
                      className="icon-35 text-red"
                      aria-hidden="true"
                    />
                    <span>Verified in builds:</span>
                  </div>
                  <p className="tech-verified-list">
                    {item.verifiedIn.join(' · ')}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
