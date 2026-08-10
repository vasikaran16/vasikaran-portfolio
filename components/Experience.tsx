import Reveal from "./Reveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-cream px-6 py-24 text-black sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* Section Heading */}
        <Reveal>
          <div className="mb-16 sm:mb-20">
            <p className="text-xs uppercase tracking-[0.22em] text-black/50">
              Track Record
            </p>

            <h2 className="mt-4 text-5xl font-light tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-8xl">
              Experience
            </h2>
          </div>
        </Reveal>

        {/* Experience List */}
        <div className="flex flex-col">
          {experience.map((role, index) => (
            <Reveal key={`${role.role}-${role.org}`} delay={index * 0.05}>
              <article className="grid grid-cols-1 gap-6 border-t border-black/15 py-10 last:border-b sm:py-12 md:grid-cols-12 md:gap-12 md:py-14">

                {/* Date */}
                <div className="md:col-span-3">
                  <p className="text-sm tracking-tight text-black/60 sm:text-base">
                    {role.dates}
                  </p>
                </div>

                {/* Role Details */}
                <div className="md:col-span-9">
                  <h3 className="text-2xl font-light leading-[1.05] tracking-[-0.03em] text-black sm:text-3xl md:text-4xl">
                    {role.role}
                  </h3>

                  <p className="mt-2 text-base tracking-tight text-black/55 sm:text-lg">
                    {role.org}
                  </p>

                  {/* Responsibilities */}
                  <ul className="mt-6 flex max-w-3xl flex-col gap-3">
                    {role.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-5 text-sm font-light leading-relaxed text-black/70 sm:text-base"
                      >
                        <span
                          className="absolute left-0 text-black/35"
                          aria-hidden="true"
                        >
                          —
                        </span>

                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

              </article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}