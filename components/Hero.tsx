"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { profile } from "@/lib/data";

export default function Hero() {
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const supportRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const els = [
      imgWrapRef.current,
      headingRef.current,
      supportRef.current,
      ctaRef.current,
      metaRef.current,
    ];

    if (prefersReducedMotion) {
      els.forEach((el) => el && gsap.set(el, { opacity: 1, y: 0, scale: 1 }));
      return;
    }

    const tl = gsap.timeline({ delay: 0.15 });

    if (imgWrapRef.current) {
      tl.fromTo(
        imgWrapRef.current,
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 1.8, ease: "power3.out" },
        0
      );
    }

    if (headingRef.current) {
      tl.fromTo(
        headingRef.current.querySelectorAll(".hero-line"),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
          stagger: 0.12,
        },
        0.3
      );
    }

    if (supportRef.current) {
      tl.fromTo(
        supportRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
        0.7
      );
    }

    if (ctaRef.current) {
      tl.fromTo(
        ctaRef.current.children,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.1,
        },
        0.9
      );
    }

    if (metaRef.current) {
      tl.fromTo(
        metaRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        1.0
      );
    }
  }, []);

  return (
    <section
      id="hero"
      className="section-dark relative w-full min-h-[100dvh] overflow-hidden bg-near-black"
    >
      {/* Portrait — sits behind/beside typography, not a card */}
      <div
        ref={imgWrapRef}
        className="absolute inset-0 flex items-center justify-end pointer-events-none select-none"
        aria-hidden="true"
      >
        <div className="relative h-[62%] w-[62%] xs:h-[58%] xs:w-[58%] sm:h-[65%] sm:w-[50%] md:h-[78%] md:w-[42%] lg:h-[88%] lg:w-[38%] mr-[-8%] sm:mr-[-4%] md:mr-0 mt-[8%] md:mt-0">
          <Image
            src={profile.portraitSrc}
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 60vw, 40vw"
            className="object-contain object-bottom grayscale contrast-125 opacity-80 md:opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-near-black via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-near-black via-transparent to-transparent md:from-near-black/60" />
        </div>
      </div>

      <div className="relative z-10 flex min-h-[100dvh] flex-col justify-between px-5 pt-24 pb-8 sm:px-6 sm:pt-28 sm:pb-10 md:px-8 md:pt-32 md:pb-12">
        {/* Middle: headline + support */}
        <div className="flex-1 flex flex-col justify-center max-w-5xl">
          <h1
            ref={headingRef}
            className="text-cream font-light leading-[0.92] tracking-tightest2 text-display-mobile sm:text-display-tablet lg:text-display-desktop"
          >
            <span className="hero-line block">AI &amp; Data</span>
            <span className="hero-line block">Science</span>
            <span className="hero-line block">Developer</span>
          </h1>

          <p
            ref={supportRef}
            className="balance mt-8 max-w-md sm:max-w-lg text-cream/80 text-base sm:text-lg leading-relaxed font-light tracking-tight"
          >
            {profile.heroSupport}
          </p>
        </div>

        {/* Bottom: metadata + CTAs */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div ref={metaRef} className="text-soft-gray text-xs sm:text-sm leading-relaxed">
            <p>Chennai, Tamil Nadu, India</p>
            <p>Machine Learning · Deep Learning · NLP · AI Engineering</p>
          </div>

          <div ref={ctaRef} className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center rounded-full bg-cream text-black px-6 py-3 text-sm tracking-tight transition-transform duration-250 hover:scale-[1.03] active:scale-[0.98]"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-border-gray text-cream px-6 py-3 text-sm tracking-tight transition-colors duration-250 hover:bg-cream/10"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden md:flex absolute bottom-8 left-8 z-10 items-center justify-center h-9 w-9 rounded-full border border-border-gray text-cream transition-opacity duration-300 hover:opacity-60"
      >
        <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
      </a>
    </section>
  );
}
