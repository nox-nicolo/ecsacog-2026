"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

/* ─── Data ───────────────────────────────────────────────── */
const themes = [
  {
    number: "",
    title: "Maternal Health & Safe Motherhood",
    description:
      "Strategies, innovations, and systems that strengthen maternal care and improve outcomes for women and newborns across the region.",
    accent: "#F5661F",
    featured: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402C1 3.604 3.68 2 6.5 2c1.876 0 3.63.807 5.5 2.8C13.87 2.807 15.624 2 17.5 2 20.32 2 23 3.604 23 7.191c0 4.105-5.37 8.863-11 14.402z" />
      </svg>
    ),
  },
  {
    number: "",
    title: "Minimally Invasive Surgery",
    description:
      "Evolving surgical techniques, clinical practice improvements, and skills development in modern Obstetrics and Gynaecology.",
    accent: "#A15A2A",
    featured: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    number: "",
    title: "Gynaecological Oncology",
    description:
      "Prevention, diagnosis, treatment, and multidisciplinary approaches to gynaecological cancers in African health systems.",
    accent: "#4BAE4F",
    featured: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    number: "",
    title: "Reproductive Medicine & Fertility",
    description:
      "Current perspectives in fertility care, reproductive endocrinology, assisted reproduction, and patient-centred practice.",
    accent: "#F5661F",
    featured: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    number: "",
    title: "Training & Education in Africa",
    description:
      "Postgraduate training, supervision, accreditation, and the future of specialist education in Obstetrics and Gynaecology.",
    accent: "#A15A2A",
    featured: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    number: "",
    title: "Digital Health & Innovation",
    description:
      "How technology, data, and innovation can strengthen care delivery, education, research, and collaboration across the region.",
    accent: "#4BAE4F",
    featured: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
];

