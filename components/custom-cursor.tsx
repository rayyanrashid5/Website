"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const projectViewRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const projectView = projectViewRef.current;
    if (!dot || !ring || !projectView) return;

    gsap.set([dot, ring, projectView], { xPercent: -50, yPercent: -50 });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.05 });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.05 });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });
    const projectViewX = gsap.quickTo(projectView, "x", {
      duration: 0.16,
      ease: "power3.out",
    });
    const projectViewY = gsap.quickTo(projectView, "y", {
      duration: 0.16,
      ease: "power3.out",
    });

    const move = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const projectPreview = Boolean(target?.closest(".project-preview-link"));
      if (projectPreview) {
        ring.classList.remove("is-visible");
        dot.classList.remove("is-visible");
        projectViewX(event.clientX);
        projectViewY(event.clientY);
        projectView.classList.add("is-visible");
        return;
      }

      projectView.classList.remove("is-visible");
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
      ring.classList.toggle("is-visible", event.pointerType === "mouse");
      dot.classList.toggle("is-visible", event.pointerType === "mouse");

      const interactive = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "a, button, [role='button'], input, textarea, select",
      );
      ring.classList.toggle("is-interactive", Boolean(interactive));
      ring.classList.toggle("is-primary", Boolean(interactive?.classList.contains("button-primary")));
      ring.classList.toggle("is-secondary", Boolean(interactive?.classList.contains("text-link")));
    };
    const leave = () => {
      ring.classList.remove("is-visible", "is-interactive", "is-primary", "is-secondary");
      dot.classList.remove("is-visible");
      projectView.classList.remove("is-visible");
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <span ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
      <span ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <span
        ref={projectViewRef}
        className="project-view-cursor"
        aria-hidden="true"
      >
        OPEN
      </span>
    </>
  );
}
