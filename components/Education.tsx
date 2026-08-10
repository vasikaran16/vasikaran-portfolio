import Reveal from "./Reveal";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section
      id="education"
      className="bg-black px-6 py-24 text-cream sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* Section Heading */}
        <Reveal>
          <div className="mb-16 sm:mb-20">
            <p className="text-xs uppercase tracking-[0.22em] text-cream/50">
              Education
            </p>

            <h2 className="mt-4 text-5xl font-light tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-8xl">
              Education
            </h2>
          </div>
        </Reveal>

        {/* Education Details */}
        <Reveal delay={0.1}>
          <div className="border-y border-cream/15 py-10 md:py-14">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-12">

              {/* Dates */}
              <div className="md:col-span-3">
                <p className="text-sm tracking-tight text-cream/50 sm:text-base">
                  {education.dates}
                </p>
              </div>

              {/* Degree */}
              <div className="md:col-span-9">
                <h3 className="text-2xl font-light leading-[1.05] tracking-[-0.03em] text-cream sm:text-3xl md:text-4xl">
                  {education.degree}
                </h3>

                <p className="mt-2 text-base tracking-tight text-cream/65 sm:text-lg">
                  {education.institution}
                </p>

                {education.cgpa && (
                  <p className="mt-4 text-sm tracking-tight text-cream/45 sm:text-base">
                    {education.cgpa}
                  </p>
                )}
              </div>

            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}