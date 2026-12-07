import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerMotionPlugins() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function createSectionReveal(
  element: Element,
  options: { y?: number; duration?: number; delay?: number; start?: string } = {},
) {
  registerMotionPlugins();
  if (prefersReducedMotion()) {
    element.classList.add("is-revealed");
    return () => element.classList.remove("is-revealed");
  }

  const { y = 34, duration = 0.8, delay = 0, start = "top 86%" } = options;
  const tween = gsap.fromTo(
    element,
    { autoAlpha: 0, y },
    {
      autoAlpha: 1,
      y: 0,
      duration,
      onStart: () => element.classList.add("is-revealed"),
      onReverseComplete: () => element.classList.remove("is-revealed"),
      delay,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start, once: true },
    },
  );
  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
    element.classList.remove("is-revealed");
  };
}
