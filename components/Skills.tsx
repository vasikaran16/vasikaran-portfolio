import Reveal from "./Reveal";
import { skillCategories } from "@/lib/data";

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-cream text-black px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* Section heading */}
        <Reveal>
          <div className="mb-16 sm:mb-20">
            <p className="text-xs uppercase tracking-[0.22em] text-black/50">
              Capabilities
            </p>

            <h2 className="mt-4 text-5xl font-light tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-8xl">
              Skills
            </h2>
          </div>
        </Reveal>

        {/* Skills list */}
        <div className="flex flex-col">
          {skillCategories.map((category, i) => (
            <Reveal key={category.label} delay={i * 0.05}>
              <div className="grid grid-cols-1 gap-4 border-t border-black/15 py-7 sm:py-8 md:grid-cols-12 md:gap-8">
                
                {/* Category */}
                <div className="md:col-span-3">
                  <h3 className="text-base font-medium tracking-tight sm:text-lg">
                    {category.label}
                  </h3>
                </div>

                {/* Skills */}
                <div className="md:col-span-9">
                  <ul className="flex flex-wrap gap-x-2 gap-y-2">
                    {category.skills.map((skill, idx) => (
                      <li
                        key={skill}
                        className="text-base font-light tracking-tight text-black/70 sm:text-lg"
                      >
                        {skill}

                        {idx < category.skills.length - 1 && (
                          <span
                            className="ml-2 text-black/30"
                            aria-hidden="true"
                          >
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