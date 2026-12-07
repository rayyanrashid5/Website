"use client";

import { useEffect, useRef, useState } from "react";

export function Marquee({
  words,
  className = "",
}: {
  words: string[];
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [repeatCount, setRepeatCount] = useState(4);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => root.classList.toggle("is-offscreen", !entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const measure = measureRef.current;
    if (!root || !measure) return;

    const updateRepeatCount = () => {
      const itemWidth = measure.getBoundingClientRect().width;
      if (itemWidth > 0) {
        setRepeatCount(Math.max(4, Math.ceil((root.getBoundingClientRect().width * 2) / itemWidth) + 2));
      }
    };
    updateRepeatCount();
    const observer = new ResizeObserver(updateRepeatCount);
    observer.observe(root);
    document.fonts?.ready.then(updateRepeatCount);
    return () => observer.disconnect();
  }, [words]);

  const group = words.map((word, index) => (
    <span className="marquee-word" key={`${word}-${index}`}>
      {word}<i aria-hidden="true">✳</i>
    </span>
  ));
  const repeatedGroup = Array.from({ length: repeatCount }, (_, copyIndex) => (
    <div className="marquee-group" key={copyIndex}>{group}</div>
  ));

  return (
    <div ref={rootRef} className={`marquee ${className}`}>
      <div className={`marquee-track ${paused ? "is-paused" : ""}`}>
        <div ref={measureRef} className="marquee-half">{repeatedGroup}</div>
        <div className="marquee-half" aria-hidden="true">{repeatedGroup}</div>
      </div>
      <button
        type="button"
        className="marquee-pause"
        aria-label={paused ? "Resume marquee" : "Pause marquee"}
        aria-pressed={paused}
        onClick={() => setPaused((current) => !current)}
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
