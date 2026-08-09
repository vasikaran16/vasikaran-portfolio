import Reveal from "./Reveal";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section
      id="education"
      className="section-dark relative w-full bg-near-black px-5 py-24 sm:px-6 sm:py-32 md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="text-soft-gray text-xs uppercase tracking-widest">
            Education
          </span>
          <h2 className="mt-4 mb-12 md:mb-16 text-cream font-light tracking-tightest3 text-5xl sm:text-6xl md:text-7xl leading-[0.95]">
            Education
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border-t border-border-gray py-10 md:py-14 border-b">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-12">
              <div className="md:col-span-3">
                <p className="text-soft-gray text-sm sm:text-base tracking-tight">
                  {education.dates}
                </p>
              </div>
              <div className="md:col-span-9">
                <h3 className="text-cream text-2xl sm:text-3xl md:text-4xl font-light tracking-tightest3 leading-[1.05]">
                  {education.degree}
                </h3>
                <p className="mt-2 text-cream/70 text-base sm:text-lg tracking-tight">
                  {education.institution}
                </p>
                <p className="mt-4 text-soft-gray text-sm sm:text-base tracking-tight">
                  {education.cgpa}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
