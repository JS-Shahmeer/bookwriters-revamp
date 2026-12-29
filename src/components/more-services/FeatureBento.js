import React from "react";
import Image from "next/image";
import { BookOpen, PenTool, Rocket } from "lucide-react";
import { STATS } from "@/components/site/siteContent";
import CountUp from "@/components/site/CountUp";
import { QuoteButton } from "@/components/site/Buttons";

const POINT_ICONS = [BookOpen, PenTool, Rocket];
const tile = "rounded-3xl border border-white/10 bg-white/5 p-8";

export default function FeatureBento({ image, imageAlt, badge, heading, highlight, paragraphs, wideImage }) {
  const [first, second, third] = paragraphs;
  const stat = STATS[0];

  const pointTile = (paragraph, index, className = "") => {
    const Icon = POINT_ICONS[index];
    return (
      <div className={`${tile} transition-transform duration-300 hover:-translate-y-1 ${className}`}>
        <Icon className="h-8 w-8 text-mustard" />
        <p className="mt-5 leading-relaxed text-white/80 [&_a]:text-mustard [&_a]:underline">{paragraph}</p>
      </div>
    );
  };

  return (
    <section className={`bg-navy text-white ${wideImage ? "py-16" : "py-24"}`}>
      <div
        className={`mx-auto grid w-[88vw] max-w-7xl gap-5 ${
          wideImage ? "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)]" : "lg:grid-cols-3"
        }`}
      >
        <div className={`${tile} relative flex items-center justify-center lg:row-span-2 ${wideImage ? "!px-4" : ""}`}>
          <span className="absolute left-6 top-6 max-w-[calc(100%-3rem)] rounded-3xl bg-sage px-4 py-1.5 text-xs uppercase tracking-[0.2em] poppins-semibold">
            {badge}
          </span>
          <Image src={image} alt={imageAlt} className={`mt-16 h-auto w-full animate-float object-contain sm:mt-10 ${wideImage ? "max-w-xl" : "max-w-sm"}`} />
        </div>

        <div className="flex flex-col justify-between gap-8 rounded-3xl bg-cream p-8 md:p-10 lg:col-span-2">
          <h2 className="text-4xl leading-tight text-navy md:text-[46px] poppins-bold">
            {heading} <span>{highlight}</span>
          </h2>
          <QuoteButton className="w-fit" />
        </div>

        {pointTile(first, 0)}
        {pointTile(second, 1)}
        {pointTile(third, 2, "lg:col-span-2")}

        <div className={`${tile} flex flex-col justify-center text-center`}>
          <span className="text-6xl text-mustard poppins-bold">
            <CountUp value={stat.value} suffix={stat.suffix} />
          </span>
          <span className="mt-2 uppercase tracking-[0.2em] text-white/70 poppins-medium">{stat.label}</span>
        </div>
      </div>
    </section>
  );
}
