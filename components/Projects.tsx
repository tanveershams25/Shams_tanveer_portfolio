"use client";

import SectionHeading from "./SectionHeading";
import PagedExpandGrid from "./PagedExpandGrid";
import { ProjectCardCollapsed, ProjectCardExpanded } from "./ProjectCard";
import { projects, type Project } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="// PROJECTS.LOG"
          title="Featured Projects"
          description="Work spanning applied AI, embedded systems, and full-stack builds."
        />
      </div>

      <PagedExpandGrid
        items={projects}
        keyFn={(project: Project) => project.slug}
        perPage={3}
        renderCollapsed={(project: Project) => <ProjectCardCollapsed project={project} />}
        renderExpanded={(project: Project) => <ProjectCardExpanded project={project} />}
      />
    </section>
  );
}
