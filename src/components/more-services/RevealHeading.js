"use client";
import React, { Fragment, useEffect, useRef, useState } from "react";

/**
 * Heading whose words rise into place one after another the first time it scrolls into view.
 * The last two words use the cursive accent font, matching the site-wide heading rule.
 */
export default function RevealHeading({ as: Tag = "h2", text, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const words = text.trim().split(/\s+/);
  const accentFrom = words.length - 2;

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, index) => {
        const accent = index >= accentFrom;
        return (
          <Fragment key={index}>
            <span data-plain="" className="inline-block overflow-hidden pb-[0.15em] align-bottom">
              <span
                data-plain={accent ? undefined : ""}
                className={`inline-block transition-all duration-700 ease-out ${accent ? "text-sage" : ""} ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                }`}
                style={{ transitionDelay: `${index * 45}ms` }}
              >
                {word}
              </span>
            </span>{" "}
          </Fragment>
        );
      })}
    </Tag>
  );
}
