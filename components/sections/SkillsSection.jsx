'use client';

import React, { useState } from 'react';
import { skillCategoryGroups } from '@/data/skills';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { soundController } from '@/lib/sound';
import { cn } from '@/lib/utils';

const TIER_FILTERS = ['All Tiers', 'Used in projects', 'Coursework & DSA'];

export function SkillsSection() {
  const [selectedTier, setSelectedTier] = useState('All Tiers');

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="portfolio-section skills-section"
    >
      <div className="container work-stack">
        <ScrollReveal className="section-header-row">
          <div className="section-header-copy">
            <p className="section-kicker">
              03. TECHNICAL SKILLS &amp; LEARNING MATRIX
            </p>
            <h2 id="skills-heading" className="section-title">
              Technical skills &amp; engineering foundations.
            </h2>
            <p className="section-subtitle">
              Grouped into Frontend, Programming Languages, and Tools &amp; CS
              Fundamentals—separating technologies applied in shipped projects
              from coursework and regular DSA practice.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter skills by experience evidence"
            className="filter-group"
          >
            {TIER_FILTERS.map((tier) => {
              const active = selectedTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    soundController.playSubtleTick(520);
                    setSelectedTier(tier);
                  }}
                  className={cn('filter-btn', active && 'is-active')}
                >
                  {tier}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="skills-grid">
          {skillCategoryGroups.map((group) => {
            const visibleSkills =
              selectedTier === 'All Tiers'
                ? group.skills
                : group.skills.filter((s) => s.tier === selectedTier);

            if (visibleSkills.length === 0) return null;

            return (
              <div key={group.id} className="skill-group-card">
                <div className="skill-group-head">
                  <div className="skill-group-meta">
                    <span className="text-red fw-semibold tabular-nums">
                      {group.index}
                    </span>
                    <span className="tabular-nums">
                      {visibleSkills.length} listed
                    </span>
                  </div>
                  <h3 className="skill-group-title">{group.title}</h3>
                  <p className="skill-group-sub">{group.subtitle}</p>
                </div>

                <ul className="skill-items-list">
                  {visibleSkills.map((skill) => (
                    <li key={skill.name} className="skill-item">
                      <div className="skill-item-top">
                        <span className="skill-item-name">{skill.name}</span>
                        <span
                          className={cn(
                            'skill-item-tier',
                            skill.tier === 'Used in projects' && 'is-project'
                          )}
                        >
                          {skill.tier}
                        </span>
                      </div>
                      <p className="skill-item-context">{skill.context}</p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
