import Reveal from "./Reveal";
import { skillCategories } from "@/lib/data";

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-light relative w-full bg-cream px-5 py-24 sm:px-6 sm:py-32 md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="text-black/50 text-xs uppercase tracking-widest">
            Capabilities
          </span>
          <h2 className="mt-4 mb-16 md:mb-20 text-black font-light tracking-tightest3 text-5xl sm:text-6xl md:text-7xl leading-[0.95]">
            Skills
          </h2>
        </Reveal>

        <div className="flex flex-col">
          {skillCategories.map((category, i) => (
            <Reveal key={category.label} delay={i * 0.05}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 py-6 sm:py-7 border-t border-border-dark last:border-b">
                <div className="md:col-span-3">
                  <h3 className="text-black text-base sm:text-lg tracking-tight font-medium">
                    {category.label}
                  </h3>
                </div>
                <div className="md:col-span-9">
                  <ul className="flex flex-wrap gap-x-2 gap-y-2">
                    {category.skills.map((skill, idx) => (
                      <li
                        key={skill}
                        className="text-black/70 text-base sm:text-lg font-light tracking-tight"
                      >
                        {skill}
                        {idx < category.skills.length - 1 && (
                          <span className="text-black/30 ml-2" aria-hidden="true">
                            /
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
