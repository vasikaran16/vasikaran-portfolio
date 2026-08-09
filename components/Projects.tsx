import { ArrowUpRight, Github } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-dark relative w-full bg-near-black px-5 py-24 sm:px-6 sm:py-32 md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="text-soft-gray text-xs uppercase tracking-widest">
            Case Studies
          </span>
          <h2 className="mt-4 mb-16 md:mb-24 text-cream font-light tracking-tightest3 text-5xl sm:text-6xl md:text-7xl leading-[0.95]">
            Selected Projects
          </h2>
        </Reveal>

        <div className="flex flex-col">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.05}>
              <article className="border-t border-border-gray py-12 md:py-16 last:border-b">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
                  <div className="md:col-span-1">
                    <span className="text-soft-gray text-sm tracking-tight">
                      {project.id}
                    </span>
                  </div>

                  <div className="md:col-span-6">
                    <h3 className="text-cream text-2xl sm:text-3xl md:text-4xl font-light tracking-tightest3 leading-[1.05]">
                      {project.title}
                    </h3>
                    <p className="mt-5 text-cream/75 text-base sm:text-lg font-light leading-relaxed max-w-lg">
                      {project.valueProposition}
                    </p>

                    <ul className="mt-6 flex flex-col gap-2">
                      {project.highlights.map((h) => (
                        <li
                          key={h}
                          className="text-cream/60 text-sm sm:text-base font-light leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-soft-gray"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:col-span-5 flex flex-col justify-between gap-8">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs sm:text-sm text-soft-gray border border-border-gray rounded-full px-3 py-1.5 tracking-tight"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col gap-3">
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-cream text-sm tracking-tight w-fit"
                      >
                        <Github size={16} strokeWidth={1.5} aria-hidden="true" />
                        <span className="border-b border-cream/40 group-hover:border-cream transition-colors duration-300">
                          View Repository
                        </span>
                        <ArrowUpRight
                          size={14}
                          strokeWidth={1.5}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>

                      <span className="text-soft-gray text-xs sm:text-sm italic">
                        [LIVE DEMO PLACEHOLDER — deployment URL not currently provided]
                      </span>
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
