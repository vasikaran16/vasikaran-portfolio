import Reveal from "./Reveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-light relative w-full bg-cream px-5 py-24 sm:px-6 sm:py-32 md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="text-black/50 text-xs uppercase tracking-widest">
            Track Record
          </span>
          <h2 className="mt-4 mb-16 md:mb-20 text-black font-light tracking-tightest3 text-5xl sm:text-6xl md:text-7xl leading-[0.95]">
            Experience
          </h2>
        </Reveal>

        <div className="flex flex-col">
          {experience.map((role) => (
            <Reveal key={role.role}>
              <article className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 border-t border-border-dark py-10 md:py-14 last:border-b">
                <div className="md:col-span-3">
                  <p className="text-black text-sm sm:text-base tracking-tight">
                    {role.dates}
                  </p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-black text-2xl sm:text-3xl md:text-4xl font-light tracking-tightest3 leading-[1.05]">
                    {role.role}
                  </h3>
                  <p className="mt-2 text-black/60 text-base sm:text-lg tracking-tight">
                    {role.org}
                  </p>
                  <ul className="mt-6 flex flex-col gap-2 max-w-2xl">
                    {role.points.map((point) => (
                      <li
                        key={point}
                        className="text-black/70 text-sm sm:text-base font-light leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-black/40"
                      >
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
