"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SITE } from "@/data/site";
import { prefersReducedMotion } from "@/lib/animations";

/** A short visual brand intro. The page skip link remains the first focusable control. */
export function StartupScreen() {
  const screenRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasExitedRef = useRef(false);
  const previousOverflowRef = useRef("");
  const skipIntro = useCallback((after?: () => void) => {
    const screen = screenRef.current;
    if (!screen || hasExitedRef.current) return;

    timelineRef.current?.kill();
    gsap.to(screen, {
      yPercent: -105,
      duration: prefersReducedMotion() ? 0 : 0.48,
      ease: "power3.inOut",
      onComplete: () => {
        if (hasExitedRef.current) return;
        hasExitedRef.current = true;
        document.body.style.overflow = previousOverflowRef.current;
        delete document.documentElement.dataset.wbrIntro;
        window.dispatchEvent(new Event("wbr:scroll-unlock"));
        window.dispatchEvent(new Event("wbr:intro-complete"));
        screen.hidden = true;
        after?.();
      },
    });
  }, []);

  useEffect(() => {
    const screen = screenRef.current;
    if (!screen) return;

    if (prefersReducedMotion()) {
      screen.hidden = true;
      window.dispatchEvent(new Event("wbr:intro-complete"));
      return;
    }

    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.wbrIntro = "active";
    window.dispatchEvent(new Event("wbr:scroll-lock"));

    const skipLink = document.querySelector<HTMLAnchorElement>(".skip-link");
    const handleSkipIntro = (event: MouseEvent) => {
      event.preventDefault();
      skipIntro(() => {
        history.replaceState(null, "", "#main-content");
        const main = document.getElementById("main-content");
        main?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        main?.focus({ preventScroll: true });
      });
    };
    skipLink?.addEventListener("click", handleSkipIntro);

    const finish = () => {
      if (hasExitedRef.current) return;
      hasExitedRef.current = true;
      document.body.style.overflow = previousOverflowRef.current;
      delete document.documentElement.dataset.wbrIntro;
      window.dispatchEvent(new Event("wbr:scroll-unlock"));
      window.dispatchEvent(new Event("wbr:intro-complete"));
      screen.hidden = true;
    };

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: finish,
      });
      timelineRef.current = timeline;

      timeline
        .fromTo(
          ".startup-topline, .startup-bottomline",
          { y: 14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.08 },
        )
        .fromTo(
          ".startup-logo-shell",
          { clipPath: "circle(0% at 50% 50%)", scale: 0.82, rotation: -5, autoAlpha: 0, filter: "blur(9px)" },
          { clipPath: "circle(72% at 50% 50%)", scale: 1, rotation: 0, autoAlpha: 1, filter: "blur(0px)", duration: 1.15, ease: "power4.out" },
          "-=0.18",
        )
        .fromTo(
          ".startup-orbit",
          { scale: 0.72, rotation: -18, autoAlpha: 0 },
          { scale: 1, rotation: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out" },
          "-=0.78",
        )
        .fromTo(
          ".startup-caption, .startup-index",
          { y: 12, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.1 },
          "-=0.6",
        )
        .fromTo(
          ".startup-star",
          { scale: 0.55, rotation: -24, autoAlpha: 0 },
          { scale: 1, rotation: 0, autoAlpha: 1, duration: 0.65, stagger: 0.12, ease: "back.out(1.4)" },
          "-=0.45",
        )
        .fromTo(
          ".startup-progress-line",
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.72, ease: "power2.inOut" },
          "-=0.2",
        )
        .to({}, { duration: 0.3 })
        .to(screen, { yPercent: -105, duration: 0.82, ease: "power4.inOut" }, "+=0.02");
    }, screen);

    return () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
      context.revert();
      skipLink?.removeEventListener("click", handleSkipIntro);
      document.body.style.overflow = previousOverflowRef.current;
      delete document.documentElement.dataset.wbrIntro;
      window.dispatchEvent(new Event("wbr:scroll-unlock"));
    };
  }, [skipIntro]);

  return (
    <div ref={screenRef} className="startup-screen" aria-hidden="true">
      <div className="startup-grain" aria-hidden="true" />
      <div className="startup-dotfield startup-dotfield-top" aria-hidden="true" />
      <div className="startup-dotfield startup-dotfield-bottom" aria-hidden="true" />

      <div className="startup-topline">
        <span className="startup-wordmark"><strong>WEBSITES</strong><small>BY RAYYAN</small></span>
        <span className="startup-meta">INDEPENDENT / WORLDWIDE</span>
      </div>

      <div className="startup-center">
        <p className="startup-index">DIGITAL DESIGN STUDIO <i /> EST. 2026</p>
        <div className="startup-logo-stage">
          <span className="startup-orbit startup-orbit-one" aria-hidden="true" />
          <span className="startup-orbit startup-orbit-two" aria-hidden="true" />
          <span className="startup-star startup-star-one" aria-hidden="true">✳</span>
          <span className="startup-star startup-star-two" aria-hidden="true">✧</span>
          <div className="startup-logo-shell">
            <Image src={SITE.logoImage} alt="" fill priority sizes="(max-width: 640px) 64vw, 320px" className="startup-logo-image" />
          </div>
        </div>
        <p className="startup-caption">DESIGNING THE NEXT CLICK</p>
      </div>

      <div className="startup-bottomline">
        <span>WbR / 2026</span>
        <div className="startup-progress" aria-hidden="true"><i className="startup-progress-line" /></div>
        <span className="startup-skip-hint">PORTFOLIO / 2026</span>
      </div>
    </div>
  );
}
