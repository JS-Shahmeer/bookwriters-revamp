"use client";
import React, { useEffect, useRef } from "react";

const BALL_SIZE = 50;
const EASING = 0.15;

export default function CursorBall() {
  const ballRef = useRef(null);

  useEffect(() => {
    const ball = ballRef.current;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ball || !finePointer || reducedMotion) return;

    const target = { x: -BALL_SIZE, y: -BALL_SIZE };
    const position = { ...target };
    let frameId;

    const onMouseMove = (event) => {
      target.x = event.clientX - BALL_SIZE / 2;
      target.y = event.clientY - BALL_SIZE / 2;
    };

    const tick = () => {
      position.x += (target.x - position.x) * EASING;
      position.y += (target.y - position.y) * EASING;
      ball.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
      frameId = requestAnimationFrame(tick);
    };

    ball.hidden = false;
    window.addEventListener("mousemove", onMouseMove);
    frameId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={ballRef}
      hidden
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9998] size-[50px] rounded-full border-[3px] border-navy"
    />
  );
}
