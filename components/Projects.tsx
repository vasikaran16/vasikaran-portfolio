import { ArrowUpRight, Github } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-black px-6 py-24 text-cream sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* Section Heading */}
        <Reveal>
          <div className="mb-16 sm:mb-20">
            <p className="text-xs uppercase tracking-[0.22em] text-cream/50">
              Case Studies
            </p>

            <h2 className="mt-4 text-5xl font-light tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-8xl">
              Selected Projects
            </h2>
          </div>
        </Reveal>

        {/* Projects */}
        <div className="flex flex-col">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.05}>
              <article className="border-t border-cream/15 py-12 last:border-b md:py-16">

                <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">

                  {/* Project Number */}
                  <div className="md:col-span-1">
                    <span className="text-sm tracking-tight text-cream/40">
                      {project.id}
                    </span>
                  </div>

                  {/* Project Information */}
                  <div className="md:col-span-6">
                    <h3 className="text-2xl font-light leading-[1.05] tracking-[-0.03em] text-cream sm:text-3xl md:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-5 max-w-lg text-base font-light leading-relaxed text-cream/70 sm:text-lg">
                      {project.valueProposition}
                    </p>

                    {/* Highlights */}
                    <ul className="mt-6 flex flex-col gap-2">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="relative pl-5 text-sm font-light leading-relaxed text-cream/55 sm:text-base"
                        >
                          <span
                            className="absolute left-0 text-cream/35"
                            aria-hidden="true"
                          >
                            —
                          </span>

                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies + Links */}
                  <div className="flex flex-col justify-between gap-8 md:col-span-5">

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-cream/20 px-3 py-1.5 text-xs tracking-tight text-cream/60 transition-colors duration-300 hover:border-cream/40 hover:text-cream"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    {/* Repository */}
                    <div>
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex w-fit items-center gap-2 text-sm tracking-tight text-cream"
                        >
                          <Github
                            size={16}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />

                          <span className="border-b border-cream/30 transition-colors duration-300 group-hover:border-cream">
                            View Repository
                          </span>

                          <ArrowUpRight
                            size={14}
                            strokeWidth={1.5}
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </a>
                      )}
                    </div>

                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}