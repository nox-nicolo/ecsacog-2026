"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

/* ─── Data ───────────────────────────────────────────────── */

const stats = [
  {
    value: "1st",
    label: "Historic Graduation",
    description: "First-ever ECSACOG Graduation Ceremony",
    accent: "#F5661F",
    featured: true,
  },
  {
    value: "12",
    label: "Member Countries",
    description: "Representation across ECSACOG member states",
    accent: "#4BAE4F",
    featured: false,
  },
  {
    value: "500+",
    label: "Regional Fellows",
    description: "A growing community of specialists",
    accent: "#A15A2A",
    featured: false,
  },
  {
    value: "2026",
    label: "Graduation Class",
    description: "A defining year for ECSACOG specialist training",
    accent: "#F5661F",
    featured: false,
  },
];

const countries = [
  "Eswatini",
  "Ethiopia",
  "Lesotho",
  "Kenya",
  "Malawi",
  "Mozambique",
  "Tanzania",
  "Zambia",
  "Zimbabwe",
  "Rwanda",
  "South Sudan",
  "Uganda",
];

/* ─── Animation ──────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.75, delay, ease: "easeOut" as const },
});

/* ─── Featured Stat ──────────────────────────────────────── */
function FeaturedStat({ stat }: { stat: (typeof stats)[0] }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-[#1C0A02] p-8 shadow-[0_20px_60px_rgba(28,10,2,0.22)] sm:p-10">
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-full opacity-15"
        style={{
          background: `radial-gradient(ellipse at 20% 50%, ${stat.accent}90 0%, transparent 60%)`,
        }}
      />

      <span className="pointer-events-none absolute right-4 top-0 select-none font-serif text-[120px] font-bold leading-none tracking-tight text-white/[0.04]">
        {stat.value}
      </span>

      <div className="relative flex h-full flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div>
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em]"
            style={{
              color: stat.accent,
              background: `${stat.accent}22`,
              border: `1px solid ${stat.accent}38`,
            }}
          >
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full"
              style={{ background: stat.accent }}
            />
            {stat.label}
          </div>

          <p className="font-serif text-7xl font-bold leading-none tracking-[-0.04em] text-white sm:text-8xl lg:text-9xl">
            {stat.value}
          </p>
        </div>

        <div className="max-w-xs">
          <p className="text-xl font-semibold leading-snug text-white/90 sm:text-2xl">
            {stat.description}
          </p>
          <p className="mt-3 text-[14px] leading-[1.85] text-white/50">
            ECSACOG’s inaugural graduation marks a pivotal chapter in specialist
            training and women’s health across East, Central, and Southern Africa.
          </p>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-700 group-hover:w-full"
        style={{ background: `linear-gradient(90deg, ${stat.accent}, transparent)` }}
      />
    </div>
  );
}

/* ─── Supporting Stat ────────────────────────────────────── */
function StatCard({ stat, delay }: { stat: (typeof stats)[0]; delay: number }) {
  return (
    <motion.div
      {...fadeUp(delay)}
      className="group relative overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-white/80 p-7 shadow-[0_12px_36px_rgba(74,34,0,0.05)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_56px_rgba(74,34,0,0.09)]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `${stat.accent}05` }}
      />

      <div className="relative">
        <div
          className="mb-5 h-[2px] w-10 rounded-full bg-[var(--ac)] transition-all duration-500 group-hover:w-16"
          style={{ "--ac": stat.accent } as CSSProperties}
        />

        <p
          className="text-[10px] font-semibold uppercase tracking-[0.24em]"
          style={{ color: stat.accent }}
        >
          {stat.label}
        </p>

        <p className="mt-2 font-serif text-5xl font-bold leading-none tracking-[-0.04em] text-[#2C1100] sm:text-6xl">
          {stat.value}
        </p>

        <p className="mt-4 text-[13px] leading-[1.8] text-[#6E4A2F]">
          {stat.description}
        </p>
      </div>
    </motion.div>
  );
}

