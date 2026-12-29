'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Code2,
  Palette,
  Braces,
  Atom,
  GitBranch,
  Terminal,
  CheckCircle2,
} from 'lucide-react';
import { frontendToolkitItems, FrontendToolkitItem } from '@/data/skills';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { soundController } from '@/lib/sound';

const TOOLKIT_ICONS: Record<
  FrontendToolkitItem['id'],
  React.ComponentType<{ className?: string }>
> = {
  html5: Code2,
  css3: Palette,
  javascript: Braces,
  react: Atom,
  git: GitBranch,
};

export function TechStackSection() {
  const prefersReducedMotion = useReducedMotionPref();
  const [activeId, setActiveId] = useState<FrontendToolkitItem['id']>('html5');

  const activeItem =
    frontendToolkitItems.find((item) => item.id === activeId) ??
    frontendToolkitItems[0];

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="bg-[var(--bg-canvas)] border-b border-[var(--border-subtle)] py-20 sm:py-24 scroll-mt-20 transition-colors duration-300 relative overflow-hidden"
    >
      {/* Restrained blueprint background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid opacity-30"
      />

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border-subtle)]">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#E63946] tracking-wide">
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>02. FRONTEND TOOLKIT · CORE ARCHITECTURE</span>
            </div>
            <h2
              id="tech-stack-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] tracking-tight text-balance"
            >
              Core Frontend Tech Stack
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              The core web technologies and version control tools I use to build
              responsive user interfaces and collaborate on software projects.
            </p>
          </div>

          {/* Active Toolkit Status Readout */}
          <div
            aria-live="polite"
            className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3 flex items-center gap-3 self-start lg:self-auto"
          >
            <div className="text-xs font-mono">
              <span className="text-[var(--text-secondary)]">SELECTED SPEC: </span>
              <span className="text-[var(--text-primary)] font-semibold">
                {activeItem.name}
              </span>
              <span className="text-[var(--accent-technical)] ml-2">
                · {activeItem.badge}
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Grid-Based Icon Cards (5-Card Responsive Grid) */}
        <div
          role="list"
          aria-label="Core frontend technologies"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
        >
          {frontendToolkitItems.map((item) => {
            const IconComponent = TOOLKIT_ICONS[item.id] ?? Code2;
            const isSelected = activeId === item.id;

            return (
              <motion.article
                key={item.id}
                role="listitem"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -3 }
                }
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
                className={`group relative bg-[var(--bg-surface)] border transition-all duration-200 p-6 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                  isSelected
                    ? 'border-[var(--border-strong)] card-elevation-strong'
                    : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)] card-elevation'
                }`}
              >
                {/* Top Accent Line */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-200 ${
                    isSelected
                      ? 'opacity-100 bg-[#E63946]'
                      : 'opacity-0 group-hover:opacity-100 bg-[#457B9D]'
                  }`}
                />

                <div className="space-y-5">
                  {/* Top Index + Unboxed Metadata */}
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-semibold text-[#E63946] tabular-nums">
                      {item.index}
                    </span>
                    <span className="text-[11px] text-[var(--text-secondary)] truncate">
                      {item.badge}
                    </span>
                  </div>

                  {/* Icon Box */}
                  <div className="relative w-12 h-12 bg-[var(--bg-canvas)] border border-[var(--border-subtle)] group-hover:border-[var(--border-strong)] flex items-center justify-center transition-colors">
                    <IconComponent
                      className={`relative w-6 h-6 transition-transform duration-200 group-hover:scale-105 ${
                        item.accentColor === '#E63946'
                          ? 'text-[#E63946]'
                          : item.accentColor === '#457B9D'
                            ? 'text-[var(--accent-technical)]'
                            : 'text-[var(--text-accent)]'
                      }`}
                    />
                  </div>

                  {/* Title & Engineering Role */}
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)] tracking-tight">
                      {item.name}
                    </h3>
                    <p className="text-xs font-mono font-medium text-[var(--accent-technical)]">
                      {item.role}
                    </p>
                  </div>

                  {/* Concise Description */}
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Verified Project Usage Footer (Unboxed Metadata) */}
                <div className="pt-4 mt-5 border-t border-[var(--border-subtle)] space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-secondary)]">
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#E63946] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Verified in builds:</span>
                  </div>
                  <p className="text-[11px] font-mono text-[var(--text-primary)] leading-relaxed">
                    {item.verifiedIn.join(' · ')}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
