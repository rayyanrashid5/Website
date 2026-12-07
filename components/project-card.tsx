"use client";

import type { SampleProject } from "@/types";

interface ProjectCardProps {
  project: SampleProject;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const previewUrl = project.url;
  const projectNumber = String(index + 1).padStart(2, "0");
  const previewBase = `/images/project-previews/${project.previewSlug}/${project.previewSlug}-1440x900.jpg`;
  const previewLarge = `/images/project-previews/${project.previewSlug}/${project.previewSlug}-1920x1080.jpg`;
  const previewSrcSet = `${previewBase} 1440w, ${previewLarge} 1920w`;
  const layoutClass = index % 2 === 0 ? " project-layout-reversed" : "";

  return (
    <article
      id={`project-${project.id}`}
      className={`project-card project-media-${project.id}${layoutClass}`}
      aria-label={`Sample project ${projectNumber}: ${project.title}`}
    >
      <div className="project-stage-inner">
        <div className="project-information">
          <div className="project-card-topline">
            <span className="project-counter">FIG. {projectNumber} / 06</span>
          </div>

          <div className="project-heading-row">
            <p className="project-type">{project.type}</p>
            <h3>{project.title}</h3>
          </div>

          <p className="project-description">{project.description}</p>

          <a
            className="project-case-link"
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View the ${project.title} case`}
          >
            VIEW CASE
          </a>
        </div>

        <a
          className="project-preview-link"
          href={previewUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the ${project.title} website preview in a new tab`}
        >
          <picture className="project-preview-picture">
            <img
              src={project.previewImage}
              srcSet={previewSrcSet}
              sizes="(max-width: 1024px) calc(100vw - 36px), (min-width: 1025px) 62vw"
              alt={`${project.title} website preview`}
              width={1440}
              height={900}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
            />
          </picture>
        </a>
      </div>
    </article>
  );
}
