"use client";
import React, { useEffect, useRef } from "react";

const DIR = "/homepage-assets/hero-section";

/*
 * The <video> is written as raw HTML on purpose. React never puts the `muted`
 * attribute into server-rendered HTML, and iOS Safari only autoplays a video whose
 * markup says `muted` + `playsinline`. Raw markup lets iPhones start the video as soon
 * as the HTML arrives, without waiting for the JavaScript to load.
 *
 * Sources, in order:
 *  - a 1280px H.264 MP4 for phones (smaller download),
 *  - the full 1920px H.264 MP4 (iOS and every other browser),
 *  - the original WebM as a last fallback.
 */
const VIDEO_HTML = `<video
  autoplay muted loop playsinline webkit-playsinline disablepictureinpicture
  class="hero-video" preload="auto" aria-hidden="true" tabindex="-1"
  poster="${DIR}/video-poster.webp"
  style="width:100%;height:100%;object-fit:cover;pointer-events:none"
><source src="${DIR}/bookwritingvideo-hero-mobile.mp4" type="video/mp4" media="(max-width: 767px)"><source src="${DIR}/bookwritingvideo-hero.mp4" type="video/mp4"><source src="${DIR}/bookwritingvideo-hero.webm" type="video/webm"></video>`;

/** Muted, looping background video that autoplays on iPhone too. */
export default function HeroVideo({ className = "" }) {
  const wrapperRef = useRef(null);

  useEffect(() => {
    const video = wrapperRef.current?.querySelector("video");
    if (!video) return;

    const play = () => {
      video.muted = true;
      return video.play()?.catch(() => {});
    };
    play();

    // iOS Low Power Mode (and some data-saver settings) block autoplay until the
    // visitor interacts; the poster shows until then, and the first tap starts it.
    const onGesture = () => {
      if (video.paused) play();
    };
    const events = ["touchend", "click"];
    events.forEach((name) => document.addEventListener(name, onGesture, { passive: true }));
    // Some iOS versions pause background videos when the tab is hidden; resume on return.
    const onVisible = () => document.visibilityState === "visible" && video.paused && play();
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      events.forEach((name) => document.removeEventListener(name, onGesture));
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={className}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: VIDEO_HTML }}
    />
  );
}
