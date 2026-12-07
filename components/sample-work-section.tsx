"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { SectionReveal } from "@/components/section-reveal";
import { ProjectCard } from "@/components/project-card";
import { useSmoothScroll } from "@/components/smooth-scroll-provider";

export function SampleWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const smoothScroll = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const stages = Array.from(
      section.querySelectorAll<HTMLElement>(".project-stack-item"),
    );
    const visibleStages = new Set<HTMLElement>();
    let stageObserver: IntersectionObserver | null = null;

    const updateStickyStages = () => {
      stages.forEach((stage) => {
        const content = stage.querySelector<HTMLElement>(".project-stage-inner");
        if (!content) return;

        const stickyOffset =
          Number.parseFloat(window.getComputedStyle(stage).scrollMarginTop) || 0;
        const fitsViewport =
          content.scrollHeight <= window.innerHeight - stickyOffset + 1;
        const stickyValue = String(fitsViewport);
        if (stage.dataset.sticky !== stickyValue) {
          stage.dataset.sticky = stickyValue;
        }
      });
    };

    const updateActiveStageObserver = () => {
      if (typeof IntersectionObserver === "undefined") return;

      visibleStages.clear();
      stageObserver?.disconnect();

      const stickyOffset =
        Number.parseFloat(window.getComputedStyle(stages[0]).scrollMarginTop) || 0;
      const activationBand = Math.min(24, Math.max(1, window.innerHeight - stickyOffset));
      const activationTop = Math.max(0, stickyOffset - activationBand / 2);
      const bottomMargin = Math.max(
        0,
        window.innerHeight - activationTop - activationBand,
      );

      stageObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const stage = entry.target as HTMLElement;
            if (entry.isIntersecting) {
              visibleStages.add(stage);
            } else {
              visibleStages.delete(stage);
            }
          });

          const activeStage = [...visibleStages].sort(
            (left, right) =>
              Number(left.dataset.projectIndex) -
              Number(right.dataset.projectIndex),
          )[visibleStages.size - 1];

          if (activeStage) {
            setActiveProjectIndex(Number(activeStage.dataset.projectIndex));
          }
        },
        {
          rootMargin: `-${Math.round(activationTop)}px 0px -${Math.round(bottomMargin)}px 0px`,
          threshold: 0,
        },
      );

      stages.forEach((stage) => stageObserver?.observe(stage));
    };

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateStickyStages);

    stages.forEach((stage) => {
      const content = stage.querySelector<HTMLElement>(".project-stage-inner");
      if (content) resizeObserver?.observe(content);
    });

    updateStickyStages();
    updateActiveStageObserver();
    window.addEventListener("resize", updateStickyStages, { passive: true });
    window.addEventListener("resize", updateActiveStageObserver, { passive: true });

    return () => {
      stageObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateStickyStages);
      window.removeEventListener("resize", updateActiveStageObserver);
    };
  }, []);

  const scrollToProject = (index: number) => {
    const section = sectionRef.current;
    const stack = section?.querySelector<HTMLElement>(".project-stack");
    const target = section?.querySelector<HTMLElement>(
      `[data-project-index="${index}"]`,
    );
    if (!section || !stack || !target) return;

    const stages = Array.from(
      stack.querySelectorAll<HTMLElement>(".project-stack-item"),
    );
    const stageIndex = stages.indexOf(target);
    if (stageIndex < 0) return;

    const stickyOffset =
      Number.parseFloat(window.getComputedStyle(stages[0]).scrollMarginTop) || 0;
    const stackTop = stack.getBoundingClientRect().top + window.scrollY;
    const stageGap = Number.parseFloat(window.getComputedStyle(stack).rowGap) || 0;
    const stagePosition =
      stackTop +
      stages
        .slice(0, stageIndex)
        .reduce((offset, stage) => offset + stage.offsetHeight + stageGap, 0) -
      stickyOffset;
    const projectIndex = section.querySelector<HTMLElement>(".project-index");
    const indexBottom = projectIndex
      ? projectIndex.getBoundingClientRect().bottom + window.scrollY + 1
      : stagePosition;
    const targetPosition = Math.max(stagePosition, indexBottom);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (smoothScroll) {
      smoothScroll.scrollTo(targetPosition, { immediate: reduceMotion });
      return;
    }

    window.scrollTo({
      top: targetPosition,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="work-section section-pad"
      aria-labelledby="work-title"
    >
      <div className="section-heading section-heading-centered">
        <SectionReveal>
          <p className="section-number">01 / SELECTED WORK</p>
          <h2 id="work-title" className="section-title">Selected <em>work.</em></h2>
          <p className="section-intro">A collection of concept websites built to demonstrate what thoughtful design and development can do for a brand.</p>
        </SectionReveal>
      </div>

      <nav className="project-index" aria-label="Selected work projects">
        {projects.map((project, index) => {
          const projectNumber = String(index + 1).padStart(2, "0");

          return (
            <button
              className={`project-index-button${activeProjectIndex === index ? " is-active" : ""}`}
              key={project.id}
              type="button"
              aria-label={`Go to project ${projectNumber}: ${project.title}`}
              aria-current={activeProjectIndex === index ? "step" : undefined}
              onClick={() => scrollToProject(index)}
            >
              <span className="project-index-number">{projectNumber}</span>
              <span className="project-index-title">{project.title}</span>
            </button>
          );
        })}
      </nav>

      <div className="project-stack" aria-label="Six stacked website presentations">
        {projects.map((project, index) => (
          <div
            className="project-stack-item"
            data-project-index={index}
            key={project.id}
            style={{ zIndex: index + 1 }}
          >
            <ProjectCard
              project={project}
              index={index}
            />
          </div>
        ))}
      </div>
      <p className="work-footnote">FICTIONAL WEBSITE CONCEPTS / INDEPENDENT DEMONSTRATION PROJECTS</p>
    </section>
  );
}
