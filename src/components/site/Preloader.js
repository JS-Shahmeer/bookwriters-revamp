"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Logo from "../../../public/logo/inkspire-stacked-color.png";

const MIN_DISPLAY_MS = 1500;
const EXIT_MS = 700;

export default function Preloader() {
  const [phase, setPhase] = useState("loading"); // loading -> leaving -> done

  useEffect(() => {
    const startedAt = performance.now();
    let exitTimer;

    const finish = () => {
      const remaining = Math.max(0, MIN_DISPLAY_MS - (performance.now() - startedAt));
      exitTimer = setTimeout(() => setPhase("leaving"), remaining);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(exitTimer);
    };
  }, []);

  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = setTimeout(() => setPhase("done"), EXIT_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === "done") return null;
  const leaving = phase === "leaving";

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[10001] hidden md:block">
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-white transition-transform duration-700 ease-in-out ${
          leaving ? "-translate-x-full" : ""
        }`}
      />
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-white transition-transform duration-700 ease-in-out ${
          leaving ? "translate-x-full" : ""
        }`}
      />

      <div
        className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-300 ${
          leaving ? "opacity-0" : ""
        }`}
      >
        <Image src={Logo} alt="" priority className="h-56 w-auto animate-pulse object-contain" />
        <div className="mt-8 size-12 animate-spin rounded-full border-[5px] border-black/10 border-t-sage" />
      </div>
    </div>
  );
}
