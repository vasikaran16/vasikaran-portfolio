import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-black px-6 py-16 text-cream sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1500px]">

        <Reveal>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">

            {/* Main message */}
            <div className="md:col-span-7">
              <p className="text-xs uppercase tracking-[0.22em] text-cream/40">
                AI &amp; Data Science
              </p>

              <h2 className="mt-5 max-w-3xl text-4xl font-light leading-[1.05] tracking-[-0.04em] sm:text-5xl md:text-6xl lg:text-7xl">
                Let&apos;s create something meaningful.
              </h2>
            </div>

            {/* Links */}
            <div className="md:col-span-5 md:flex md:justify-end">
              <div className="flex flex-col gap-5">

                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-cream transition-opacity duration-300 hover:opacity-60"
                >
                  Email
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-cream transition-opacity duration-300 hover:opacity-60"
                >
                  <Github size={15} strokeWidth={1.5} />
                  GitHub
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-cream transition-opacity duration-300 hover:opacity-60"
                >
                  <Linkedin size={15} strokeWidth={1.5} />
                  LinkedIn
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom footer */}
        <div className="mt-16 flex flex-col gap-4 border-t border-cream/15 pt-5 text-[10px] uppercase tracking-[0.18em] text-cream/40 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} Vasikaran A
          </p>

          <p>
            Chennai, Tamil Nadu, India
          </p>

          <a
            href="#hero"
            className="transition-colors duration-300 hover:text-cream"
          >
            Back to top ↑
          </a>

        </div>
      </div>
    </footer>
  );
}