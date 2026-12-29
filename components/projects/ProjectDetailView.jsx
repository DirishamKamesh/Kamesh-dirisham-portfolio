'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Terminal,
} from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';

export function ProjectDetailView({ project, prevProject, nextProject }) {
  return (
    <main id="main-content" className="main-content">
      <section className="detail-hero">
        <div className="container detail-stack">
          <div className="detail-breadcrumb">
            <Link href="/#work" className="detail-back-link focus-ring">
              <ArrowLeft className="icon-4" aria-hidden="true" />
              <span>Back to Selected Work</span>
            </Link>

            <div className="project-meta-line">
              <span className="project-meta-idx tabular-nums">
                CASE STUDY {project.index}
              </span>
              <span aria-hidden="true" className="project-meta-sep">
                ·
              </span>
              <span>{project.category}</span>
              <span aria-hidden="true" className="project-meta-sep">
                ·
              </span>
              <span className="text-accent">{project.statusLabel}</span>
            </div>
          </div>

          <div className="detail-title-grid">
            <div className="detail-title-col">
              <p className="font-mono text-xs fw-semibold text-accent">
                {project.subtitle}
              </p>
              <h1 className="detail-h1">{project.title}</h1>
              <p className="detail-tagline">{project.tagline}</p>
            </div>

            <div className="detail-links-col">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-btn-primary focus-ring"
                >
                  <span>Inspect Source on GitHub</span>
                  <ArrowUpRight className="icon-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="detail-btn-outline">
                  <Terminal className="icon-4 text-accent" aria-hidden="true" />
                  <span>UI Simulation Below</span>
                </span>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-btn-cta focus-ring"
                >
                  <span>{project.liveDemoLabel || 'Live Demo'}</span>
                  <ArrowUpRight className="icon-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="modal-visual-frame">
            <ProjectVisual
              variant={project.visualVariant}
              caption={project.visualCaption}
            />
          </div>

          <div className="detail-ledger">
            <div className="stack-xs">
              <p className="detail-ledger-label">SOURCE REPOSITORY</p>
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-ledger-link focus-ring"
                >
                  DirishamKamesh/{project.repoName}
                </a>
              ) : (
                <p className="font-mono text-sm fw-semibold text-primary">
                  Portfolio Overview
                </p>
              )}
            </div>

            <div className="stack-xs">
              <p className="detail-ledger-label">PROJECT STATUS</p>
              <p className="text-sm fw-semibold text-primary">
                {project.statusLabel}
              </p>
              <p className="text-xs text-secondary">
                {project.authenticityNote}
              </p>
            </div>

            <div className="stack-xs">
              <p className="detail-ledger-label">HOSTING &amp; VERIFICATION</p>
              <p className="text-xs text-secondary leading-relaxed">
                {project.demoVerificationNote}
              </p>
            </div>

            <div className="stack-xs">
              <p className="detail-ledger-label">CORE TECH STACK</p>
              <p className="font-mono text-xs fw-semibold text-primary leading-relaxed">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="detail-body">
        <div className="container detail-sections-stack">
          <div className="detail-row">
            <div className="detail-row-aside">
              <p className="detail-row-kicker">01. PURPOSE &amp; PROBLEM</p>
              <h2 className="detail-row-title">
                Why this application was built
              </h2>
            </div>

            <div className="detail-row-main detail-cards-2">
              <div className="detail-card">
                <div className="stack-sm">
                  <p className="detail-ledger-label">PROJECT OVERVIEW</p>
                  <p className="text-sm text-primary leading-relaxed">
                    {project.purposeAndProblem.overview}
                  </p>
                </div>
              </div>

              <div className="detail-card">
                <div className="stack-sm">
                  <p className="detail-ledger-label">PROBLEM ADDRESSED</p>
                  <p className="text-sm text-secondary leading-relaxed">
                    {project.purposeAndProblem.problemStatement}
                  </p>
                </div>
              </div>

              <div className="detail-card detail-span-2">
                <div className="stack-sm">
                  <p className="detail-row-kicker">CONTRIBUTION SUMMARY</p>
                  <p className="text-sm text-primary leading-relaxed">
                    {project.contributionSummary}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="detail-row is-bordered">
            <div className="detail-row-aside">
              <p className="detail-row-kicker">02. KEY FEATURES &amp; ROADMAP</p>
              <h2 className="detail-row-title">
                Implemented features &amp; next steps
              </h2>
              <p className="text-xs text-secondary leading-relaxed">
                Separates implemented features from planned follow-up
                improvements.
              </p>
            </div>

            <div className="detail-row-main stack-sm" style={{ gap: '2rem' }}>
              <div className="detail-cards-2">
                {project.implementedFeatures.map((feat) => (
                  <div key={feat.title} className="detail-card">
                    <div className="stack-sm">
                      <div className="flex-row-gap-2 font-mono text-xs fw-semibold text-accent">
                        <CheckCircle2 className="icon-4" aria-hidden="true" />
                        <span>IMPLEMENTED</span>
                      </div>
                      <h3 className="font-display text-lg fw-bold text-primary">
                        {feat.title}
                      </h3>
                      <p className="text-sm text-secondary leading-relaxed">
                        {feat.detail}
                      </p>
                    </div>

                    <div className="detail-card-evidence">
                      Reference: {feat.sourceEvidence}
                    </div>
                  </div>
                ))}
              </div>

              <div className="detail-card">
                <p className="detail-row-kicker">PLANNED NEXT STEPS</p>
                <ul className="detail-list text-primary">
                  {project.plannedOrConceptualFeatures.map((item) => (
                    <li key={item} className="detail-list-item">
                      <span className="font-mono text-xs fw-bold text-red">
                        ·
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="detail-row is-bordered">
            <div className="detail-row-aside">
              <p className="detail-row-kicker">03. TECHNICAL IMPLEMENTATION</p>
              <h2 className="detail-row-title">
                System layers and engineering decisions
              </h2>
            </div>

            <div className="detail-row-main stack-sm" style={{ gap: '2rem' }}>
              <div className="detail-cards-3">
                {project.technicalArchitecture.map((layerObj) => (
                  <div key={layerObj.layer} className="detail-card">
                    <div className="stack-sm">
                      <p className="detail-row-kicker">{layerObj.layer}</p>
                      <h3 className="font-display text-base fw-bold text-primary">
                        {layerObj.stack}
                      </h3>
                      <p className="text-xs text-secondary leading-relaxed">
                        {layerObj.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="detail-cards-2">
                {project.engineeringDecisions.map((item, idx) => (
                  <div key={item.decision} className="detail-card">
                    <div className="stack-sm">
                      <p className="detail-row-kicker tabular-nums">
                        DECISION 0{idx + 1}
                      </p>
                      <h3 className="font-display text-lg fw-bold text-primary">
                        {item.decision}
                      </h3>
                      <p className="text-sm text-secondary leading-relaxed">
                        {item.rationale}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="detail-card">
                <div className="flex-row-gap-2 font-mono text-xs fw-semibold text-primary">
                  <AlertCircle className="icon-4 text-red" aria-hidden="true" />
                  <span>NOTES &amp; SCOPE</span>
                </div>
                <ul className="detail-list text-secondary">
                  {project.limitationsAndNotes.map((note) => (
                    <li key={note} className="detail-list-item">
                      <span className="font-mono text-xs fw-bold text-accent">
                        ·
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Navigate between projects"
        className="detail-adjacent"
      >
        <div className="container">
          <div className="detail-adjacent-header">
            <span>CONTINUE EXPLORING WORK</span>
            <Link
              href="/#contact"
              className="text-red fw-semibold hover-underline focus-ring"
            >
              Get in touch about a frontend internship
            </Link>
          </div>

          <div className="detail-cards-2">
            <Link
              href={`/work/${prevProject.slug}`}
              className="detail-adjacent-card focus-ring"
            >
              <div className="detail-adjacent-top">
                <span className="flex-row-gap-2">
                  <ArrowLeft className="icon-35" aria-hidden="true" />
                  <span>PREVIOUS CASE STUDY</span>
                </span>
                <span className="tabular-nums">{prevProject.index}</span>
              </div>
              <div>
                <p className="detail-adjacent-title">{prevProject.title}</p>
                <p className="text-xs text-secondary">{prevProject.category}</p>
              </div>
            </Link>

            <Link
              href={`/work/${nextProject.slug}`}
              className="detail-adjacent-card is-right focus-ring"
            >
              <div className="detail-adjacent-top">
                <span className="tabular-nums">{nextProject.index}</span>
                <span className="flex-row-gap-2">
                  <span>NEXT CASE STUDY</span>
                  <ArrowRight className="icon-35" aria-hidden="true" />
                </span>
              </div>
              <div>
                <p className="detail-adjacent-title">{nextProject.title}</p>
                <p className="text-xs text-secondary">{nextProject.category}</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