/* ─── Animation ──────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.75, delay, ease: "easeOut" as const },
});

/* ─── Featured Card ──────────────────────────────────────── */
function FeaturedCard({
  theme,
  delay,
}: {
  theme: (typeof themes)[0];
  delay: number;
}) {
  return (
    <motion.div
      {...fadeUp(delay)}
      className="group relative col-span-1 overflow-hidden rounded-2xl bg-[#1C0A02] p-8 shadow-[0_20px_60px_rgba(28,10,2,0.20)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(28,10,2,0.28)] sm:p-10 lg:col-span-2"
    >
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-2/3 opacity-20 transition-opacity duration-500 group-hover:opacity-30"
        style={{
          background: `radial-gradient(ellipse at left top, ${theme.accent}80 0%, transparent 65%)`,
        }}
      />

      <span className="pointer-events-none absolute right-6 top-2 select-none font-serif text-[140px] font-bold leading-none tracking-tight text-white/[0.04]">
        {theme.number}
      </span>

      <div className="relative flex h-full flex-col justify-between gap-8 lg:flex-row lg:items-center">
        <div className="lg:max-w-[55%]">
          <div
            className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-110"
            style={{ background: `${theme.accent}22`, color: theme.accent }}
          >
            <span className="h-6 w-6">{theme.icon}</span>
          </div>

          <div
            className="mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em]"
            style={{
              color: theme.accent,
              background: `${theme.accent}20`,
              border: `1px solid ${theme.accent}35`,
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: theme.accent }}
            />
            Featured Theme
          </div>

          <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {theme.title}
          </h3>
          <p className="mt-4 text-base leading-[1.85] text-white/60">
            {theme.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-row gap-4 lg:flex-col lg:gap-5">
          {[
            { value: "26 Aug", label: "Ceremony Day" },
            { value: "27–28", label: "Conference Days" },
            { value: "EAC+", label: "Region Covered" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/8 bg-white/[0.05] px-5 py-4 text-center backdrop-blur-sm"
            >
              <p className="font-serif text-2xl font-semibold text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-700 group-hover:w-full"
        style={{ background: `linear-gradient(90deg, ${theme.accent}, transparent)` }}
      />
    </motion.div>
  );
}

/* ─── Standard Card ──────────────────────────────────────── */
function ThemeCard({
  theme,
  delay,
}: {
  theme: (typeof themes)[0];
  delay: number;
}) {
  return (
    <motion.div
      {...fadeUp(delay)}
      className="group relative overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-white/80 p-7 shadow-[0_12px_36px_rgba(74,34,0,0.05)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_56px_rgba(74,34,0,0.10)] sm:p-8"
      style={{ "--accent": theme.accent } as CSSProperties}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `${theme.accent}06` }}
      />

      <span className="pointer-events-none absolute right-4 top-2 select-none font-serif text-[80px] font-bold leading-none text-[#4A2200]/[0.045]">
        {theme.number}
      </span>

      <div className="relative">
        <div
          className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-500 group-hover:scale-110"
          style={{
            background: `${theme.accent}14`,
            color: theme.accent,
          }}
        >
          <span className="h-5 w-5">{theme.icon}</span>
        </div>

        <div
          className="mb-4 h-[2px] w-10 rounded-full transition-all duration-500 group-hover:w-16"
          style={{ backgroundColor: theme.accent }}
        />

        <p
          className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em]"
          style={{ color: theme.accent }}
        >
          Theme {theme.number}
        </p>

        <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em] text-[#2C1100] sm:text-2xl">
          {theme.title}
        </h3>

        <p className="mt-3.5 text-[14px] leading-[1.85] text-[#6E4A2F]">
          {theme.description}
        </p>
      </div>
    </motion.div>
  );
}

/* ─── Component ──────────────────────────────────────────── */
export default function ThemesSection() {
  const [featured, ...rest] = themes;

  return (
    <section
      id="themes"
      className="relative overflow-hidden bg-[#F8F4EE] py-28 sm:py-32 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-[#F5661F]/6 blur-[90px]" />
        <div className="absolute -right-16 top-24 h-72 w-72 rounded-full bg-[#4BAE4F]/5 blur-[90px]" />
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#F8D8B8]/18 blur-[110px]" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(74,34,0,0.05) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          opacity: 0.14,
        }}
      />

      <Container className="relative z-10">
        <motion.div {...fadeUp(0.05)} className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4A2200]/10 bg-white/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A15A2A]">
            <span className="h-2 w-2 rounded-full bg-[#F5661F]" />
            Scientific Themes
          </div>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#2C1100] sm:text-5xl lg:text-[56px]">
            Themes Shaping the
            <span className="mt-1 block font-serif italic text-[#F5661F]">
              Scientific Conversation
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.9] text-[#6E4A2F] sm:text-sm">
            Six tracks reflecting both current priorities and future directions
            in Obstetrics and Gynaecology — from clinical excellence and
            training to innovation and regional collaboration.
          </p>
        </motion.div>

        <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        <div className="grid auto-rows-auto grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          <FeaturedCard theme={featured} delay={0.1} />
          {rest.map((theme, i) => (
            <ThemeCard
              key={theme.number}
              theme={theme}
              delay={0.14 + i * 0.05}
            />
          ))}
        </div>

        {/* <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        <motion.div
          {...fadeUp(0.44)}
          className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-[#F8F4EE]/80 px-8 py-6 shadow-[0_8px_24px_rgba(74,34,0,0.04)]"
        >
          <div className="flex items-start gap-4">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5661F]/12">
              <svg
                className="h-4 w-4 text-[#F5661F]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A15A2A]">
                Themes Note
              </p>
              <p className="mt-2 text-sm leading-[1.85] text-[#6E4A2F]">
                Final scientific tracks, paper sessions, and speaker allocations
                may be refined as the programme develops, while remaining
                aligned with the core themes of the conference.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          {...fadeUp(0.5)}
          className="mt-10 flex flex-col items-center gap-5 rounded-2xl border border-[#4A2200]/10 bg-gradient-to-r from-[#2C1100] to-[#4A2200] px-8 py-10 text-center shadow-[0_20px_60px_rgba(44,17,0,0.18)] sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F8D8B8]/55">
              Joint ZSOG &amp; ECSACOG Scientific Conference
            </p>
            <p className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
              Register to be part of the scientific exchange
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