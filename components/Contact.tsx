"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function Contact() {
  const [formNote, setFormNote] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormNote(
      "This form isn't connected to a backend or email service yet. Please use the email link above to reach me directly."
    );
  };

  return (
    <section
      id="contact"
      className="section-light relative w-full bg-cream px-5 py-24 sm:px-6 sm:py-32 md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-12">
          <div className="md:col-span-7">
            <Reveal>
              <span className="text-black/50 text-xs uppercase tracking-widest">
                Contact
              </span>
              <h2 className="mt-4 text-black font-light tracking-tightest3 text-4xl sm:text-5xl md:text-6xl leading-[1] balance">
                Let&rsquo;s build something useful.
              </h2>
              <p className="mt-6 max-w-md text-black/70 text-base sm:text-lg font-light leading-relaxed">
                Have an idea, opportunity, or project in mind? I&rsquo;m open
                to conversations around AI, software development, machine
                learning, and data-driven applications.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <a
                href={`mailto:${profile.email}`}
                className="group mt-10 inline-flex items-center gap-3 text-black text-2xl sm:text-3xl md:text-4xl font-light tracking-tightest3"
              >
                {profile.email}
                <ArrowUpRight
                  size={26}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
              </a>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="mt-10 flex flex-col gap-3 text-black/70 text-sm sm:text-base">
                <div className="flex items-center gap-3">
                  <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                  <dt className="sr-only">Phone</dt>
                  <dd>
                    <a href={`tel:${profile.phone}`} className="hover:opacity-60 transition-opacity duration-300">
                      {profile.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                  <dt className="sr-only">Location</dt>
                  <dd>{profile.location}</dd>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                  <dt className="sr-only">Email</dt>
                  <dd>
                    <a href={`mailto:${profile.email}`} className="hover:opacity-60 transition-opacity duration-300">
                      {profile.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={0.1}>
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <p className="text-black/45 text-xs tracking-tight">
                  This form requires backend / email-service configuration —
                  submissions aren&rsquo;t sent yet. Use the email link above
                  for now.
                </p>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-black/60 text-xs uppercase tracking-widest">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="bg-transparent border-b border-border-dark py-2.5 text-black text-base focus:outline-none focus-visible:border-black transition-colors duration-300"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-black/60 text-xs uppercase tracking-widest">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="bg-transparent border-b border-border-dark py-2.5 text-black text-base focus:outline-none focus-visible:border-black transition-colors duration-300"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-black/60 text-xs uppercase tracking-widest">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="bg-transparent border-b border-border-dark py-2.5 text-black text-base resize-none focus:outline-none focus-visible:border-black transition-colors duration-300"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-fit items-center rounded-full bg-black text-cream px-6 py-3 text-sm tracking-tight transition-transform duration-250 hover:scale-[1.03] active:scale-[0.98]"
                >
                  Send Message
                </button>

                {formNote && (
                  <p role="status" className="text-black/60 text-sm">
                    {formNote}
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
