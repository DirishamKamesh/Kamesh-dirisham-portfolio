'use client';

import React, { useState } from 'react';
import { ArrowDownRight, FileText, Download } from 'lucide-react';
import { profileData } from '@/data/profile';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { soundController } from '@/lib/sound';
import { cn } from '@/lib/utils';

export function AboutAndProcessSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = profileData.engineeringProcess[activeStepIndex];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="portfolio-section about-section"
    >
      <div className="container about-stack">
        <ScrollReveal className="about-grid">
          <div className="about-left">
            <div className="section-header-copy">
              <p className="section-kicker">
                04. ABOUT &amp; ENGINEERING DIRECTION
              </p>
              <h2 id="about-heading" className="section-title">
                {profileData.aboutNarrative.lead}
              </h2>
            </div>

            <div className="about-meta-card">
              <div className="about-meta-block">
                <p className="about-meta-label">EDUCATION</p>
                <p className="text-base fw-semibold text-primary">
                  {profileData.education.degree} in{' '}
                  {profileData.education.field}
                </p>
                <p className="text-sm text-secondary">
                  {profileData.education.institution}
                </p>
                <p className="text-xs text-secondary">
                  {profileData.education.institutionShort} · Expected{' '}
                  <span className="tabular-nums">
                    {profileData.education.expectedGraduation}
                  </span>
                </p>
              </div>

              <div className="about-meta-block" style={{ gap: '0.75rem' }}>
                <p className="about-meta-label">
                  CERTIFICATION &amp; ACHIEVEMENTS
                </p>
                {profileData.certifications.map((cert) => (
                  <div key={cert.title} className="stack-xs">
                    <p className="text-sm fw-semibold text-primary">
                      {cert.title}
                    </p>
                    <p className="text-xs text-secondary">
                      {cert.status} · Coursework: {cert.coursework}
                    </p>
                  </div>
                ))}
                {profileData.achievements.map((ach) => (
                  <div key={ach.title} className="stack-xs">
                    <p className="text-sm fw-semibold text-accent">
                      {ach.title}
                    </p>
                    <p className="text-xs text-secondary leading-relaxed">
                      {ach.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="about-meta-block">
                <p className="about-meta-label">LOCATION</p>
                <p className="text-sm fw-semibold text-primary">
                  {profileData.location.display}
                </p>
              </div>

              <div className="about-meta-block is-last" style={{ gap: '0.5rem' }}>
                <p className="about-meta-label">FOCUS AREAS</p>
                <ul className="stack-xs font-mono text-xs text-primary">
                  {profileData.aboutNarrative.longTermDirection.map(
                    (item, idx) => (
                      <li key={item} className="detail-list-item">
                        <span className="text-red fw-semibold tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>

            <div id="resume" className="about-resume-strip">
              <div className="flex-row-gap-2 font-mono text-xs fw-semibold text-primary">
                <FileText className="icon-4 text-red" aria-hidden="true" />
                <span>1-Page Intern Resume PDF</span>
              </div>
              <div className="about-resume-actions">
                <a
                  href={profileData.resume.url}
                  download={profileData.resume.fileName}
                  onClick={() => soundController.playSubtleTick(600)}
                  className="about-btn-download focus-ring"
                >
                  <Download className="icon-35" aria-hidden="true" />
                  <span>Download</span>
                </a>
                <a
                  href="#google-docs-workspace"
                  onClick={() => soundController.playSubtleTick(540)}
                  className="about-btn-preview focus-ring"
                >
                  <span>Preview</span>
                  <ArrowDownRight className="icon-35" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="about-right">
            <div className="about-prose-card">
              <div className="about-prose-head">
                <span className="fw-semibold text-primary">
                  DEVELOPER PROFILE
                </span>
                <span className="text-accent">
                  VIIT, DUVVADA · B.TECH &apos;29
                </span>
              </div>

              <div className="about-paragraphs">
                {profileData.aboutNarrative.paragraphs.map(
                  (paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  )
                )}
              </div>

              <div className="about-pillars">
                <div className="stack-xs">
                  <p className="font-mono text-xs fw-semibold text-accent">
                    CLEAN UI
                  </p>
                  <p className="text-sm fw-semibold text-primary">
                    Modular Components
                  </p>
                  <p className="text-xs text-secondary">
                    Separating data schemas from presentation for readable,
                    maintainable code.
                  </p>
                </div>
                <div className="stack-xs">
                  <p className="font-mono text-xs fw-semibold text-accent">
                    FUNDAMENTALS
                  </p>
                  <p className="text-sm fw-semibold text-primary">
                    DSA &amp; Core Web
                  </p>
                  <p className="text-xs text-secondary">
                    Practicing Arrays, Strings, Searching, and Sorting alongside
                    HTML/CSS/JS/React.
                  </p>
                </div>
                <div className="stack-xs">
                  <p className="font-mono text-xs fw-semibold text-accent">
                    TEAMWORK
                  </p>
                  <p className="text-sm fw-semibold text-primary">
                    Hackathon Experience
                  </p>
                  <p className="text-xs text-secondary">
                    Built and presented working prototypes across 5
                    collaborative hackathons.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="process-block">
          <div className="process-header">
            <div className="section-header-copy">
              <p className="section-kicker">ENGINEERING WORKFLOW</p>
              <h3 className="secondary-repos-title text-balance">
                Six-stage approach from problem definition to verified build.
              </h3>
              <p className="text-sm text-secondary">
                How I structure frontend features across personal projects,
                hackathon prototypes, and engineering team internships.
              </p>
            </div>
            <p className="font-mono text-xs text-secondary">
              Select any stage below to inspect its focus
            </p>
          </div>

          <div className="process-grid">
            <div
              role="group"
              aria-label="Engineering workflow stages"
              className="process-steps-grid"
            >
              {profileData.engineeringProcess.map((stepObj, idx) => {
                const isSelected = idx === activeStepIndex;
                return (
                  <button
                    key={stepObj.step}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      soundController.playSubtleTick(560);
                      setActiveStepIndex(idx);
                    }}
                    className={cn(
                      'process-step-btn focus-ring',
                      isSelected && 'is-active'
                    )}
                  >
                    <div className="process-step-meta">
                      <span
                        className={cn(
                          'tabular-nums fw-semibold',
                          !isSelected && 'text-accent'
                        )}
                      >
                        STAGE {stepObj.step}
                      </span>
                      <span
                        className={cn(
                          'truncate',
                          !isSelected && 'text-secondary'
                        )}
                        style={isSelected ? { opacity: 0.85 } : undefined}
                      >
                        {stepObj.deliverable.split('&')[0]}
                      </span>
                    </div>
                    <p className="process-step-title">{stepObj.title}</p>
                  </button>
                );
              })}
            </div>

            <div className="process-detail-card">
              <div className="stack-sm" style={{ gap: '1rem' }}>
                <div className="process-detail-top">
                  <span className="text-accent fw-semibold tabular-nums">
                    ACTIVE STAGE · {activeStep.step} / 06
                  </span>
                  <span>WORKFLOW</span>
                </div>

                <h4 className="modal-title">{activeStep.title}</h4>

                <p className="text-sm text-secondary leading-relaxed">
                  {activeStep.summary}
                </p>
              </div>

              <div className="process-detail-footer">
                <div>
                  <p className="font-mono text-xs text-tech">OUTPUT</p>
                  <p className="font-mono text-sm fw-semibold text-accent">
                    {activeStep.deliverable}
                  </p>
                </div>

                <div className="flex-row-gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundController.playSubtleTick(480);
                      setActiveStepIndex(
                        (prev) =>
                          (prev - 1 + profileData.engineeringProcess.length) %
                          profileData.engineeringProcess.length
                      );
                    }}
                    className="docs-btn-outline focus-ring"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundController.playSubtleTick(580);
                      setActiveStepIndex(
                        (prev) =>
                          (prev + 1) % profileData.engineeringProcess.length
                      );
                    }}
                    className="docs-btn-primary focus-ring"
                  >
                    Next Stage
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
