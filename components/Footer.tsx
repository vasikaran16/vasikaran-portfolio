import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="section-dark relative w-full bg-black px-5 py-12 sm:px-6 md:px-8 md:py-14">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <p className="text-cream text-xl sm:text-2xl tracking-tightest3 font-light">
            {profile.name}
          </p>
          <p className="mt-1 text-soft-gray text-sm tracking-tight">
            {profile.role}
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-cream text-sm tracking-tight transition-opacity duration-300 hover:opacity-60"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-cream text-sm tracking-tight transition-opacity duration-300 hover:opacity-60"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send an email"
            className="text-cream text-sm tracking-tight transition-opacity duration-300 hover:opacity-60"
          >
            Email
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-6xl mt-10 pt-6 border-t border-border-gray">
        <p className="text-soft-gray text-xs tracking-tight">
          © 2026 {profile.name}
        </p>
      </div>
    </footer>
  );
}
