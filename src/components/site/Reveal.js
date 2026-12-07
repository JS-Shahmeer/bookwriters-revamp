"use client";
import React, { useEffect, useRef, useState } from "react";

const HIDDEN_OFFSET = {
  up: "translate-y-10",
  left: "-translate-x-12",
  right: "translate-x-12",
};

/** Fades its children in (sliding from `from`) the first time they scroll into view. */
export default function Reveal({ as: Tag = "div", from = "up", delay = 0, className = "", children }) {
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
      { threshold: 0.15 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-x-0 translate-y-0 opacity-100" : `opacity-0 ${HIDDEN_OFFSET[from]}`
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
