"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const stagger = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.75,
    delay,
    ease: "easeOut" as const,
  },
});

const EVENT_CARDS = [
  {
    label: "Graduation Ceremony",
    date: "26 August 2026",
    detail: "First-ever ECSACOG Cohort",
    accent: "#F5661F",
  },
  {
    label: "Scientific Conference",
    date: "27–28 August 2026",
    detail: "ZSOG & ECSACOG Joint Event",
    accent: "#F5661F",
  },
  {
    label: "Venue",
    date: "Rainbow Towers Hotel",
    detail: "Harare, Zimbabwe",
    accent: "#4BAE4F",
  },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#1C0A02] pt-20 text-white"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/graduands-hero.jpg"
          alt="ECSACOG graduation ceremony"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Cinematic overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,7,1,0.52)_0%,rgba(26,10,2,0.72)_38%,rgba(28,10,2,0.88)_72%,rgba(20,8,2,0.94)_100%)]" />

      {/* Brand glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[14%] h-[340px] w-[340px] -translate-x-1/2 rounded-full bg-[#F5661F]/12 blur-[90px]" />
        <div className="absolute left-[18%] bottom-[14%] h-[220px] w-[220px] rounded-full bg-[#4BAE4F]/8 blur-[70px]" />
        <div className="absolute right-[12%] top-[16%] h-[280px] w-[280px] rounded-full bg-[#F8D8B8]/7 blur-[80px]" />
      </div>

      {/* Subtle texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg,transparent,transparent 88px,rgba(255,255,255,0.12) 89px),repeating-linear-gradient(90deg,transparent,transparent 88px,rgba(255,255,255,0.06) 89px)",
        }}
      />

      {/* Soft vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_26%,rgba(12,4,1,0.58)_100%)]" />

      <Container className="relative z-10">
        <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col items-center justify-center py-16 text-center sm:py-20 lg:py-24">
          {/* Top badges */}
          <motion.div
            {...stagger(0.1)}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/80 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#F5661F]" />
              A Historic Milestone
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#4BAE4F]/35 bg-[#4BAE4F]/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#90E08F] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4BAE4F]" />
              First Graduation Ceremony
            </div>
          </motion.div>

          {/* Sub label */}
          <motion.p
            {...stagger(0.2)}
            className="mt-6 text-[11px] font-medium uppercase tracking-[0.32em] text-[#F7D7BE]/70 sm:text-xs"
          >
            ECSACOG · East, Central &amp; Southern Africa · 2026
          </motion.p>

          {/* Main title */}
          <motion.h1
            {...stagger(0.3)}
            className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl lg:text-[72px]"
          >
            ECSACOG First Graduation Ceremony
            <span className="mt-2 block font-serif italic text-[#F8D8B8]">
              &amp; Scientific Conference
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            {...stagger(0.45)}
            className="mt-6 max-w-3xl text-base leading-8 text-white/70 sm:text-lg"
          >
            A landmark celebration of academic achievement, professional
            excellence, and scientific collaboration in Obstetrics &amp;
            Gynaecology — bringing together graduates, specialists, and leaders
            from across East, Central, and Southern Africa.
          </motion.p>

          {/* Event cards */}
          <motion.div
            {...stagger(0.58)}
            className="mt-10 grid w-full max-w-5xl grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {EVENT_CARDS.map((card) => (
              <div
                key={card.label}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-5 text-left backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-white/[0.08]"
              >
                <span
                  className="absolute inset-y-0 left-0 w-[3px]"
                  style={{ backgroundColor: card.accent }}
                />

                <p
                  className="mb-2 pl-2 text-[10px] font-semibold uppercase tracking-[0.24em]"
                  style={{ color: card.accent }}
                >
                  {card.label}
                </p>

                <p className="pl-2 font-serif text-[18px] font-semibold leading-tight text-white">
                  {card.date}
                </p>

                <p className="mt-1 pl-2 text-[11px] tracking-wide text-white/55">
                  {card.detail}
                </p>
              </div>
            ))}
          </motion.div>

          {/* CTA row */}
          <motion.div
            {...stagger(0.72)}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap"
          >
            <a
              href="#registration"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F5661F] px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-white shadow-[0_14px_34px_rgba(245,102,31,0.30)] transition-all duration-300 hover:bg-[#D95516] hover:shadow-[0_18px_42px_rgba(245,102,31,0.38)] active:scale-[0.98]"
            >
              Register Interest
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>

            <a
              href="#program"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-white backdrop-blur-md transition-all duration-300 hover:bg-white/18 active:scale-[0.98]"
            >
              View Programme
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-2 py-3 text-sm font-medium tracking-[0.08em] text-[#F8D8B8]/85 underline decoration-[#F5661F]/40 underline-offset-4 transition-colors duration-300 hover:text-white hover:decoration-[#F5661F]"
            >
              Contact Organizers
            </a>
          </motion.div>
        </div>
      </Container>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.05, ease: "easeOut" }}
        className="absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 md:flex"
      >
        <span className="text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}