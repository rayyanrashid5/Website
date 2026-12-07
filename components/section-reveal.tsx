"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createSectionReveal } from "@/lib/animations";

export function SectionReveal({
  children,
  className = "",
  delay = 0,
  y = 34,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    return createSectionReveal(element, { delay, y });
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
