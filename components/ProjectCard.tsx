"use client";

import { Github, ExternalLink, FileText } from "lucide-react";
import type { Project } from "@/data/projects";

// Collapsed card face: text only, no screenshot — title centered in the
// middle of the card with the tagline underneath.
export function ProjectCardCollapsed({ project }: { project: Project }) {
  return (
    <div className="min-w-0">
      <h3 className="font-display text-base font-semibold leading-snug text-ink">
        {project.name}
      </h3>
      <p className="mt-1.5 text-xs font-medium text-signal-cyan/90">{project.tagline}</p>
    </div>
  );
}

// Expanded panel: full detail, revealed when the card is toggled open.
export function ProjectCardExpanded({ project }: { project: Project }) {
  const hasDocument = Boolean(project.documentUrl);

  return (
    <div>
      <p className="text-justify text-sm leading-relaxed text-ink-muted">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-board-line bg-board-raised/50 px-2.5 py-1 font-mono text-[11px] text-ink-muted"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-4 border-t border-board-line pt-4">
        <p className="text-xs font-medium uppercase tracking-wider text-ink-faint">Contribution</p>
        <p className="mt-1.5 text-justify text-sm text-ink-muted">{project.contribution}</p>
      </div>

      {project.metrics && project.metrics.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-signal-purple/90">
          {project.metrics.map((m) => (
            <span key={m}>▸ {m}</span>
          ))}
        </div>
      )}

      <div className="mt-5 flex items-center gap-4 border-t border-board-line pt-4">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs text-ink-muted transition-colors hover:text-signal-cyan"
          >
            <Github size={14} /> Code
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs text-ink-muted transition-colors hover:text-signal-cyan"
          >
            <ExternalLink size={14} /> Live
          </a>
        )}
        {hasDocument && (
          <a
            href={project.documentUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs text-ink-muted transition-colors hover:text-signal-cyan"
          >
            <FileText size={14} /> Document
          </a>
        )}
      </div>
    </div>
  );
}
