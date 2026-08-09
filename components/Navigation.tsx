"use client";

import { useEffect, useRef, useState } from "react";
import { X, Menu } from "lucide-react";
import gsap from "gsap";
import { navLinks, drawerLinks, profile } from "@/lib/data";

export default function Navigation() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  // Hero-load entrance animation for the nav bar
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }

    gsap.fromTo(
      el,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.1 }
    );
  }, []);

  // Body scroll lock + drawer animation
  useEffect(() => {
    const drawerEl = drawerRef.current;

    if (drawerOpen) {
      document.body.classList.add("drawer-open");
      if (drawerEl) {
        gsap.fromTo(
          drawerEl,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.5, ease: "power3.out" }
        );
      }
      closeButtonRef.current?.focus();
    } else {
      document.body.classList.remove("drawer-open");
    }

    return () => {
      document.body.classList.remove("drawer-open");
    };
  }, [drawerOpen]);

  const closeDrawer = () => {
    const drawerEl = drawerRef.current;
    if (drawerEl) {
      gsap.to(drawerEl, {
        xPercent: 100,
        duration: 0.4,
        ease: "power3.in",
        onComplete: () => {
          setDrawerOpen(false);
          openButtonRef.current?.focus();
        },
      });
    } else {
      setDrawerOpen(false);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawerOpen) closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawerOpen]);

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 py-4 sm:px-6 md:px-8 md:py-6"
      >
        <a
          href="#"
          className="text-cream text-base sm:text-lg tracking-tightest3 font-medium transition-opacity duration-300 hover:opacity-60"
        >
          {profile.firstName}
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-cream text-sm tracking-tight opacity-100 transition-opacity duration-300 hover:opacity-60"
            >
              {link.label}
            </a>
          ))}
          <span className="text-soft-gray text-xs uppercase tracking-widest border border-border-gray rounded-full px-3 py-1.5">
            {profile.roleShort}
          </span>
        </div>

        {/* Mobile trigger */}
        <button
          ref={openButtonRef}
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={drawerOpen}
          aria-controls="mobile-drawer"
          onClick={() => setDrawerOpen(true)}
          className="md:hidden text-cream p-2 -mr-2"
        >
          <Menu size={24} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </nav>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            className="absolute inset-0 bg-black/60 cursor-default"
            onClick={closeDrawer}
            tabIndex={-1}
          />
          <div
            id="mobile-drawer"
            ref={drawerRef}
            className="absolute top-0 right-0 h-full w-[82%] xs:w-[70%] max-w-sm bg-black flex flex-col px-8 py-6"
          >
            <div className="flex items-center justify-between mb-16">
              <span className="text-cream text-lg tracking-tightest3">
                {profile.firstName}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={closeDrawer}
                className="text-cream p-2 -mr-2"
              >
                <X size={24} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {drawerLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeDrawer}
                  className="text-cream text-3xl tracking-tightest3 font-light transition-opacity duration-300 hover:opacity-60"
                  style={{ transitionDelay: `${i * 20}ms` }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-auto text-soft-gray text-xs uppercase tracking-widest">
              {profile.roleShort}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
