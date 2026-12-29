'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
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
import { Magnetic } from '@/components/ui/MagneticButton';
import { ThemeTogglePill } from '@/components/ui/ThemeTogglePill';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { useTheme } from '@/hooks/useTheme';
import { soundController } from '@/lib/sound';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { id: 'work', label: 'Work', href: '/#work', sectionId: 'work' },
  {
    id: 'tech-stack',
    label: 'Stack',
    href: '/#tech-stack',
    sectionId: 'tech-stack',
  },
  { id: 'skills', label: 'Skills', href: '/#skills', sectionId: 'skills' },
  { id: 'about', label: 'About', href: '/#about', sectionId: 'about' },
];

const VERIFIED_SOCIALS = [
  {
    id: 'github',
    label: 'GitHub',
    href: profileData.contact.githubUrl,
    icon: Github,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: profileData.contact.linkedinUrl,
    icon: Linkedin,
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    href: profileData.contact.leetcodeUrl,
    icon: Code2,
  },
  {
    id: 'codechef',
    label: 'CodeChef',
    href: profileData.contact.codechefUrl,
    icon: Terminal,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: profileData.contact.instagramUrl,
    icon: Instagram,
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotionPref();
  const { theme, isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const updateScrollAndSection = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);

      if (pathname !== '/') {
        if (pathname.startsWith('/work')) {
          setActiveSection('work');
        } else {
          setActiveSection('');
        }
        return;
      }

      if (scrollY < 180) {
        setActiveSection('');
        return;
      }

      const sectionIds = [
        'work',
        'tech-stack',
        'skills',
        'about',
        'google-docs-workspace',
        'contact',
      ];
      const viewportOffset = scrollY + 160;
      let current = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (viewportOffset >= top && viewportOffset < top + height) {
            current = id;
            break;
          }
        }
      }

      setActiveSection(current);
    };

    updateScrollAndSection();
    window.addEventListener('scroll', updateScrollAndSection, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollAndSection);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleAnchorClick = useCallback(
    (e, sectionId) => {
      soundController.playSubtleTick(540);
      setMobileMenuOpen(false);

      if (pathname === '/') {
        const target = document.getElementById(sectionId);
        if (target) {
          e.preventDefault();
          const headerOffset = 72;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: reducedMotion ? 'auto' : 'smooth',
          });
          setActiveSection(sectionId);
          window.history.pushState(null, '', `/#${sectionId}`);
        }
      }
    },
    [pathname, reducedMotion]
  );

  return (
    <header
      data-theme-mode={theme}
      className={cn('site-header', scrolled && 'is-scrolled')}
    >
      <div className="container site-header-inner">
        <div className="header-brand-wrap">
          <Link
            href="/"
            onClick={() => {
              soundController.playSubtleTick(580);
              setMobileMenuOpen(false);
              if (pathname === '/') {
                window.scrollTo({
                  top: 0,
                  behavior: reducedMotion ? 'auto' : 'smooth',
                });
              }
            }}
            aria-label="Dirisham Kamesh — Home"
            className="header-brand-link"
          >
            <span className="header-brand-badge">DK</span>
            <span className="header-brand-name">
              <span className="header-brand-dash">—</span>
              Dirisham Kamesh
            </span>
          </Link>
        </div>

        <nav aria-label="Primary navigation" className="header-nav">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.sectionId)}
                aria-current={isActive ? 'location' : undefined}
                className={cn('header-nav-link', isActive && 'is-active')}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="header-nav-underline" aria-hidden="true" />
                )}
              </Link>
            );
          })}
          {profileData.resume.available && profileData.resume.url && (
            <a
              href={profileData.resume.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundController.playSubtleTick(540)}
              className="header-resume-link"
            >
              <span>Resume</span>
              <ArrowUpRight className="icon-35" aria-hidden="true" />
            </a>
          )}
        </nav>

        <div className="header-actions">
          <ThemeTogglePill
            isDark={isDark}
            onToggle={toggleTheme}
            showLabel={true}
            size="md"
          />

          <div aria-label="Social profiles" className="header-socials">
            {VERIFIED_SOCIALS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} profile`}
                  onClick={() => soundController.playSubtleTick(520)}
                  className="header-social-link"
                >
                  <Icon className="icon-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>

          <Magnetic strength={0.22}>
            <Link
              href="/#contact"
              onClick={(e) => handleAnchorClick(e, 'contact')}
              className={cn(
                'header-cta-link',
                activeSection === 'contact' && 'is-active'
              )}
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight className="icon-35" aria-hidden="true" />
            </Link>
          </Magnetic>

          <button
            type="button"
            onClick={() => {
              soundController.playSubtleTick(480);
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="header-menu-btn"
          >
            {mobileMenuOpen ? (
              <X className="icon-5" aria-hidden="true" />
            ) : (
              <Menu className="icon-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-panel"
          role="dialog"
          aria-label="Mobile navigation"
          className="mobile-drawer"
        >
          <nav aria-label="Mobile navigation links" className="mobile-nav-list">
            <div className="mobile-nav-links">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.sectionId)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn('mobile-nav-link', isActive && 'is-active')}
                  >
                    <span className="mobile-nav-link-left">
                      <span className="mobile-nav-index tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {isActive && (
                      <span className="mobile-nav-badge">ACTIVE</span>
                    )}
                  </Link>
                );
              })}
              {profileData.resume.available && profileData.resume.url && (
                <a
                  href={profileData.resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobile-nav-link is-resume"
                >
                  <span className="mobile-nav-link-left">
                    <span className="mobile-nav-index tabular-nums">05</span>
                    <span>Resume (PDF)</span>
                  </span>
                  <FileText className="icon-4" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="mobile-theme-row">
              <div className="mobile-theme-meta">
                <span className="mobile-theme-kicker">COLOR APPEARANCE</span>
                <span className="mobile-theme-value">
                  {isDark
                    ? 'Midnight Blueprint (Dark)'
                    : 'Daylight Blueprint (Light)'}
                </span>
              </div>
              <ThemeTogglePill
                isDark={isDark}
                onToggle={toggleTheme}
                showLabel={false}
                size="sm"
              />
            </div>

            <div className="mobile-cta-row">
              <Link
                href="/#contact"
                onClick={(e) => handleAnchorClick(e, 'contact')}
                className="mobile-cta-btn"
              >
                <span>LET&apos;S TALK</span>
                <ArrowUpRight className="icon-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mobile-social-section">
              <span className="mobile-social-kicker">CONNECT</span>
              <div className="mobile-social-grid">
                {VERIFIED_SOCIALS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      onClick={() => setMobileMenuOpen(false)}
                      className="mobile-social-link"
                    >
                      <Icon className="icon-35" aria-hidden="true" />
                      <span>{social.label}</span>
                    </a>
                  );
                })}
                <a
                  href={`mailto:${profileData.contact.email}`}
                  aria-label="Email Dirisham Kamesh"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobile-social-link"
                >
                  <Mail className="icon-35" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
