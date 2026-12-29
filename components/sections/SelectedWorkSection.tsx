'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  ArrowRight,
  X,
  FolderGit2,
  Terminal,
} from 'lucide-react';
import {
  featuredProjects,
  secondaryRepositories,
  ProjectCaseStudy,
  ProjectFilterCategory,
} from '@/data/projects';
import {
  ProjectCard,
  ProjectCardLayoutVariant,
} from '@/components/projects/ProjectCard';
import { ProjectVisual } from '@/components/projects/ProjectVisual';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { soundController } from '@/lib/sound';

const FILTER_CATEGORIES: ProjectFilterCategory[] = [
  'All Work',
  'Frontend & UI',
  'Developer Tooling',
];

export function SelectedWorkSection() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>('All Work');
  const [inspectedProject, setInspectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const filteredProjects =
    activeFilter === 'All Work'
      ? featuredProjects
      : featuredProjects.filter(
          (project) => project.filterCategory === activeFilter
        );

  const openProjectModal = (project: ProjectCaseStudy) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setInspectedProject(project);
  };

  const closeProjectModal = () => {
    setInspectedProject(null);
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!inspectedProject) return;

    const modalEl = modalRef.current;
    const focusableSelectors =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const focusable = modalEl
      ? Array.from(modalEl.querySelectorAll<HTMLElement>(focusableSelectors))
      : [];

    if (focusable.length > 0) {
      focusable[0].focus();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeProjectModal();
        return;
      }

      if (e.key === 'Tab' && focusable.length > 0) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [inspectedProject]);

  const resolveCardVariant = (idx: number): ProjectCardLayoutVariant => {
    if (idx === 0 && activeFilter === 'All Work') return 'flagship';
    return idx % 2 === 1 ? 'alternating-right' : 'alternating-left';
  };

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="bg-[var(--bg-canvas)] border-b border-[var(--border-subtle)] py-20 sm:py-28 scroll-mt-20 transition-colors duration-300"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
        {/* Section Header + Category Filter */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[var(--border-subtle)]">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono font-semibold text-[#E63946] tracking-wide">
              01. SELECTED WORK &amp; CASE STUDIES
            </p>
            <h2
              id="selected-work-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] tracking-tight text-balance"
            >
              Featured frontend &amp; developer-tooling projects.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Each featured project pairs a client-side UI simulation with direct
              links to its GitHub repository, live demo where deployed, and a full
              case study breakdown.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects by technical category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] self-start lg:self-auto"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    soundController.playSubtleTick(540);
                    setActiveFilter(category);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                    isActive
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Featured Showcase Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              layoutVariant={resolveCardVariant(idx)}
              onQuickInspect={openProjectModal}
            />
          ))}
        </div>

        {/* Secondary Repositories Strip */}
        <ScrollReveal
          delay={0.08}
          className="pt-14 border-t border-[var(--border-subtle)] space-y-8 scroll-mt-20"
        >
          <div
            id="practice-strip"
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          >
            <div className="space-y-2">
              <p className="text-xs font-mono font-semibold text-[#E63946]">
                ADDITIONAL REPOSITORIES &amp; DSA PRACTICE
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Academic portal work, web foundations, and Java/C problem solving
              </h3>
            </div>
            <a
              href="https://github.com/DirishamKamesh?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--text-accent)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <span>View all repositories on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryRepositories.map((repo) => (
              <div
                key={repo.name}
                className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 flex flex-col justify-between gap-5 hover:border-[var(--border-strong)] transition-colors card-elevation"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--text-secondary)]">
                    <span>{repo.category}</span>
                    <span className="text-[var(--text-accent)] font-semibold">
                      {repo.statusNote}
                    </span>
                  </div>

                  <h4 className="font-display text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                    <FolderGit2
                      className="w-4 h-4 text-[var(--text-accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{repo.title}</span>
                  </h4>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[var(--border-subtle)] text-xs font-mono">
                  <p className="text-[var(--text-primary)] font-medium">
                    {repo.technologies.join(' · ')}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {repo.repoUrl ? (
                      <a
                        href={repo.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--text-accent)] font-semibold hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                      >
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-[var(--text-secondary)]">
                        {repo.locationOrPath}
                      </span>
                    )}

                    {repo.liveDemoUrl && (
                      <a
                        href={repo.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#E63946] font-semibold hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                      >
                        <span>{repo.liveDemoLabel || 'Live Demo'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Accessible Modal Interactive UI Simulation Inspector */}
      {inspectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 bg-[var(--bg-overlay)] backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={closeProjectModal}
        >
          <div
            ref={modalRef}
            className="bg-[var(--bg-surface)] border border-[var(--border-strong)] max-w-4xl w-full overflow-hidden my-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
                <span className="text-[#E63946] font-semibold">
                  {inspectedProject.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--text-primary)] font-semibold">
                  INTERACTIVE UI SIMULATION
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--text-accent)]">
                  {inspectedProject.statusLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={closeProjectModal}
                aria-label="Close UI simulation modal"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:border-[var(--focus-ring)] hover:text-[var(--text-accent)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <span>ESC</span>
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
              <div className="border border-[var(--border-subtle)]">
                <ProjectVisual
                  variant={inspectedProject.visualVariant}
                  caption={inspectedProject.visualCaption}
                />
              </div>

              <div className="space-y-2">
                <h3
                  id="modal-project-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
                >
                  {inspectedProject.title} — {inspectedProject.subtitle}
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {inspectedProject.purposeAndProblem.overview}
                </p>
                <p className="text-xs font-mono text-[var(--text-primary)] bg-[var(--bg-canvas)] p-3 border border-[var(--border-subtle)]">
                  {inspectedProject.demoVerificationNote}
                </p>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={`/work/${inspectedProject.slug}`}
                  onClick={closeProjectModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[#E63946] hover:text-[#F1FAEE] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  <span>Open Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                  {inspectedProject.repoUrl ? (
                    <a
                      href={inspectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--text-accent)] font-semibold hover:text-[var(--text-primary)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] font-semibold">
                      <Terminal
                        className="w-3.5 h-3.5 text-[var(--text-accent)]"
                        aria-hidden="true"
                      />
                      <span>Local Prototype</span>
                    </span>
                  )}

                  {inspectedProject.liveDemoUrl && (
                    <a
                      href={inspectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#E63946] font-semibold hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      <span>
                        {inspectedProject.liveDemoLabel || 'Live Demo'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
