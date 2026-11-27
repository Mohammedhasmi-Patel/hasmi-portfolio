"use client";

import { useState } from "react";
import {
  ChevronDown,
  Code2,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Layout,
  Server,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectsList } from "@/data/portfolio";
import type { ProjectItem } from "@/types/project";

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const [sourceOpen, setSourceOpen] = useState(false);
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <article className="flex h-full flex-col rounded-xl border border-border-subtle/80 bg-bg-secondary/75 p-6 transition-colors duration-150 hover:border-accent-primary/45">
      {/* Top index & deployment status */}
      <div className="mb-5 flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-text-muted">{numberLabel}</span>
        {project.liveUrl ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-primary/30 bg-accent-primary/10 px-2.5 py-0.5 font-mono text-[11px] text-accent-primary">
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent-primary"
              aria-hidden="true"
            />
            Live Demo
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-main/70 px-2.5 py-0.5 font-mono text-[11px] text-text-muted">
            Source Only
          </span>
        )}
      </div>

      {/* Title & description */}
      <h3 className="text-lg font-semibold tracking-tight text-text-main">
        {project.name}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
        {project.description}
      </p>

      {/* Consistent metadata block */}
      <div className="mt-5 space-y-3 border-t border-border-subtle/50 pt-4">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span className="text-text-muted">Structure</span>
          <span className="inline-flex items-center gap-1.5 text-text-main">
            <GitBranch className="h-3 w-3 text-accent-primary" aria-hidden="true" />
            Frontend + Backend
          </span>
        </div>

        {project.technologies.length > 0 ? (
          <ul
            aria-label={`${project.name} technologies`}
            className="flex flex-wrap gap-1.5"
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded border border-border-subtle/80 bg-bg-main/75 px-2 py-0.5 font-mono text-[11px] text-text-main"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {/* Uniform bottom action bar */}
      <div className="mt-auto pt-6">
        <div
          className={`grid gap-2 border-t border-border-subtle/60 pt-4 ${
            project.liveUrl ? "grid-cols-2" : "grid-cols-1"
          }`}
        >
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-accent-primary bg-accent-primary px-3 text-xs font-medium text-bg-main transition-colors duration-150 hover:bg-accent-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          ) : null}

          <button
            type="button"
            aria-expanded={sourceOpen}
            aria-controls={`source-links-${project.id}`}
            onClick={() => setSourceOpen((prev) => !prev)}
            className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-border-subtle bg-bg-main/80 px-3 text-xs font-medium text-text-main transition-colors duration-150 hover:border-accent-primary/60 hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Source Code</span>
            <ChevronDown
              className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                sourceOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Separate Frontend & Backend repository links */}
        {sourceOpen ? (
          <div
            id={`source-links-${project.id}`}
            className="mt-3 flex flex-col gap-1.5 rounded-lg border border-border-subtle bg-bg-main/90 p-2.5"
          >
            <p className="flex items-center gap-1.5 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-text-muted">
              <FolderGit2 className="h-3 w-3 text-accent-primary" aria-hidden="true" />
              Repositories
            </p>
            <a
              href={project.sourceCode.frontendUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs text-text-main transition-colors hover:bg-bg-secondary hover:text-accent-primary"
            >
              <span className="inline-flex items-center gap-2">
                <Layout className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
                Frontend Repository
              </span>
              <ExternalLink className="h-3 w-3 text-text-muted" aria-hidden="true" />
            </a>
            <a
              href={project.sourceCode.backendUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs text-text-main transition-colors hover:bg-bg-secondary hover:text-accent-primary"
            >
              <span className="inline-flex items-center gap-2">
                <Server className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
                Backend Repository
              </span>
              <ExternalLink className="h-3 w-3 text-text-muted" aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border-subtle/70 bg-bg-main"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeading
          id="projects-heading"
          eyebrow="Selected Work"
          title="Projects"
          description="Full-stack applications built with separate frontend and backend services."
        />

        <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsList.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
