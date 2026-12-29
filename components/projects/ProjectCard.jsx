'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Eye, Terminal } from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { Magnetic } from '@/components/ui/MagneticButton';
import { soundController } from '@/lib/sound';
import { cn } from '@/lib/utils';

export function ProjectCard({
  project,
  layoutVariant = 'alternating-left',
  onQuickInspect,
}) {
  const isFlagship = layoutVariant === 'flagship';
  const isVisualRight = layoutVariant === 'alternating-right';
  const isFullRow = layoutVariant !== 'grid';

  return (
    <TiltCard3D
      maxTilt={isFlagship ? 1.8 : 2.2}
      className={cn('project-card-slot', isFullRow ? 'is-full' : 'is-half')}
    >
      <article className={cn('project-card', isFlagship && 'is-flagship')}>
        {isFlagship && (
          <div className="project-flagship-banner">
            <span className="project-flagship-left">
              <span className="project-flagship-dot" aria-hidden="true" />
              <span>FEATURED #01 · {project.category.toUpperCase()}</span>
            </span>
            <span className="project-flagship-right">
              {project.liveDemoUrl
                ? 'Live Web App + Public GitHub Repo'
                : 'Public GitHub Repo'}
            </span>
          </div>
        )}

        <div className={cn('project-card-grid', isFullRow && 'is-full')}>
          <div
            className={cn(
              'project-visual-col',
              isFlagship || (!isVisualRight && isFullRow)
                ? 'is-left'
                : isVisualRight && 'is-right'
            )}
          >
            <ProjectVisual
              variant={project.visualVariant}
              caption={isFlagship ? project.visualCaption : undefined}
            />
          </div>

          <div
            className={cn(
              'project-content-col',
              isFlagship
                ? 'is-flagship'
                : isVisualRight
                  ? 'is-split is-right-visual'
                  : isFullRow && 'is-split is-left-visual'
            )}
          >
            <div className="project-content-body">
              <div className="project-meta-line">
                <span className="project-meta-idx tabular-nums">
                  {project.index}
                </span>
                <span aria-hidden="true" className="project-meta-sep">
                  ·
                </span>
                <span>{project.category}</span>
                <span aria-hidden="true" className="project-meta-sep">
                  ·
                </span>
                <span className="project-meta-status">{project.statusLabel}</span>
              </div>

              <div className="project-title-block">
                <div className="project-title-row">
                  <h3
                    className={cn(
                      'project-title',
                      isFlagship && 'is-flagship'
                    )}
                  >
                    <Link
                      href={`/work/${project.slug}`}
                      data-cursor-label="CASE STUDY"
                      onClick={() => soundController.playSubtleTick(580)}
                      className="focus-ring-lg"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <span className="project-year tabular-nums">
                    {project.year}
                  </span>
                </div>
                <p className="project-subtitle">{project.subtitle}</p>
              </div>

              <p className="project-desc">{project.shortDescription}</p>

              <p className="project-auth-note">{project.authenticityNote}</p>

              <div className="project-tech-block">
                <p className="project-tech-label">TECHNOLOGIES</p>
                <p className="project-tech-list">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>

            <div className="project-actions-bar">
              <div className="project-actions-primary">
                <Magnetic strength={0.2}>
                  <Link
                    href={`/work/${project.slug}`}
                    onClick={() => soundController.playSubtleTick(620)}
                    className="project-btn-primary focus-ring"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="icon-35" aria-hidden="true" />
                  </Link>
                </Magnetic>

                {onQuickInspect && (
                  <button
                    type="button"
                    onClick={() => {
                      soundController.playSubtleTick(540);
                      onQuickInspect(project);
                    }}
                    className="project-btn-inspect focus-ring"
                  >
                    <Eye className="icon-35" aria-hidden="true" />
                    <span>Inspect UI</span>
                  </button>
                )}
              </div>

              <div className="project-links-row">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source repository on GitHub`}
                    className="project-repo-link focus-ring"
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRight className="icon-35" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="project-local-label">
                    <Terminal
                      className="icon-35 text-accent"
                      aria-hidden="true"
                    />
                    <span>Local Prototype</span>
                  </span>
                )}

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.liveDemoLabel || 'Live Demo'} for ${project.title}`}
                    className="project-demo-link focus-ring"
                  >
                    <span>{project.liveDemoLabel || 'Live Demo'}</span>
                    <ArrowUpRight className="icon-35" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    </TiltCard3D>
  );
}
