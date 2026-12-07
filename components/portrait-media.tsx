"use client";

import { useEffect, useRef, useState } from "react";

export function PortraitMedia({ image, video }: { image: string; video?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || !video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (inView && !reduceMotion) {
      void element.play().catch(() => undefined);
    } else {
      element.pause();
    }
  }, [inView, video]);

  return (
    <div ref={rootRef} className="portrait-media">
      <img src={image} alt="Portrait of Rayyan Rashid" width={941} height={1671} loading="lazy" decoding="async" />
      {video && <video ref={videoRef} src={video} muted loop playsInline preload="none" aria-label="Muted portrait video" />}
      <span className="portrait-label">PORTRAIT / KEY VISUAL</span>
    </div>
  );
}
