"use client";
import React, { useState } from "react";
import Image from "next/image";
import Logo from "../../../public/logo/inkspire-stacked-light.png";
import { BOOK_STEPS } from "./homeContent";

const pageEdge =
  "bg-[repeating-linear-gradient(90deg,#eeefe9_0,#eeefe9_2px,#d9d9d0_3px)]";
const pageEdgeHorizontal =
  "bg-[repeating-linear-gradient(0deg,#eeefe9_0,#eeefe9_2px,#d9d9d0_3px)]";

export default function Book3D() {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((value) => !value);
  const onKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  };

  return (
    <div className="animate-float perspective-[1500px]">
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={flipped ? "Show the book cover" : "Show the back of the book"}
        onClick={toggle}
        onKeyDown={onKeyDown}
        className={`relative aspect-[3/4] w-[260px] cursor-pointer outline-none transform-3d transition-transform duration-1000 ease-in-out sm:w-[340px] xl:w-[420px] ${
          flipped
            ? "[transform:rotateX(5deg)_rotateY(155deg)] hover:[transform:rotateX(5deg)_rotateY(140deg)]"
            : "[transform:rotateX(5deg)_rotateY(-25deg)] hover:[transform:rotateX(5deg)_rotateY(-40deg)]"
        }`}
      >
        {/* Front cover */}
        <div className="absolute inset-0 flex flex-col items-center justify-between rounded-r-md bg-navy p-8 text-center text-white shadow-2xl backface-hidden [transform:translateZ(25px)]">
          <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/40 to-transparent" />
          <Image src={Logo} alt="" className="mt-6 w-32 object-contain sm:w-40" />
          <div>
            <div className="font-['Playfair',serif] text-3xl leading-tight sm:text-4xl">
              Your Story,
              <span className="block font-['Dancing_Script',cursive] font-semibold text-sage">Our Words</span>
            </div>
            <div className="mt-4 text-sm uppercase tracking-[0.3em] text-white/70">Inkspire</div>
          </div>
          <div className="text-xs text-white/60">Inkspire Publisher, USA</div>
        </div>

        {/* Back cover */}
        <div className="absolute inset-0 flex flex-col justify-between rounded-l-md bg-[color-mix(in_srgb,var(--color-navy)_70%,black)] p-8 text-white backface-hidden [transform:rotateY(180deg)_translateZ(25px)]">
          <ol className="space-y-4">
            {BOOK_STEPS.map((step, index) => (
              <li key={step} className="flex items-center gap-4 text-2xl poppins-semibold">
                <span className="flex size-9 items-center justify-center rounded-full bg-sage text-base">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="text-right font-['Playfair',serif] text-2xl">
            Your Book <span className="font-['Dancing_Script',cursive] font-semibold text-sage">with Us</span>
          </div>
          <div className="ml-auto w-28 rounded bg-white p-2">
            <div className="h-10 bg-[repeating-linear-gradient(90deg,#000_0,#000_2px,transparent_2px,transparent_4px,#000_4px,#000_5px,transparent_5px,transparent_8px)]" />
          </div>
        </div>

        {/* Spine (left) */}
        <div className="absolute left-0 top-0 h-full w-[50px] bg-[color-mix(in_srgb,var(--color-navy)_80%,black)] [transform:translateX(-25px)_rotateY(-90deg)]" />
        {/* Page edges */}
        <div className={`absolute right-0 top-[1%] h-[98%] w-[50px] ${pageEdge} [transform:translateX(25px)_rotateY(90deg)]`} />
        <div className={`absolute left-0 top-0 h-[50px] w-[99%] ${pageEdgeHorizontal} [transform:translateY(-25px)_rotateX(90deg)]`} />
        <div className={`absolute bottom-0 left-0 h-[50px] w-[99%] ${pageEdgeHorizontal} [transform:translateY(25px)_rotateX(-90deg)]`} />
      </div>
    </div>
  );
}
