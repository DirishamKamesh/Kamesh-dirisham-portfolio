import React from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { HomePageClient } from '@/components/HomePageClient';

export default function HomePage() {
  return (
    <div className="app-shell">
      <SiteHeader />
      <HomePageClient />
      <SiteFooter />
    </div>
  );
}
