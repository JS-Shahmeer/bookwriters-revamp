import React from "react";
import Image from "next/image";
import Reveal from "@/components/site/Reveal";
import SectionTitle from "./SectionTitle";
import { SectionQuoteCta } from "./SweepButtons";

// Two dark circles that grow from the centre on hover, the second one trailing behind.
const coverOverlay =
  "before:absolute before:inset-0 before:z-10 before:bg-navy/30 before:transition-[clip-path] before:duration-500 before:[clip-path:circle(0%)] hover:before:[clip-path:circle(100%)] " +
  "after:absolute after:inset-0 after:z-10 after:bg-navy/30 after:transition-[clip-path] after:duration-[1500ms] after:[clip-path:circle(0%)] hover:after:[clip-path:circle(100%)]";

/** A row of six recent book covers. */
export default function ProjectsStrip({ title, text, projects, cta }) {
  return (
    <section className="bg-cream/70 py-24">
      <div className="mx-auto w-[90vw] max-w-7xl">
        <SectionTitle title={title} text={text} className="mb-10" />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {projects.map((project, index) => (
            <Reveal as="li" key={project.title} delay={index * 80}>
              <figure className={`relative overflow-hidden shadow-lg ${coverOverlay}`}>
                <Image
                  src={project.img}
                  alt={`${project.title} sample cover`}
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 30vw, 45vw"
                  className="aspect-[2/3] w-full object-cover"
                />
              </figure>
            </Reveal>
          ))}
        </ul>
        <SectionQuoteCta label={cta} />
      </div>
    </section>
  );
}
