"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "@/data/site";
import { Marquee } from "@/components/marquee";
import { prefersReducedMotion } from "@/lib/animations";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<HTMLSpanElement[]>([]);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let hasPlayed = false;
    let context: gsap.Context | null = null;
    let fallbackTimer: number | null = null;

    const playHeroEntrance = () => {
      if (hasPlayed || prefersReducedMotion()) return;
      hasPlayed = true;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
        const firstLineChars = lineRefs.current[0]?.querySelectorAll<HTMLElement>(".hero-title-char") ?? [];
        const secondLineChars = lineRefs.current[1]?.querySelectorAll<HTMLElement>(".hero-title-char") ?? [];

        timeline.fromTo(
          firstLineChars,
          { yPercent: 115, rotate: 3, autoAlpha: 0 },
          { yPercent: 0, rotate: 0, autoAlpha: 1, duration: 0.72, stagger: 0.052 },
          0,
        );
        timeline.fromTo(
          secondLineChars,
          { yPercent: 115, rotate: 3, autoAlpha: 0 },
          { yPercent: 0, rotate: 0, autoAlpha: 1, duration: 0.72, stagger: 0.052 },
          0.24,
        );
        timeline.fromTo(
          ".hero-portrait-image",
          { y: 28, autoAlpha: 0, scale: 0.985 },
          { y: 0, autoAlpha: 1, scale: 1, duration: 0.52, ease: "power4.out" },
          0.08,
        );
        timeline.fromTo(
          ".hero-actions",
          { y: 18, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.52, ease: "power3.out" },
          0.52,
        );
      }, sectionRef);
    };

    if (prefersReducedMotion()) return;
    const introIsPresent = document.querySelector(".startup-screen");
    if (introIsPresent) {
      window.addEventListener("wbr:intro-complete", playHeroEntrance, { once: true });
      fallbackTimer = window.setTimeout(playHeroEntrance, 5000);
    } else {
      playHeroEntrance();
    }

    return () => {
      window.removeEventListener("wbr:intro-complete", playHeroEntrance);
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
      context?.revert();
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;

    const actions = actionsRef.current;
    if (!actions) return;

    const setX = gsap.quickTo(actions, "x", { duration: 0.28, ease: "power3.out" });
    const setY = gsap.quickTo(actions, "y", { duration: 0.28, ease: "power3.out" });
    const move = (event: PointerEvent) => {
      const rect = actions.getBoundingClientRect();
      setX(Math.max(-8, Math.min(8, (event.clientX - (rect.left + rect.width / 2)) * 0.12)));
      setY(Math.max(-6, Math.min(6, (event.clientY - (rect.top + rect.height / 2)) * 0.12)));
    };
    const reset = () => {
      setX(0);
      setY(0);
    };
    const resetOnLeave = () => {
      gsap.set(actions, { x: 0, y: 0 });
    };
    actions.addEventListener("pointermove", move);
    actions.addEventListener("pointerleave", reset);
    document.documentElement.addEventListener("pointerleave", resetOnLeave);

    return () => {
      document.documentElement.removeEventListener("pointerleave", resetOnLeave);
      actions.removeEventListener("pointermove", move);
      actions.removeEventListener("pointerleave", reset);
      gsap.set(actions, { x: 0, y: 0 });
    };
  }, []);

  return (
    <section ref={sectionRef} id="top" className="hero-section section-shell" aria-labelledby="hero-title">
      <div className="hero-grid-overlay" aria-hidden="true" />
      <div className="hero-frame-detail hero-frame-detail-left" aria-hidden="true" />
      <div className="hero-frame-detail hero-frame-detail-right" aria-hidden="true" />
      <div className="hero-composition">
        <div className="hero-title-stack">
          <h1 id="hero-title" className="hero-title">
            <span className="sr-only">{SITE.heroNameLines.join(" ")}</span>
            <span className="hero-title-back" aria-hidden="true">
              {SITE.heroNameLines.map((line, index) => (
                <span
                  className="hero-title-line"
                  key={`${line}-${index}`}
                  ref={(node) => { if (node) lineRefs.current[index] = node; }}
                >
                  {line.split("").map((character, characterIndex) => (
                    <span className="hero-title-char" key={`${character}-${characterIndex}`}>{character}</span>
                  ))}
                </span>
              ))}
            </span>
          </h1>
        </div>
        <div className="hero-portrait-stage" aria-hidden="true">
          <div className="hero-portrait-artwork">
            <div className="hero-portrait-wash" />
            <Image
              src="/images/hero-portrait.png"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 92vw, (max-width: 1024px) 58vw, 46vw"
              className="hero-portrait-image"
            />
          </div>
        </div>
        <div className="hero-intro-row">
          <div ref={actionsRef} className="hero-actions hero-reveal">
            <Link
              className="button button-primary"
              href="#work"
            >
              See the work <ArrowDown size={16} />
            </Link>
            <Link
              className="text-link"
              href="#contact"
            >
              Contact <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      <Marquee words={["Design", "Develop", "Discover", "Delight"]} />
    </section>
  );
}
