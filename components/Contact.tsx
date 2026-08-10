"use client";

import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#f1f0eb] px-6 py-24 text-black sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* Section heading */}
        <Reveal>
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.22em] text-black/50">
              Contact
            </p>

            <h2 className="mt-4 text-5xl font-light tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-8xl">
              Let&apos;s build something useful.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-12">

          {/* Contact information */}
          <div className="md:col-span-7">

            <Reveal delay={0.1}>
              <p className="max-w-2xl text-lg font-light leading-relaxed tracking-tight text-black/70 sm:text-xl md:text-2xl">
                Have an idea, opportunity, or project in mind? I&apos;m open
                to conversations around AI, software development, machine
                learning, and data-driven applications.
              </p>
            </Reveal>

            {/* Email */}
            <Reveal delay={0.15}>
              <a
                href={`mailto:${profile.email}`}
                className="group mt-10 inline-flex items-center gap-3 text-2xl font-light tracking-[-0.03em] text-black sm:text-3xl md:text-4xl"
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

            {/* Contact details */}
            <Reveal delay={0.2}>
              <dl className="mt-10 flex flex-col gap-4 text-sm text-black/70 sm:text-base">

                {/* Phone */}
                <div className="flex items-center gap-3">
                  <Phone
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <dt className="sr-only">Phone</dt>

                  <dd>
                    <a
                      href={`tel:${profile.phone}`}
                      className="transition-opacity duration-300 hover:opacity-60"
                    >
                      {profile.phone}
                    </a>
                  </dd>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3">
                  <MapPin
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <dt className="sr-only">Location</dt>

                  <dd>{profile.location}</dd>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3">
                  <Mail
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <dt className="sr-only">Email</dt>

                  <dd>
                    <a
                      href={`mailto:${profile.email}`}
                      className="transition-opacity duration-300 hover:opacity-60"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>

                {/* GitHub */}
                <div className="flex items-center gap-3">
                  <Github
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <dt className="sr-only">GitHub</dt>

                  <dd>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-opacity duration-300 hover:opacity-60"
                    >
                      GitHub
                    </a>
                  </dd>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center gap-3">
                  <Linkedin
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <dt className="sr-only">LinkedIn</dt>

                  <dd>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-opacity duration-300 hover:opacity-60"
                    >
                      LinkedIn
                    </a>
                  </dd>
                </div>

              </dl>
            </Reveal>
          </div>

          {/* Contact form */}
          <div className="md:col-span-5">

            <Reveal delay={0.25}>
              <form
                action={`mailto:${profile.email}`}
                method="POST"
                encType="text/plain"
                className="flex flex-col gap-6"
              >

                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-xs uppercase tracking-[0.18em] text-black/50"
                  >
                    Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="border-b border-black/20 bg-transparent py-3 text-base text-black outline-none transition-colors duration-300 focus:border-black"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="text-xs uppercase tracking-[0.18em] text-black/50"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="border-b border-black/20 bg-transparent py-3 text-base text-black outline-none transition-colors duration-300 focus:border-black"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="text-xs uppercase tracking-[0.18em] text-black/50"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="resize-none border-b border-black/20 bg-transparent py-3 text-base text-black outline-none transition-colors duration-300 focus:border-black"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="mt-2 inline-flex w-fit items-center gap-3 rounded-full bg-black px-6 py-3 text-sm uppercase tracking-[0.08em] text-white transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
                >
                  Send Message

                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>

              </form>
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
}