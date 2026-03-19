"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";

/* ─── Data ───────────────────────────────────────────────── */
const navLinks = [
  { label: "About",        href: "#about"        },
  { label: "Programme",    href: "#program"      },
  { label: "Themes",       href: "#themes"       },
  { label: "Speakers",     href: "#speakers"     },
  { label: "Graduands",    href: "#graduands"    },
  { label: "Venue",        href: "#venue"        },
  { label: "Registration", href: "#registration" },
  { label: "Partners",     href: "#partners"     },
  { label: "Contact",      href: "#contact"      },
];

const socialLinks = [
  {
    label: "X / Twitter",
    handle: "@ecsacog",
    href: "https://x.com/ecsacog",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    handle: "@ecsa_cog",
    href: "https://www.instagram.com/ecsa_cog/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    handle: "ECSACOG",
    href: "https://www.facebook.com/profile.php?id=61575986455521",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    handle: "ECSACOG",
    // TODO: replace with your exact LinkedIn company page URL
    href: "https://www.linkedin.com/company/ecsacog",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Website",
    handle: "ecsacog.org",
    href: "https://ecsacog.org",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
      </svg>
    ),
  },
];

/* ─── Component ──────────────────────────────────────────── */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0E0501] text-white">

      {/* Top glow line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5661F]/50 to-transparent" />

      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-[#F5661F]/8 blur-[110px]" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#4BAE4F]/6 blur-[100px]" />
      </div>

      <Container className="relative z-10">

        {/* ══ Main footer body ════════════════════════════════ */}
        <div className="grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.4fr_0.6fr_0.8fr] lg:py-24 lg:gap-16">

          {/* ── Brand col ── */}
          <div>
            {/* Logo + name */}
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 overflow-hidden rounded-full border border-white/15 shadow-[0_0_0_4px_rgba(245,102,31,0.12)]">
                <Image
                  src="/ecsacog-logo.png"
                  alt="ECSACOG logo"
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-base font-bold uppercase tracking-[0.18em] text-white">
                  ECSACOG
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-white/40">
                  East, Central &amp; Southern Africa<br />
                  College of Obs-Gyn
                </p>
              </div>
            </div>

            {/* Tagline */}
            <h3 className="mt-7 font-serif text-2xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-3xl">
              First Graduation Ceremony
              <span className="block text-white/50">&amp; Scientific Conference</span>
            </h3>

            <p className="mt-4 max-w-sm text-[14px] leading-[1.9] text-white/50">
              A landmark celebration of academic achievement, scientific exchange,
              and regional collaboration in Obstetrics &amp; Gynaecology across
              East, Central, and Southern Africa.
            </p>

            {/* Event pills */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {[
                { label: "19 Aug 2026", accent: "#F5661F" },
                { label: "20–21 Aug 2026", accent: "#4BAE4F" },
                { label: "Harare, Zimbabwe", accent: "#A15A2A" },
              ].map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white/65"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: item.accent }}
                  />
                  {item.label}
                </span>
              ))}
            </div>

            {/* Social links */}
            <div className="mt-8 flex flex-col gap-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/30">
                Follow ECSACOG
              </p>
              <div className="flex gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/50 transition-all duration-300 hover:border-[#F5661F]/40 hover:bg-[#F5661F]/12 hover:text-[#F5661F]"
                  >
                    <span className="h-4 w-4">{s.icon}</span>
                  </a>
                ))}
              </div>
              {/* Handles */}
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {socialLinks.filter((s) => s.handle !== "ecsacog.org").map((s) => (
                  <a
                    key={s.handle}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-medium text-white/30 transition-colors duration-300 hover:text-[#F8D8B8]/70"
                  >
                    {s.handle}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Navigation col ── */}
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/30">
              Navigate
            </p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-[13px] text-white/50 transition-colors duration-300 hover:text-[#F8D8B8]/85"
                  >
                    <span className="h-px w-3 bg-white/20 transition-all duration-300 group-hover:w-5 group-hover:bg-[#F5661F]/60" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Quick info col ── */}
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/30">
              Event Info
            </p>

            <div className="flex flex-col gap-5">
              {[
                {
                  label: "Graduation",
                  value: "19 August 2026",
                  accent: "#F5661F",
                },
                {
                  label: "Conference",
                  value: "20–21 August 2026",
                  accent: "#4BAE4F",
                },
                {
                  label: "Venue",
                  value: "Rainbow Towers Hotel",
                  accent: "#A15A2A",
                },
                {
                  label: "Location",
                  value: "Harare, Zimbabwe",
                  accent: "#F5661F",
                },
                {
                  label: "Organised by",
                  value: "ECSACOG & ZSOG",
                  accent: "#4BAE4F",
                },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/25">
                    {item.label}
                  </p>
                  <p
                    className="mt-1 text-[13px] font-medium"
                    style={{ color: item.accent }}
                  >
                    {item.value}
                  </p>
                </div>
              ))}

              {/* CTA */}
              <a
                href="#registration"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#F5661F] px-5 py-2.5 text-[12px] font-semibold tracking-[0.1em] text-white shadow-[0_8px_24px_rgba(245,102,31,0.28)] transition-all duration-300 hover:bg-[#D95516] hover:shadow-[0_12px_32px_rgba(245,102,31,0.36)] active:scale-[0.98]"
              >
                Register Interest
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/8 to-transparent" />

        {/* ══ Bottom bar ══════════════════════════════════════ */}
        <div className="flex flex-col gap-4 py-7 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-[12px] text-white/30">
            © {new Date().getFullYear()} ECSACOG Graduation Ceremony &amp; Scientific Conference.
            All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center justify-center gap-2 text-[12px] font-medium text-white/30 transition-colors duration-300 hover:text-white/70"
          >
            Back to top
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </a>
        </div>

      </Container>
    </footer>
  );
}
