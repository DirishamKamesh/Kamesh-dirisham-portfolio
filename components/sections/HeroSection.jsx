'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Code2,
  Terminal,
  Instagram,
  Mail,
  FileText,
} from 'lucide-react';
import { profileData } from '@/data/profile';
import { DKMonogram } from '@/components/ui/DKMonogram';
import { Magnetic } from '@/components/ui/MagneticButton';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { soundController } from '@/lib/sound';
import { cn } from '@/lib/utils';

const STATEMENT_SEGMENTS = [
  { text: 'Frontend', accent: false },
  { text: 'engineering', accent: false },
  { text: '&', accent: false },
  { text: 'interactive', accent: true },
  { text: 'interfaces', accent: true },
  { text: 'built', accent: false },
  { text: 'with', accent: false },
  { text: 'a', accent: false },
  { text: 'point of view.', accent: true },
];

export function HeroSection() {
  const [activeNameLine, setActiveNameLine] = useState(null);

  return (
    <section
      id="hero-section"
      aria-labelledby="hero-heading"
      className="hero-section"
    >
      <div aria-hidden="true" className="hero-bg-grid" />

      <div className="container hero-container">
        <div className="hero-axis">
          <div className="hero-axis-meta">
            <span>PORTFOLIO · FRONTEND &amp; UI ENGINEERING</span>
            <span className="tabular-nums hero-axis-school">
              VIIT, DUVVADA · B.TECH CSE &apos;29
            </span>
          </div>
          <div className="hero-axis-track">
            <div className="hero-axis-line" />
          </div>
        </div>

        <div className="hero-split">
          <div className="hero-left">
            <div className="hero-copy-block">
              <div className="hero-kicker">
                <span className="hero-kicker-role">
                  {profileData.roleTitle}
                </span>
                <span aria-hidden="true" className="hero-kicker-dot">
                  ·
                </span>
                <span>Visakhapatnam, India</span>
                <span aria-hidden="true" className="hero-kicker-dot">
                  ·
                </span>
                <span>Seeking Paid Frontend Internship</span>
              </div>

              <div className="hero-title-wrap">
                <h1 id="hero-heading" className="hero-h1">
                  <span
                    onMouseEnter={() => {
                      setActiveNameLine('first');
                      soundController.playSubtleTick(540);
                    }}
                    onMouseLeave={() => setActiveNameLine(null)}
                    className="hero-name-mask"
                  >
                    <span
                      className={cn(
                        'hero-name-word is-first',
                        activeNameLine === 'first' && 'is-hovered'
                      )}
                    >
                      DIRISHAM
                    </span>
                  </span>

                  <span
                    onMouseEnter={() => {
                      setActiveNameLine('last');
                      soundController.playSubtleTick(620);
                    }}
                    onMouseLeave={() => setActiveNameLine(null)}
                    className="hero-name-mask"
                  >
                    <span
                      className={cn(
                        'hero-name-word is-last',
                        activeNameLine === 'last' && 'is-hovered'
                      )}
                    >
                      KAMESH.
                    </span>
                  </span>
                </h1>

                <p className="hero-statement">
                  {STATEMENT_SEGMENTS.map((seg, idx) => (
                    <span key={seg.text + idx} className="hero-word-mask">
                      <span
                        className={cn(
                          'hero-word-inner',
                          seg.accent && 'is-accent'
                        )}
                        style={{ '--word-delay': `${200 + idx * 30}ms` }}
                      >
                        {seg.text}
                      </span>
                    </span>
                  ))}
                </p>
              </div>

              <p className="hero-desc">{profileData.heroSupportingCopy}</p>
            </div>

            <div className="hero-cta-block">
              <div className="hero-cta-row">
                <Magnetic strength={0.22}>
                  <Link
                    href="#work"
                    onClick={() => soundController.playSubtleTick(620)}
                    className="hero-btn-primary"
                  >
                    <span>Explore selected work</span>
                    <ArrowDownRight className="icon-4" aria-hidden="true" />
                  </Link>
                </Magnetic>

                <Magnetic strength={0.2}>
                  <Link
                    href="#contact"
                    onClick={() => soundController.playSubtleTick(540)}
                    className="hero-btn-secondary"
                  >
                    <span>Get in touch</span>
                  </Link>
                </Magnetic>

                {profileData.resume.available && profileData.resume.url && (
                  <Magnetic strength={0.18}>
                    <a
                      href={profileData.resume.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => soundController.playSubtleTick(580)}
                      className="hero-btn-resume"
                    >
                      <FileText className="icon-4 text-red" aria-hidden="true" />
                      <span>Resume (PDF)</span>
                      <ArrowUpRight className="icon-35" aria-hidden="true" />
                    </a>
                  </Magnetic>
                )}
              </div>

              <div className="hero-profiles-strip">
                <span className="hero-profiles-label">DIRECT PROFILES:</span>

                <a
                  href={profileData.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundController.playSubtleTick(520)}
                  className="hero-profile-link focus-ring"
                >
                  <Github className="icon-35 text-accent" aria-hidden="true" />
                  <span>@{profileData.contact.githubUsername}</span>
                  <ArrowUpRight className="icon-3" aria-hidden="true" />
                </a>

                <span aria-hidden="true" className="hero-profile-sep">
                  /
                </span>

                <a
                  href={profileData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundController.playSubtleTick(520)}
                  className="hero-profile-link focus-ring"
                >
                  <Linkedin className="icon-35 text-accent" aria-hidden="true" />
                  <span>{profileData.contact.linkedinHandle}</span>
                  <ArrowUpRight className="icon-3" aria-hidden="true" />
                </a>

                <span aria-hidden="true" className="hero-profile-sep">
                  /
                </span>

                <a
                  href={profileData.contact.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundController.playSubtleTick(520)}
                  className="hero-profile-link focus-ring"
                >
                  <Code2 className="icon-35 text-red" aria-hidden="true" />
                  <span>LeetCode (@{profileData.contact.leetcodeHandle})</span>
                  <ArrowUpRight className="icon-3" aria-hidden="true" />
                </a>

                <span aria-hidden="true" className="hero-profile-sep">
                  /
                </span>

                <a
                  href={profileData.contact.codechefUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundController.playSubtleTick(520)}
                  className="hero-profile-link focus-ring"
                >
                  <Terminal className="icon-35 text-accent" aria-hidden="true" />
                  <span>CodeChef (@{profileData.contact.codechefHandle})</span>
                  <ArrowUpRight className="icon-3" aria-hidden="true" />
                </a>

                <span aria-hidden="true" className="hero-profile-sep">
                  /
                </span>

                <a
                  href={profileData.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundController.playSubtleTick(520)}
                  className="hero-profile-link focus-ring"
                >
                  <Instagram className="icon-35 text-red" aria-hidden="true" />
                  <span>@{profileData.contact.instagramHandle}</span>
                  <ArrowUpRight className="icon-3" aria-hidden="true" />
                </a>

                <span aria-hidden="true" className="hero-profile-sep">
                  /
                </span>

                <a
                  href={`mailto:${profileData.contact.email}`}
                  onClick={() => soundController.playSubtleTick(520)}
                  className="hero-profile-link is-email focus-ring"
                >
                  <Mail className="icon-35 text-accent" aria-hidden="true" />
                  <span>{profileData.contact.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <TiltCard3D maxTilt={3.5} className="hero-right-tilt">
              <DKMonogram size="hero" />
            </TiltCard3D>
          </div>
        </div>

        <div className="hero-coords">
          <div className="hero-coord-item">
            <p className="hero-coord-label">01. EDUCATION</p>
            <p className="hero-coord-value tabular-nums">
              B.Tech CSE · VIIT, Duvvada (&apos;29)
            </p>
            <p className="hero-coord-sub">
              Vignan&apos;s Institute of Info. Tech.
            </p>
          </div>

          <div className="hero-coord-item">
            <p className="hero-coord-label">02. LOCATION</p>
            <p className="hero-coord-value">Visakhapatnam, India</p>
            <p className="hero-coord-sub">
              Andhra Pradesh · Remote &amp; On-site
            </p>
          </div>

          <div className="hero-coord-item">
            <p className="hero-coord-label">03. CORE STACK</p>
            <p className="hero-coord-value is-red">
              HTML5 · CSS3 · JavaScript · React.js
            </p>
            <p className="hero-coord-sub">
              DSA in Java &amp; C · Git &amp; GitHub
            </p>
          </div>

          <div className="hero-coord-item">
            <p className="hero-coord-label">04. FOCUS</p>
            <p className="hero-coord-value">Frontend Developer Internships</p>
            <p className="hero-coord-sub">5 Hackathons · PGDCA Certified</p>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="hero-ribbon">
        <div className="container hero-ribbon-inner">
          <span className="fw-semibold">
            01 HACKMATE (LIVE WEB APP) · 02 REPO-RIDDLE (IN PROGRESS)
          </span>
          <span className="hero-ribbon-mid">
            PUBLIC REPOSITORIES · INTERACTIVE UI SIMULATIONS
          </span>
          <span className="text-red fw-semibold tabular-nums">
            SELECTED WORK
          </span>
        </div>
      </div>
    </section>
  );
}
