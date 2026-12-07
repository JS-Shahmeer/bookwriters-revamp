"use client";
import React, { useEffect, useRef } from "react";

/**
 * Heading whose lines drift horizontally in alternating directions while it scrolls through the viewport.
 * `lines` is an array of lines; each line is an array of { text, className?, accent? } segments.
 * Accent segments render in the cursive heading accent font.
 */
export default function ScrollSlideHeading({
  as: Tag = "h2",
  lines,
  className = "",
  lineClassName = "",
  distance = 120,
}) {
  const headingRef = useRef(null);
  const lineRefs = useRef([]);

  useEffect(() => {
    const heading = headingRef.current;
    const lineElements = lineRefs.current.filter(Boolean);
    if (!heading || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frameId = null;

    const update = () => {
      frameId = null;
      const rect = heading.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
      // Keep the drift proportional so lines stay on screen on small viewports.
      const maxOffset = Math.min(distance, window.innerWidth * 0.06);
      const offset = (Math.min(1, Math.max(0, progress)) - 0.5) * 2 * maxOffset;
      lineElements.forEach((line, index) => {
        line.style.transform = `translateX(${index % 2 === 0 ? offset : -offset}px)`;
      });
    };

    const onScroll = () => {
      if (frameId === null) frameId = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
      } else {
        window.removeEventListener("scroll", onScroll);
      }
    });
    observer.observe(heading);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [distance]);

  return (
    <Tag ref={headingRef} className={className}>
      {lines.map((line, lineIndex) => (
        <span
          key={lineIndex}
          ref={(element) => {
            lineRefs.current[lineIndex] = element;
          }}
          data-plain=""
          className={`flex flex-wrap gap-x-[0.35em] transition-transform duration-300 ease-out will-change-transform ${lineClassName}`}
        >
          {line.map((segment) => (
            <span key={segment.text} data-plain={segment.accent ? undefined : ""} className={segment.className}>
              {segment.text}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
