"use client";
import React, { useEffect, useRef } from "react";

const DURATION_MS = 2000;
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export default function CountUp({ value, suffix = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frameId;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / DURATION_MS);
          element.textContent = `${Math.round(easeOutCubic(progress) * value)}${suffix}`;
          if (progress < 1) frameId = requestAnimationFrame(tick);
        };
        frameId = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [value, suffix]);

  return (
    <span ref={ref} data-plain="">
      {value}
      {suffix}
    </span>
  );
}
