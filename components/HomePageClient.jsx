'use client';

import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { SelectedWorkSection } from '@/components/sections/SelectedWorkSection';
import { TechStackSection } from '@/components/sections/TechStackSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { AboutAndProcessSection } from '@/components/sections/AboutAndProcessSection';
import { GoogleDocsWorkspaceSection } from '@/components/sections/GoogleDocsWorkspaceSection';
import { ContactSection } from '@/components/sections/ContactSection';

export function HomePageClient() {
  return (
    <main id="main-content" className="main-content">
      <HeroSection />
      <SelectedWorkSection />
      <TechStackSection />
      <SkillsSection />
      <AboutAndProcessSection />
      <GoogleDocsWorkspaceSection />
      <ContactSection />
    </main>
  );
}
