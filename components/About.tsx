import Reveal from "./Reveal";
import { about } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      className="section-dark relative w-full bg-near-black px-5 py-24 sm:px-6 sm:py-32 md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4">
            <Reveal>
              <span className="text-soft-gray text-xs uppercase tracking-widest">
                {about.label}
              </span>
              <h2 className="mt-4 text-cream font-light tracking-tightest3 text-5xl sm:text-6xl md:text-7xl leading-[0.95]">
                {about.heading}
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal delay={0.1}>
              <p className="text-cream/85 text-lg sm:text-xl md:text-2xl font-light leading-relaxed tracking-tight">
                {about.paragraph}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 text-soft-gray text-sm tracking-tight">
                {about.metadata}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
