'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUp, Volume2, VolumeX, ArrowUpRight } from 'lucide-react';
import { profileData } from '@/data/profile';
import { DKMonogram } from '@/components/ui/DKMonogram';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { soundController } from '@/lib/sound';

export function SiteFooter() {
  const [soundOn, setSoundOn] = useState(false);
  const reducedMotion = useReducedMotionPref();
  const currentYear = new Date().getFullYear();

  const toggleSound = () => {
    const nextState = soundController.setEnabled(!soundOn);
    setSoundOn(nextState);
  };

  const scrollToTop = () => {
    soundController.playSubtleTick(640);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <div className="footer-grid">
          <div className="footer-col-brand">
            <div className="footer-brand-row">
              <DKMonogram size="sm" />
              <div>
                <p className="footer-brand-name">{profileData.fullName}</p>
                <p className="footer-brand-sub">
                  {profileData.education.summary}
                </p>
              </div>
            </div>
            <p className="footer-brand-desc">
              {profileData.positioning} · Based in {profileData.location.display}.
            </p>
          </div>

          <div className="footer-col-index">
            <p className="footer-col-title">Index</p>
            <ul className="footer-list">
              <li>
                <Link href="/#work" className="footer-link">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/#tech-stack" className="footer-link">
                  Frontend Tech Stack
                </Link>
              </li>
              <li>
                <Link href="/#skills" className="footer-link">
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link href="/#about" className="footer-link">
                  About &amp; Process
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="footer-link">
                  Contact Inquiry
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col-links">
            <p className="footer-col-title">Verified Profiles</p>
            <ul className="footer-list">
              <li>
                <a
                  href={`mailto:${profileData.contact.email}`}
                  className="footer-link is-break"
                >
                  <span>{profileData.contact.email}</span>
                </a>
              </li>
              {profileData.resume.available && profileData.resume.url && (
                <li>
                  <a
                    href={profileData.resume.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link is-resume"
                  >
                    <span>Resume / CV (PDF)</span>
                    <ArrowUpRight className="icon-35" aria-hidden="true" />
                  </a>
                </li>
              )}
              <li>
                <a
                  href={profileData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  <span>GitHub (@{profileData.contact.githubUsername})</span>
                  <ArrowUpRight className="icon-35" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profileData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  <span>LinkedIn ({profileData.contact.linkedinHandle})</span>
                  <ArrowUpRight className="icon-35" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profileData.contact.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  <span>LeetCode (@{profileData.contact.leetcodeHandle})</span>
                  <ArrowUpRight className="icon-35" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profileData.contact.codechefUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  <span>CodeChef (@{profileData.contact.codechefHandle})</span>
                  <ArrowUpRight className="icon-35" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profileData.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  <span>Instagram (@{profileData.contact.instagramHandle})</span>
                  <ArrowUpRight className="icon-35" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="tabular-nums footer-copy">
            © {currentYear} {profileData.fullName}. Built with JavaScript,
            React.js, HTML5, and CSS3.
          </p>

          <div className="footer-controls">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundOn}
              className="footer-sound-btn"
            >
              {soundOn ? (
                <Volume2 className="icon-35 text-accent" aria-hidden="true" />
              ) : (
                <VolumeX className="icon-35" aria-hidden="true" />
              )}
              <span>UI Sound: {soundOn ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="footer-top-btn"
            >
              <span>Back to top</span>
              <ArrowUp className="icon-35" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
