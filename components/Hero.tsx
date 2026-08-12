"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const supportRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const headingLines =
        headingRef.current?.querySelectorAll(".hero-line");

      if (prefersReducedMotion) {
        gsap.set(
          [
            labelRef.current,
            headingLines,
            supportRef.current,
            ctaRef.current?.children,
            metaRef.current,
            portraitRef.current,
          ],
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
          }
        );

        return;
      }

      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      /* ---------------------------------------------
         ROLE LABEL
      --------------------------------------------- */

      if (labelRef.current) {
        tl.fromTo(
          labelRef.current,
          {
            opacity: 0,
            y: -15,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          0.1
        );
      }

      /* ---------------------------------------------
         PORTRAIT
      --------------------------------------------- */

      if (portraitRef.current) {
        tl.fromTo(
          portraitRef.current,
          {
            opacity: 0,
            y: 40,
            scale: 1.04,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.4,
            ease: "power4.out",
          },
          0.2
        );
      }

      /* ---------------------------------------------
         MAIN HEADING
      --------------------------------------------- */

      if (headingLines) {
        tl.fromTo(
          headingLines,
          {
            opacity: 0,
            y: 55,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.12,
            ease: "power4.out",
          },
          0.25
        );
      }

      /* ---------------------------------------------
         SUPPORTING TEXT
      --------------------------------------------- */

      if (supportRef.current) {
        tl.fromTo(
          supportRef.current,
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          0.8
        );
      }

      /* ---------------------------------------------
         CTA BUTTONS
      --------------------------------------------- */

      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current.children,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
          },
          1
        );
      }

      /* ---------------------------------------------
         BOTTOM META
      --------------------------------------------- */

      if (metaRef.current) {
        tl.fromTo(
          metaRef.current,
          {
            opacity: 0,
            y: 18,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          1.1
        );
      }

      /* ---------------------------------------------
         MARQUEE
      --------------------------------------------- */

      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          duration: 32,
          repeat: -1,
          ease: "none",
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100dvh] w-full overflow-hidden bg-[#0a0a0a] text-cream"
    >
      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {/* Soft atmosphere */}
        <div className="absolute left-1/2 top-1/2 h-[70vw] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.025] blur-3xl" />

        {/* =================================================
            GIANT MARQUEE
        ================================================= */}

        <div className="absolute left-0 right-0 top-[18vh] overflow-hidden whitespace-nowrap">
          <div
            ref={marqueeRef}
            className="flex w-max select-none font-light leading-none tracking-[-0.07em] text-[19vw] text-cream/[0.08] sm:text-[18vw] lg:text-[17vw]"
          >
            <span className="pr-[6vw]">
              VASIKARAN — AI &amp; DATA —
            </span>

            <span className="pr-[6vw]">
              VASIKARAN — AI &amp; DATA —
            </span>

            <span className="pr-[6vw]">
              VASIKARAN — AI &amp; DATA —
            </span>

            <span className="pr-[6vw]">
              VASIKARAN — AI &amp; DATA —
            </span>
          </div>
        </div>

        {/* Editorial horizontal line */}
        <div className="absolute left-5 right-5 top-1/2 h-px bg-cream/[0.08] sm:left-8 sm:right-8 lg:left-10 lg:right-10" />

        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(0,0,0,0.5)_100%)]" />
      </div>

      {/* =================================================
          ROLE LABEL
      ================================================= */}

      <div
        ref={labelRef}
        className="absolute left-5 top-24 z-30 sm:left-8 sm:top-28 lg:left-10 lg:top-28"
      >
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-cream/55 sm:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-cream" />

          <span>AI &amp; Data Science</span>
        </div>
      </div>

      {/* =================================================
          PORTRAIT
      ================================================= */}

      <div
  ref={portraitRef}
  className="pointer-events-none absolute bottom-[18%] right-[50%] z-[15] w-[55vw] max-w-[280px] translate-x-1/2 lg:bottom-[28%] lg:right-[2%] lg:w-[30vw] lg:max-w-[500px] lg:translate-x-0"
  aria-hidden="true"
>
        <img
          src="/vasikaran-portrait.png"
          alt=""
          className="h-auto w-full object-contain"
        />
      </div>

      {/* =================================================
          MAIN HERO CONTENT
      ================================================= */}

      <div className="relative z-20 flex min-h-[100dvh] flex-col justify-between px-5 pb-6 pt-40 sm:px-8 sm:pb-8 sm:pt-44 lg:px-10 lg:pt-40">
        <div className="flex flex-1 items-center pb-10 sm:pb-14 lg:pb-20 lg:translate-y-8">
          <div className="w-full">
            {/* Editorial section number */}

            <div className="mb-5 text-[10px] uppercase tracking-[0.22em] text-cream/40 sm:mb-6">
              01 / Introduction
            </div>

            {/* =================================================
                MAIN HEADING
            ================================================= */}

            <h1
              ref={headingRef}
              className="max-w-[1300px] font-light leading-[0.82] tracking-[-0.065em] text-cream"
              style={{
                fontSize: "clamp(4rem, 9.2vw, 9.5rem)",
              }}
            >
              <span className="hero-line block">
                AI &amp; DATA
              </span>

              <span className="hero-line block">
                SCIENCE
              </span>

              <span className="hero-line block">
                DEVELOPER
              </span>
            </h1>

            {/* =================================================
                SUPPORTING CONTENT
            ================================================= */}

            <div className="mt-8 flex flex-col gap-6 sm:mt-10 lg:ml-[27vw] lg:mt-8 lg:items-start">
              <p
                ref={supportRef}
                className="max-w-md text-sm font-light leading-relaxed tracking-[-0.01em] text-cream/65 sm:text-base"
              >
                {profile.heroSupport}
              </p>

              {/* =================================================
                  CTA
              ================================================= */}

              <div
                ref={ctaRef}
                className="flex flex-wrap items-center gap-3"
              >
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-3 rounded-full bg-cream px-5 py-3 text-xs font-medium uppercase tracking-[0.08em] text-black transition-all duration-300 hover:bg-white hover:px-6"
                >
                  <span>View My Work</span>

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 rounded-full border border-cream/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.08em] text-cream transition-all duration-300 hover:border-cream/60 hover:bg-cream/[0.06]"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            BOTTOM META
        ================================================= */}

        <div
          ref={metaRef}
          className="mt-12 flex flex-col gap-5 border-t border-cream/15 pt-4 text-[9px] uppercase tracking-[0.18em] text-cream/45 sm:flex-row sm:items-end sm:justify-between sm:text-[10px]"
        >
          {/* Location */}

          <div>
            <p>Chennai, Tamil Nadu, India</p>
          </div>

          {/* Technologies */}

          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <span>Machine Learning</span>

            <span>Deep Learning</span>

            <span>NLP</span>

            <span>AI Engineering</span>
          </div>

          {/* Scroll */}

          <a
            href="#about"
            className="group flex items-center gap-2 text-cream/60 transition-colors duration-300 hover:text-cream"
          >
            <span>Scroll to explore</span>

            <ArrowDown
              size={13}
              strokeWidth={1.4}
              className="transition-transform duration-300 group-hover:translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}