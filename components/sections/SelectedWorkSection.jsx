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
import { featuredProjects, secondaryRepositories } from '@/data/projects';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectVisual } from '@/components/projects/ProjectVisual';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { soundController } from '@/lib/sound';
import { cn } from '@/lib/utils';

const FILTER_CATEGORIES = ['All Work', 'Frontend & UI', 'Developer Tooling'];

export function SelectedWorkSection() {
  const [activeFilter, setActiveFilter] = useState('All Work');
  const [inspectedProject, setInspectedProject] = useState(null);
  const modalRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const filteredProjects =
    activeFilter === 'All Work'
      ? featuredProjects
      : featuredProjects.filter(
          (project) => project.filterCategory === activeFilter
        );

  const openProjectModal = (project) => {
    lastFocusedRef.current = document.activeElement;
    setInspectedProject(project);
  };

  const closeProjectModal = () => {
    setInspectedProject(null);
    requestAnimationFrame(() => {
      if (
        lastFocusedRef.current &&
        typeof lastFocusedRef.current.focus === 'function'
      ) {
        lastFocusedRef.current.focus();
      }
    });
  };

  useEffect(() => {
    if (!inspectedProject) return;

    const modalEl = modalRef.current;
    const focusableSelectors =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const focusable = modalEl
      ? Array.from(modalEl.querySelectorAll(focusableSelectors))
      : [];

    if (focusable.length > 0) {
      focusable[0].focus();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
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

  const resolveCardVariant = (idx) => {
    if (idx === 0 && activeFilter === 'All Work') return 'flagship';
    return idx % 2 === 1 ? 'alternating-right' : 'alternating-left';
  };

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="portfolio-section work-section"
    >
      <div className="container work-stack">
        <ScrollReveal className="section-header-row">
          <div className="section-header-copy">
            <p className="section-kicker">
              01. SELECTED WORK &amp; CASE STUDIES
            </p>
            <h2 id="selected-work-heading" className="section-title">
              Featured frontend &amp; developer-tooling projects.
            </h2>
            <p className="section-subtitle">
              Each featured project pairs a client-side UI simulation with
              direct links to its GitHub repository, live demo where deployed,
              and a full case study breakdown.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by technical category"
            className="filter-group"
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
                  className={cn('filter-btn', isActive && 'is-active')}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="work-grid">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              layoutVariant={resolveCardVariant(idx)}
              onQuickInspect={openProjectModal}
            />
          ))}
        </div>

        <ScrollReveal delay={0.08} className="secondary-repos-block">
          <div id="practice-strip" className="secondary-repos-header">
            <div className="stack-sm">
              <p className="section-kicker">
                ADDITIONAL REPOSITORIES &amp; DSA PRACTICE
              </p>
              <h3 className="secondary-repos-title">
                Academic portal work, web foundations, and Java/C problem
                solving
              </h3>
            </div>
            <a
              href="https://github.com/DirishamKamesh?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-repos-all-link focus-ring"
            >
              <span>View all repositories on GitHub</span>
              <ArrowUpRight className="icon-35" aria-hidden="true" />
            </a>
          </div>

          <div className="secondary-repos-grid">
            {secondaryRepositories.map((repo) => (
              <div key={repo.name} className="repo-card">
                <div className="repo-card-top">
                  <div className="repo-card-meta">
                    <span>{repo.category}</span>
                    <span className="text-accent fw-semibold">
                      {repo.statusNote}
                    </span>
                  </div>

                  <h4 className="repo-card-title">
                    <FolderGit2
                      className="icon-4 text-accent"
                      aria-hidden="true"
                    />
                    <span>{repo.title}</span>
                  </h4>

                  <p className="repo-card-desc">{repo.description}</p>
                </div>

                <div className="repo-card-footer">
                  <p className="text-primary">{repo.technologies.join(' · ')}</p>
                  <div className="repo-card-links">
                    {repo.repoUrl ? (
                      <a
                        href={repo.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-repo-link focus-ring"
                      >
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="icon-35" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-secondary">
                        {repo.locationOrPath}
                      </span>
                    )}

                    {repo.liveDemoUrl && (
                      <a
                        href={repo.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-demo-link focus-ring"
                      >
                        <span>{repo.liveDemoLabel || 'Live Demo'}</span>
                        <ArrowUpRight className="icon-35" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {inspectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="modal-overlay"
          onClick={closeProjectModal}
        >
          <div
            ref={modalRef}
            className="modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div className="modal-header-meta">
                <span className="text-red fw-semibold">
                  {inspectedProject.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-primary fw-semibold">
                  INTERACTIVE UI SIMULATION
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-accent">
                  {inspectedProject.statusLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={closeProjectModal}
                aria-label="Close UI simulation modal"
                className="modal-close-btn focus-ring"
              >
                <span>ESC</span>
                <X className="icon-4" aria-hidden="true" />
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-visual-frame">
                <ProjectVisual
                  variant={inspectedProject.visualVariant}
                  caption={inspectedProject.visualCaption}
                />
              </div>

              <div className="stack-sm">
                <h3 id="modal-project-title" className="modal-title">
                  {inspectedProject.title} — {inspectedProject.subtitle}
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  {inspectedProject.purposeAndProblem.overview}
                </p>
                <p className="modal-note-box">
                  {inspectedProject.demoVerificationNote}
                </p>
              </div>

              <div className="modal-footer">
                <Link
                  href={`/work/${inspectedProject.slug}`}
                  onClick={closeProjectModal}
                  className="project-btn-primary focus-ring"
                >
                  <span>Open Full Case Study</span>
                  <ArrowRight className="icon-35" aria-hidden="true" />
                </Link>

                <div className="project-links-row">
                  {inspectedProject.repoUrl ? (
                    <a
                      href={inspectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-repo-link focus-ring"
                    >
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="icon-35" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="project-local-label">
                      <Terminal
                        className="icon-35 text-accent"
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
                      className="project-demo-link focus-ring"
                    >
                      <span>
                        {inspectedProject.liveDemoLabel || 'Live Demo'}
                      </span>
                      <ArrowUpRight className="icon-35" aria-hidden="true" />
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
