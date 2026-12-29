'use client';

import React, { useState } from 'react';
import { soundController } from '@/lib/sound';
import { cn } from '@/lib/utils';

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
}) {
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [activeRiddleIdx, setActiveRiddleIdx] = useState(0);

  const activeRole = HACKMATE_ROLES[activeRoleIdx];

  return (
    <div className={cn('proj-visual', className)}>
      <svg className="proj-visual-grid-svg" aria-hidden="true">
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

      <div className="proj-visual-header">
        <span className="fw-semibold">
          {variant === 'hackmate' &&
            'UI SIMULATION 01 · HACKMATE ROLE-COMPATIBILITY MATCHER'}
          {variant === 'repo-riddle' &&
            'UI SIMULATION 02 · REPO-RIDDLE INGESTION & EVIDENCE FLOW'}
        </span>
        <span className="proj-visual-header-tag">
          Interactive UI Simulation
        </span>
      </div>

      <div className="proj-visual-body">
        {variant === 'hackmate' && (
          <div className="sim-stack">
            <div className="sim-role-row">
              <div
                role="group"
                aria-label="Select your hackathon role"
                className="sim-role-group"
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
                      className={cn(
                        'sim-role-btn focus-ring',
                        isActive && 'is-active'
                      )}
                    >
                      {role.label}
                    </button>
                  );
                })}
              </div>

              <span className="sim-role-status">{activeRole.teamStatus}</span>
            </div>

            <div className="sim-match-card">
              {activeRole.matches.map((match) => (
                <div key={match.name} className="sim-match-item">
                  <div className="sim-match-top">
                    <span className="sim-match-name">{match.name}</span>
                    <span className="sim-match-score tabular-nums">
                      {match.score}% match
                    </span>
                  </div>
                  <div className="sim-bar-track">
                    <div
                      className={cn(
                        'sim-bar-fill',
                        match.score >= 90 && 'is-high'
                      )}
                      style={{ width: `${match.score}%` }}
                    />
                  </div>
                  <div className="sim-match-bottom">
                    <span className="font-mono">{match.skill}</span>
                    <span>{match.note}</span>
                  </div>
                </div>
              ))}
              <p className="sim-match-footnote">
                Simulated scoring preview for role: {activeRole.label} (
                {activeRole.neededSkill})
              </p>
            </div>
          </div>
        )}

        {variant === 'repo-riddle' && (
          <div className="sim-stack">
            <div
              role="group"
              aria-label="Inspect Repo-Riddle workflow stage"
              className="sim-node-grid"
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
                    className={cn(
                      'sim-node-btn focus-ring',
                      isSelected && 'is-active'
                    )}
                  >
                    <p className="sim-node-role">{node.role}</p>
                    <p className="sim-node-label">{node.label}</p>
                  </button>
                );
              })}
            </div>

            <svg
              viewBox="0 0 520 68"
              className="sim-pipeline-svg"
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
              <circle
                cx="65"
                cy="34"
                r="7"
                fill="#E63946"
                className="sim-pipeline-dot"
                style={{
                  transform: `translateX(${activeRiddleIdx * 130}px)`,
                }}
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

            <div className="sim-node-detail">
              <div>
                <p className="sim-node-detail-title">
                  STAGE 0{activeRiddleIdx + 1} ·{' '}
                  {REPO_RIDDLE_NODES[activeRiddleIdx].label}
                </p>
                <p className="sim-node-detail-text">
                  {REPO_RIDDLE_NODES[activeRiddleIdx].summary}
                </p>
              </div>
              <span className="sim-node-hint">Select stage above</span>
            </div>
          </div>
        )}
      </div>

      {caption && (
        <div className="proj-visual-footer">
          <span>{caption}</span>
          <span className="proj-visual-footer-tag">
            PORTFOLIO UI SIMULATION
          </span>
        </div>
      )}
    </div>
  );
}