/* ─── Graduands TBA Panel ────────────────────────────────── */
function GraduandsTBAPanel({ delay }: { delay: number }) {
  const fakeRows = Array.from({ length: 6 });

  return (
    <motion.div
      {...fadeUp(delay)}
      className="relative overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-[#FFFDF9] shadow-[0_16px_50px_rgba(74,34,0,0.07)]"
    >
      <div className="flex items-center justify-between border-b border-[#4A2200]/8 px-7 py-5">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5661F]/12">
            <svg
              className="h-4 w-4 text-[#F5661F]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
              />
            </svg>
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A15A2A]">
              Graduating Cohort
            </p>
            <p className="text-sm font-semibold text-[#2C1100]">Class of 2026</p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#4A2200]/12 bg-[#F8F4EE] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A15A2A]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F5661F]" />
          To Be Announced
        </div>
      </div>

      <div className="relative px-7 py-6">
        <div className="space-y-3">
          {fakeRows.map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-xl border border-[#4A2200]/6 bg-[#F8F4EE]/60 p-4"
            >
              <div className="h-10 w-10 shrink-0 rounded-full bg-[#4A2200]/8" />
              <div className="flex-1">
                <div
                  className="h-3 rounded-full bg-[#4A2200]/10"
                  style={{ width: `${55 + (i % 3) * 15}%` }}
                />
                <div className="mt-2 h-2 w-24 rounded-full bg-[#4A2200]/6" />
              </div>
              <div className="h-6 w-16 shrink-0 rounded-full bg-[#4A2200]/8" />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-b-2xl bg-gradient-to-b from-transparent via-[#FFFDF9]/80 to-[#FFFDF9]">
          <div className="mt-12 flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#4A2200]/12 bg-white shadow-[0_8px_24px_rgba(74,34,0,0.08)]">
              <svg
                className="h-6 w-6 text-[#A15A2A]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
            </div>
            <p className="mt-4 text-base font-semibold text-[#2C1100]">
              Graduand profiles will be published
            </p>
            <p className="mt-1.5 max-w-xs text-[13px] leading-[1.8] text-[#6E4A2F]/80">
              Following the ceremony on 26 August 2026, the full list of
              graduating fellows and their profiles will be shared here.
            </p>

            <a
              href="#registration"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F5661F] px-6 py-2.5 text-[12px] font-semibold tracking-[0.1em] text-white shadow-[0_8px_24px_rgba(245,102,31,0.28)] transition-all duration-300 hover:bg-[#D95516] active:scale-[0.98]"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
                />
              </svg>
              Notify me when published
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Member Countries Strip ─────────────────────────────── */
function CountryStrip({ delay }: { delay: number }) {
  return (
    <motion.div
      {...fadeUp(delay)}
      className="overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-white/80 px-7 py-6 shadow-[0_12px_36px_rgba(74,34,0,0.05)]"
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#A15A2A]">
            Member Countries
          </p>
          <p className="mt-1 text-lg font-semibold text-[#2C1100]">
            Represented across the region
          </p>
        </div>
        <span className="font-serif text-3xl font-bold text-[#F5661F]">12</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {countries.map((country, i) => (
          <span
            key={country}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#4A2200]/10 bg-[#F8F4EE] px-3.5 py-1.5 text-[11px] font-medium text-[#5C3A1E] transition-all duration-300 hover:border-[#F5661F]/30 hover:bg-[#FFF0E8]"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                background:
                  i % 3 === 0 ? "#F5661F" : i % 3 === 1 ? "#4BAE4F" : "#A15A2A",
              }}
            />
            {country}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Component ──────────────────────────────────────────── */
export default function GraduandsSection() {
  const [featuredStat, ...otherStats] = stats;

  return (
    <section
      id="graduands"
      className="relative overflow-hidden bg-[#F8F4EE] py-28 sm:py-32 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-[#F5661F]/6 blur-[90px]" />
        <div className="absolute -right-16 top-28 h-72 w-72 rounded-full bg-[#4BAE4F]/5 blur-[90px]" />
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#F8D8B8]/16 blur-[110px]" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(74,34,0,0.05) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          opacity: 0.12,
        }}
      />

      <Container className="relative z-10">
        <motion.div {...fadeUp(0.05)} className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4A2200]/10 bg-white/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A15A2A]">
            <span className="h-2 w-2 rounded-full bg-[#F5661F]" />
            Graduands &amp; Recognition
          </div>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#2C1100] sm:text-5xl lg:text-[56px]">
            Honouring the
            <span className="mt-1 block font-serif italic text-[#F5661F]">
              Inaugural Graduating Class
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.9] text-[#6E4A2F] sm:text-sm">
            A proud and historic moment — celebrating the first cohort of
            ECSACOG fellows whose achievement reflects excellence, commitment,
            and regional progress in Obstetrics and Gynaecology.
          </p>
        </motion.div>

        <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        <motion.div {...fadeUp(0.1)}>
          <FeaturedStat stat={featuredStat} />
        </motion.div>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {otherStats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} delay={0.14 + i * 0.05} />
          ))}
        </div>

        <div className="my-16 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <GraduandsTBAPanel delay={0.22} />

          <div className="flex flex-col gap-5">
            <CountryStrip delay={0.26} />

            <motion.div
              {...fadeUp(0.3)}
              className="relative overflow-hidden rounded-2xl bg-[#1C0A02] px-7 py-7"
            >
              <div
                className="pointer-events-none absolute left-0 top-0 h-full w-2/3 opacity-15"
                style={{
                  background:
                    "radial-gradient(ellipse at left top, #F5661F80 0%, transparent 65%)",
                }}
              />
              <p className="relative font-serif text-lg italic leading-[1.8] text-white/70">
                &quot;A defining milestone in specialist training — and a shared
                commitment to transforming women&apos;s health across our
                region.&quot;
              </p>
              <div className="relative mt-5 flex items-center gap-3">
                <div className="h-px w-8 bg-[#F5661F]/50" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F8D8B8]/50">
                  ECSACOG College
                </p>
              </div>
              <div
                className="absolute bottom-0 left-0 h-[2px] w-full opacity-30"
                style={{ background: "linear-gradient(90deg, #F5661F, transparent)" }}
              />
            </motion.div>
          </div>
        </div>

        {/* <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        <motion.div
          {...fadeUp(0.38)}
          className="flex flex-col items-center gap-5 rounded-2xl border border-[#4A2200]/10 bg-gradient-to-r from-[#2C1100] to-[#4A2200] px-8 py-10 text-center shadow-[0_20px_60px_rgba(44,17,0,0.18)] sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F8D8B8]/55">
              Fellows · Member Countries · Class of 2026
            </p>
            <p className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
              Celebrate the inaugural graduating class
            </p>
          </div>
          <a
            href="#registration"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#F5661F] px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-white shadow-[0_10px_30px_rgba(245,102,31,0.30)] transition-all duration-300 hover:bg-[#D95516] hover:shadow-[0_14px_40px_rgba(245,102,31,0.40)] active:scale-[0.98]"
          >
            Register Interest
            <svg
              className="h-4 w-4"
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
        </motion.div> */}
      </Container>
    </section>
  );
}