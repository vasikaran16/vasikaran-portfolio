"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import gsap from "gsap";
import { navLinks, drawerLinks, profile } from "@/lib/data";

export default function Navigation() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  /* =====================================================
     NAVIGATION ENTRANCE ANIMATION
  ===================================================== */

  useEffect(() => {
    const nav = navRef.current;

    if (!nav) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(nav, {
        opacity: 1,
        y: 0,
      });

      return;
    }

    gsap.fromTo(
      nav,
      {
        y: -20,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.1,
        ease: "power3.out",
      }
    );
  }, []);

  /* =====================================================
     BODY SCROLL LOCK
  ===================================================== */

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  /* =====================================================
     OPEN DRAWER
  ===================================================== */

  useEffect(() => {
    if (!drawerOpen) return;

    const drawer = drawerRef.current;
    const overlay = overlayRef.current;

    if (!drawer || !overlay) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(drawer, {
        xPercent: 0,
      });

      gsap.set(overlay, {
        opacity: 1,
      });
    } else {
      gsap.fromTo(
        overlay,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
        }
      );

      gsap.fromTo(
        drawer,
        {
          xPercent: 100,
        },
        {
          xPercent: 0,
          duration: 0.6,
          ease: "power4.out",
        }
      );
    }

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });
  }, [drawerOpen]);

  /* =====================================================
     CLOSE DRAWER
  ===================================================== */

  const closeDrawer = () => {
    const drawer = drawerRef.current;
    const overlay = overlayRef.current;

    if (!drawer || !overlay) {
      setDrawerOpen(false);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setDrawerOpen(false);

      requestAnimationFrame(() => {
        openButtonRef.current?.focus();
      });

      return;
    }

    gsap.to(overlay, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
    });

    gsap.to(drawer, {
      xPercent: 100,
      duration: 0.5,
      ease: "power4.inOut",
      onComplete: () => {
        setDrawerOpen(false);

        requestAnimationFrame(() => {
          openButtonRef.current?.focus();
        });
      },
    });
  };

  /* =====================================================
     ESCAPE KEY
  ===================================================== */

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && drawerOpen) {
        closeDrawer();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      {/* =================================================
          DESKTOP / MOBILE HEADER
      ================================================= */}

      <nav
        ref={navRef}
        className="pointer-events-none fixed inset-x-0 top-0 z-40 px-5 pt-5 sm:px-8 sm:pt-6 lg:px-10 lg:pt-7"
      >
        <div className="flex items-start justify-between">
          {/* =================================================
              BRAND
          ================================================= */}

          <a
            href="#hero"
            className="pointer-events-auto text-lg font-medium tracking-[-0.03em] text-cream transition-opacity duration-300 hover:opacity-60 sm:text-xl"
          >
            {profile.firstName}
          </a>

          {/* =================================================
              DESKTOP NAVIGATION
          ================================================= */}

          <div className="pointer-events-auto hidden items-center md:flex">
            <div className="flex items-center gap-8 lg:gap-10">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm tracking-[-0.01em] text-cream transition-opacity duration-300 hover:opacity-50"
                  style={{
                    transitionDelay: `${index * 40}ms`,
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* =================================================
              MOBILE MENU BUTTON
          ================================================= */}

          <button
            ref={openButtonRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => setDrawerOpen(true)}
            className="pointer-events-auto relative flex h-10 w-10 items-center justify-center text-cream md:hidden"
          >
            {/* Three hamburger lines */}
            <span className="absolute h-px w-6 -translate-y-[6px] bg-cream" />
            <span className="absolute h-px w-6 bg-cream" />
            <span className="absolute h-px w-6 translate-y-[6px] bg-cream" />
          </button>
        </div>
      </nav>

      {/* =================================================
          MOBILE DRAWER
      ================================================= */}

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          {/* =================================================
              BACKDROP
          ================================================= */}

          <button
            ref={overlayRef}
            type="button"
            aria-label="Close navigation menu"
            onClick={closeDrawer}
            className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
          />

          {/* =================================================
              DRAWER
          ================================================= */}

          <div
            id="mobile-drawer"
            ref={drawerRef}
            className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-[#0d0d0d] px-8 py-7"
          >
            {/* =================================================
                DRAWER HEADER
            ================================================= */}

            <div className="flex items-start justify-between">
              <a
                href="#hero"
                onClick={closeDrawer}
                className="text-lg font-medium tracking-[-0.03em] text-cream"
              >
                {profile.firstName}
              </a>

              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={closeDrawer}
                className="flex h-10 w-10 items-center justify-center text-cream transition-opacity duration-300 hover:opacity-60"
              >
                <X
                  size={26}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* =================================================
                SITE INDEX
            ================================================= */}

            <div className="mt-20">
              <p className="mb-8 text-[10px] uppercase tracking-[0.2em] text-cream/40">
                Site Index
              </p>

              <div className="flex flex-col">
                {drawerLinks.map((link, index) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeDrawer}
                    className="border-b border-cream/10 py-4 text-4xl font-light tracking-[-0.04em] text-cream transition-opacity duration-300 hover:opacity-50"
                    style={{
                      transitionDelay: `${index * 60}ms`,
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* =================================================
                FIND ME
            ================================================= */}

            <div className="mt-auto">
              <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-cream/40">
                Find Me
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-3">
                <a
                  href="https://github.com/vasikaran16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-cream/70 transition-opacity duration-300 hover:opacity-50"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/vasikaran-a-/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-cream/70 transition-opacity duration-300 hover:opacity-50"
                >
                  LinkedIn
                </a>
              </div>

              <div className="mt-8 flex items-end justify-between border-t border-cream/10 pt-4">
                <span className="text-[9px] uppercase tracking-[0.18em] text-cream/30">
                  {profile.roleShort}
                </span>

                <span className="text-[9px] uppercase tracking-[0.18em] text-cream/30">
                  Chennai
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}