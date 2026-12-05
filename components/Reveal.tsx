"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/** Adds the class "in" once the element scrolls into view, which starts its CSS animations. */
export default function Reveal({
  as: Tag = "div",
  className = "",
  children,
  threshold = 0.18,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  threshold?: number;
  [key: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setInView(true); return; }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) { setInView(true); io.disconnect(); }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <Tag ref={ref} className={`rv ${inView ? "in" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
