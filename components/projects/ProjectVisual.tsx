'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ProjectVisualVariant } from '@/data/projects';
import { soundController } from '@/lib/sound';

interface ProjectVisualProps {
  variant: ProjectVisualVariant;
  caption?: string;
  interactive?: boolean;
  className?: string;
}

const HACKMATE_ROLES = [
  {
    id: 'frontend',
    label: 'Frontend UI',
    neededSkill: 'React / HTML / CSS',
    teamStatus: '2/4 Roles Matched',
    matches: [
      {
        name: 'Member A · Backend API',
        skill: 'Node.js · REST',
        score: 94,
        note: 'Strong complement to Frontend UI',
      },
      {
        name: 'Member B · UI Design',
        skill: 'Figma · Accessibility',
        score: 88,
        note: 'High overlap on responsive workflows',
      },
      {
        name: 'Member C · Data & Pitch',
        skill: 'Python · Demos',
        score: 79,
        note: 'Covers prototype storytelling & testing',
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Dev',
    neededSkill: 'Node.js / Databases',
    teamStatus: '3/4 Roles Matched',
    matches: [
      {
        name: 'Member A · Frontend UI',
        skill: 'HTML5 · CSS3 · JS',
        score: 96,
        note: 'Direct match for API-to-UI delivery',
      },
      {
        name: 'Member B · Product & QA',
        skill: 'Testing · Docs',
        score: 84,
        note: 'Supports sprint scoping and QA checks',
      },
      {
        name: 'Member C · UI Design',
        skill: 'Wireframes · Systems',
        score: 81,
        note: 'Translates user flows into screens',
      },
    ],
  },
  {
    id: 'designer',
    label: 'UI Designer',
    neededSkill: 'Prototyping / CSS',
    teamStatus: '2/4 Roles Matched',
    matches: [
      {
        name: 'Member A · Frontend UI',
        skill: 'CSS3 · JavaScript',
        score: 93,
        note: 'Fast handoff for responsive layouts',
      },
      {
        name: 'Member B · Backend Dev',
        skill: 'APIs · Auth',
        score: 85,
        note: 'Enables functional live prototypes',
      },
      {
        name: 'Member C · Full-Stack',
        skill: 'React · Git',
        score: 82,
        note: 'Bridges UI polish and integration',
      },
    ],
  },
];

const REPO_RIDDLE_NODES = [
  {
    id: 'ingest',
    label: 'GitHub Ingestion',
    role: 'SHA CACHING',
    summary:
      'Fetches repository snapshots with SHA-based caching and vendor-file filtering to keep analysis fast.',
  },
  {
    id: 'graph',
    label: 'Import Graph',
    role: 'PARSER',
    summary:
      'Parses module imports across source files to map how components and utilities depend on each other.',
  },
  {
    id: 'challenge',
    label: 'Riddle Studio',
    role: 'WORKSPACE',
    summary:
      'Guides learners through structured codebase investigation challenges inside a React + TypeScript interface.',
  },
  {
    id: 'evidence',
    label: 'Pinned Evidence',
    role: 'VERIFIER',
    summary:
      'Validates proposed challenge solutions directly against pinned code references from the repository.',
  },
];

export function ProjectVisual({
  variant,
  caption,
  interactive = true,
  className = '',
}: ProjectVisualProps) {
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [activeRiddleIdx, setActiveRiddleIdx] = useState(0);

  const activeRole = HACKMATE_ROLES[activeRoleIdx];

  return (
    <div
      className={`relative w-full bg-[var(--bg-canvas)] overflow-hidden select-none flex flex-col justify-between transition-colors duration-300 ${className}`}
    >
      {/* Focused Technical Blueprint Grid */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${variant}`}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="var(--grid-stroke)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${variant})`} />
      </svg>

      {/* Top Architectural Annotation Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-b border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] bg-[var(--bg-elevated)]/65">
        <span className="font-semibold">
          {variant === 'hackmate' &&
            'UI SIMULATION 01 · HACKMATE ROLE-COMPATIBILITY MATCHER'}
          {variant === 'repo-riddle' &&
            'UI SIMULATION 02 · REPO-RIDDLE INGESTION & EVIDENCE FLOW'}
        </span>
        <span className="text-[var(--text-accent)] font-medium">
          Interactive UI Simulation
        </span>
      </div>

      {/* Main Interactive Simulation Body */}
      <div className="relative z-10 flex-1 flex flex-col justify-between p-5 sm:p-6 min-h-[250px] gap-4">
        {/* 1. HACKMATE ROLE-COMPATIBILITY SIMULATION */}
        {variant === 'hackmate' && (
          <div className="space-y-4 my-auto">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                role="group"
                aria-label="Select your hackathon role"
                className="inline-flex flex-wrap items-center gap-1 bg-[var(--bg-surface)] p-1 border border-[var(--border-subtle)]"
              >
                {HACKMATE_ROLES.map((role, idx) => {
                  const isActive = activeRoleIdx === idx;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        if (!interactive) return;
                        soundController.playSubtleTick(560);
                        setActiveRoleIdx(idx);
                      }}
                      className={`px-2.5 py-1.5 text-xs font-mono transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                        isActive
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-semibold'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {role.label}
                    </button>
                  );
                })}
              </div>

              <span className="text-[11px] font-mono text-[var(--accent-technical)] font-semibold">
                {activeRole.teamStatus}
              </span>
            </div>

            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 space-y-3">
              {activeRole.matches.map((match) => (
                <div key={match.name} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[var(--text-primary)] font-semibold">
                      {match.name}
                    </span>
                    <span className="tabular-nums text-[var(--text-accent)] font-semibold">
                      {match.score}% match
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[var(--bg-canvas)] border border-[var(--border-subtle)] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${match.score}%` }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className={`h-full ${
                        match.score >= 90 ? 'bg-[#E63946]' : 'bg-[var(--accent-technical)]'
                      }`}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-secondary)]">
                    <span className="font-mono">{match.skill}</span>
                    <span>{match.note}</span>
                  </div>
                </div>
              ))}
              <p className="text-[11px] font-mono text-[var(--text-secondary)] pt-2 border-t border-[var(--border-subtle)]">
                Simulated scoring preview for role: {activeRole.label} ({activeRole.neededSkill})
              </p>
            </div>
          </div>
        )}

        {/* 2. REPO-RIDDLE INTERACTIVE UI SIMULATION */}
        {variant === 'repo-riddle' && (
          <div className="space-y-4 my-auto">
            <div
              role="group"
              aria-label="Inspect Repo-Riddle workflow stage"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
            >
              {REPO_RIDDLE_NODES.map((node, idx) => {
                const isSelected = activeRiddleIdx === idx;
                return (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      if (!interactive) return;
                      soundController.playSubtleTick(580);
                      setActiveRiddleIdx(idx);
                    }}
                    className={`p-3 text-left border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                      isSelected
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <p
                      className={`text-[10px] font-mono font-semibold ${
                        isSelected
                          ? 'text-[var(--accent-primary-fg)] opacity-80'
                          : 'text-[var(--text-accent)]'
                      }`}
                    >
                      {node.role}
                    </p>
                    <p
                      className={`text-xs font-mono font-semibold mt-1 truncate ${
                        isSelected
                          ? 'text-[var(--accent-primary-fg)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {node.label}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Directed Flow SVG */}
            <svg
              viewBox="0 0 520 68"
              className="w-full h-12"
              role="img"
              aria-label="Simulated Repo-Riddle pipeline from GitHub ingestion to pinned evidence verification"
            >
              <line
                x1="65"
                y1="34"
                x2="455"
                y2="34"
                stroke="#457B9D"
                strokeWidth="1.75"
              />
              <motion.circle
                cx={65 + activeRiddleIdx * 130}
                cy="34"
                r="7"
                fill="#E63946"
                animate={{ cx: 65 + activeRiddleIdx * 130 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              />
              {[0, 1, 2, 3].map((step) => (
                <g key={step} transform={`translate(${65 + step * 130}, 34)`}>
                  <circle
                    r="13"
                    fill="none"
                    stroke={
                      activeRiddleIdx === step ? 'var(--text-accent)' : '#457B9D'
                    }
                    strokeWidth="1.5"
                  />
                </g>
              ))}
            </svg>

            {/* Active Node Explanation Box */}
            <div className="p-3.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-0.5">
                <p className="text-[11px] font-mono font-semibold text-[var(--text-accent)]">
                  STAGE 0{activeRiddleIdx + 1} · {REPO_RIDDLE_NODES[activeRiddleIdx].label}
                </p>
                <p className="text-xs text-[var(--text-primary)] leading-relaxed">
                  {REPO_RIDDLE_NODES[activeRiddleIdx].summary}
                </p>
              </div>
              <span className="text-[11px] font-mono text-[var(--text-secondary)] shrink-0">
                Select stage above
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Caption Footer */}
      {caption && (
        <div className="relative z-10 px-5 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/45 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
          <span>{caption}</span>
          <span className="font-mono text-[11px] text-[var(--text-accent)] font-semibold shrink-0">
            PORTFOLIO UI SIMULATION
          </span>
        </div>
      )}
    </div>
  );
}
