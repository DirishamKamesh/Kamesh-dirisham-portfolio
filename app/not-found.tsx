import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

export default function NotFoundPage() {
  return (
    <div className="app-shell">
      <SiteHeader />
      <main id="main-content" className="not-found-main">
        <div className="not-found-card">
          <p className="font-mono text-xs fw-semibold text-accent">
            STATUS 404 · ROUTE NOT FOUND
          </p>
          <h1 className="section-title">
            The requested page or project route does not exist.
          </h1>
          <p className="section-subtitle">
            Return to the portfolio overview or jump directly to the featured
            case studies.
          </p>
          <div className="not-found-actions">
            <Link href="/" className="detail-btn-primary focus-ring">
              <ArrowLeft className="icon-4" aria-hidden="true" />
              <span>Return to Homepage</span>
            </Link>
            <Link href="/#work" className="not-found-btn-secondary focus-ring">
              <span>Browse Selected Work</span>
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
