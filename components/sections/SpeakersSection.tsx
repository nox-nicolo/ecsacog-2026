"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

/* ─── Data ───────────────────────────────────────────────── */

// Role → visual config
const ROLE_CONFIG: Record<string, { label: string; color: string; bg: string; border: string }> = {
  keynote:  { label: "Keynote Speaker", color: "#F5661F", bg: "#F5661F18", border: "#F5661F30" },
  lecturer: { label: "Guest Lecturer",  color: "#A15A2A", bg: "#A15A2A18", border: "#A15A2A30" },
  workshop: { label: "Workshop Lead",   color: "#4BAE4F", bg: "#4BAE4F18", border: "#4BAE4F30" },
  panelist: { label: "Panelist",        color: "#A15A2A", bg: "#A15A2A18", border: "#A15A2A30" },
};

const speakers = [
  {
    name: "Dr. Jane Doe",
    roleKey: "keynote",
    specialty: "Maternal-Fetal Medicine",
    description:
      "A respected voice in maternal and fetal health, contributing to clinical leadership, specialist education, and improved outcomes for women and newborns across the region.",
    accent: "#F5661F",
    featured: true,
    photo: null, // e.g. "/speakers/jane-doe.jpg" when available
  },
  {
    name: "Prof. John Smith",
    roleKey: "lecturer",
    specialty: "Gynaecologic Oncology",
    description:
      "Bringing expertise in oncology practice, surgical decision-making, and multidisciplinary approaches in women's health.",
    accent: "#A15A2A",
    featured: false,
    photo: null,
  },
  {
    name: "Dr. Amina Hassan",
    roleKey: "workshop",
    specialty: "Reproductive Medicine",
    description:
      "Focused on fertility care, reproductive endocrinology, and patient-centred innovation in specialist practice.",
    accent: "#4BAE4F",
    featured: false,
    photo: null,
  },
  {
    name: "Prof. David Osei",
    roleKey: "panelist",
    specialty: "Minimally Invasive Surgery",
    description:
      "Advancing surgical education, clinical excellence, and practical skills development in modern Obstetrics and Gynaecology.",
    accent: "#F5661F",
    featured: false,
    photo: null,
  },
];

/* ─── Animation ──────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/* ─── Avatar ─────────────────────────────────────────────── */
// Accepts a real photo path or null — falls back to a clean placeholder
function Avatar({
  name,
  accent,
  photo,
  size = "md",
}: {
  name: string;
  accent: string;
  photo: string | null;
  size?: "md" | "lg";
}) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const dim = size === "lg" ? "h-28 w-28 text-2xl" : "h-20 w-20 text-lg";

  return (
    <div
      className={[
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full transition-transform duration-500 group-hover:scale-105",
        dim,
      ].join(" ")}
      style={{
        border: `2px solid ${accent}30`,
        boxShadow: `0 10px 32px ${accent}22`,
      }}
    >
      {photo ? (
        /* ── Real profile photo ── */
        <Image
          src={photo}
          alt={name}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 80px, 112px"
        />
      ) : (
        /* ── Placeholder — silhouette + dashed ring ── */
        <div
          className="flex h-full w-full flex-col items-center justify-end overflow-hidden"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${accent}50, ${accent}16 70%)`,
          }}
        >
          {/* Body silhouette SVG */}
          <svg
            viewBox="0 0 80 90"
            fill="none"
            className="w-full translate-y-1 opacity-60"
            aria-hidden="true"
          >
            {/* Head */}
            <circle cx="40" cy="26" r="14" fill="white" fillOpacity="0.55" />
            {/* Shoulders / body */}
            <path
              d="M8 90 C8 65 20 55 40 55 C60 55 72 65 72 90Z"
              fill="white"
              fillOpacity="0.45"
            />
          </svg>
        </div>
      )}

      {/* Inner glow ring — always present */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{ boxShadow: `0 0 0 1px ${accent}28 inset` }}
      />

      {/* "Photo coming" badge — only on placeholder */}
      {!photo && (
        <div
          className="absolute bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[7px] font-semibold uppercase tracking-[0.18em] text-white/70"
          style={{ background: `${accent}55` }}
        >
          Photo TBC
        </div>
      )}
    </div>
  );
}

/* ─── Role Badge ─────────────────────────────────────────── */
function RoleBadge({ roleKey, pulseDot = false }: { roleKey: string; pulseDot?: boolean }) {
  const cfg = ROLE_CONFIG[roleKey] ?? ROLE_CONFIG.panelist;
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em]"
      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}
    >
      <span
        className={["h-1.5 w-1.5 rounded-full", pulseDot ? "animate-pulse" : ""].join(" ")}
        style={{ background: cfg.color }}
      />
      {cfg.label}
    </span>
  );
}

/* ─── Specialty Pill ─────────────────────────────────────── */
function SpecialtyPill({ label, light = false }: { label: string; light?: boolean }) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-md px-3 py-1 text-[11px] font-medium tracking-wide",
        light
          ? "border border-white/15 bg-white/10 text-white/70"
          : "border border-[#4A2200]/10 bg-[#F8F4EE] text-[#6E4A2F]",
      ].join(" ")}
    >
      {label}
    </span>
  );
}

/* ─── Featured Speaker Card ──────────────────────────────── */
function FeaturedSpeakerCard({ speaker }: { speaker: (typeof speakers)[0] }) {
  return (
    <motion.div
      {...fadeUp(0.1)}
      className="group relative overflow-hidden rounded-2xl bg-[#1C0A02] px-8 py-10 shadow-[0_24px_70px_rgba(28,10,2,0.22)] sm:px-10 sm:py-12"
    >
      {/* Glow */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-2/3 opacity-20 transition-opacity duration-500 group-hover:opacity-30"
        style={{
          background: `radial-gradient(ellipse at left center, ${speaker.accent}80 0%, transparent 70%)`,
        }}
      />

      {/* Watermark */}
      <span className="pointer-events-none absolute right-6 top-2 select-none font-serif text-[130px] font-bold leading-none tracking-tight text-white/[0.04]">
        01
      </span>

      <div className="relative grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center">
        {/* Left col — avatar + badge */}
        <div className="flex flex-col items-center gap-5 lg:items-start">
          <Avatar name={speaker.name} accent={speaker.accent} photo={speaker.photo} size="lg" />
          <RoleBadge roleKey={speaker.roleKey} pulseDot />
        </div>

        {/* Right col — details */}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/35">
            Featured Speaker
          </p>
          <h3 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
            {speaker.name}
          </h3>
          <div className="mt-3">
            <SpecialtyPill label={speaker.specialty} light />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.9] text-white/60">
            {speaker.description}
          </p>
        </div>
      </div>

      {/* Bottom sweep line */}
      <div
        className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-700 group-hover:w-full"
        style={{ background: `linear-gradient(90deg, ${speaker.accent}, transparent)` }}
      />
    </motion.div>
  );
}

/* ─── Supporting Speaker Card ────────────────────────────── */
function SpeakerCard({
  speaker,
  index,
  delay,
}: {
  speaker: (typeof speakers)[0];
  index: number;
  delay: number;
}) {
  return (
    <motion.div
      {...fadeUp(delay)}
      className="group relative overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-[#FFFDF9] p-7 shadow-[0_12px_36px_rgba(74,34,0,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(74,34,0,0.09)] sm:p-8"
    >
      {/* Hover tint */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `${speaker.accent}05` }}
      />

      {/* Watermark */}
      <span className="pointer-events-none absolute right-4 top-1 select-none font-serif text-[82px] font-bold leading-none text-[#4A2200]/[0.04]">
        {String(index + 2).padStart(2, "0")}
      </span>

      <div className="relative">
        {/* Accent bar — fixed width, JS-free hover via CSS custom prop */}
        <div
          className="mb-5 h-[2px] w-10 rounded-full bg-[var(--accent)] transition-all duration-500 group-hover:w-16"
          style={{ "--accent": speaker.accent } as React.CSSProperties}
        />

        {/* Avatar row */}
        <div className="flex items-start gap-4">
          <Avatar name={speaker.name} accent={speaker.accent} photo={speaker.photo} />
          <div className="min-w-0 pt-1">
            <RoleBadge roleKey={speaker.roleKey} />
            <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em] text-[#2C1100]">
              {speaker.name}
            </h3>
            <div className="mt-2">
              <SpecialtyPill label={speaker.specialty} />
            </div>
          </div>
        </div>

        <p className="mt-5 text-[14px] leading-[1.85] text-[#6E4A2F]">
          {speaker.description}
        </p>
      </div>
    </motion.div>
  );
}

/* ─── TBA Teaser Strip ───────────────────────────────────── */
function TBAStrip({ delay }: { delay: number }) {
  return (
    <motion.div
      {...fadeUp(delay)}
      className="flex flex-col items-center gap-6 overflow-hidden rounded-2xl border border-dashed border-[#4A2200]/15 bg-[#FFFDF9]/60 px-8 py-7 sm:flex-row sm:justify-between"
    >
      <div className="flex items-center gap-4">
        {/* Placeholder avatars */}
        <div className="flex -space-x-3">
          {["#F5661F", "#4BAE4F", "#A15A2A"].map((c, i) => (
            <div
              key={i}
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FFFDF9] text-white/60"
              style={{ background: `${c}25`, color: c }}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
          ))}
          {/* +N bubble */}
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FFFDF9] bg-[#F8F4EE] text-[10px] font-bold text-[#A15A2A]">
            +12
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-[#2C1100]">More speakers to be announced</p>
          <p className="mt-0.5 text-[12px] text-[#6E4A2F]/70">
            Additional keynotes, moderators &amp; invited guests being confirmed
          </p>
        </div>
      </div>

      <a
        href="#registration"
        className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#F5661F]/30 bg-[#F5661F]/8 px-5 py-2.5 text-[12px] font-semibold tracking-wide text-[#F5661F] transition-all duration-300 hover:bg-[#F5661F]/15"
      >
        Get notified
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      </a>
    </motion.div>
  );
}

/* ─── Component ──────────────────────────────────────────── */
export default function SpeakersSection() {
  const featured = speakers.find((s) => s.featured)!;
  const others = speakers.filter((s) => !s.featured);

  return (
    <section
      id="speakers"
      className="relative overflow-hidden bg-white py-28 sm:py-32 lg:py-36"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-[#F5661F]/5 blur-[90px]" />
        <div className="absolute -right-16 top-28 h-72 w-72 rounded-full bg-[#4BAE4F]/5 blur-[90px]" />
        <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#F8D8B8]/14 blur-[100px]" />
      </div>

      {/* Dot grid */}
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

        {/* ══ Section header ══════════════════════════════════ */}
        <motion.div {...fadeUp(0.05)} className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4A2200]/10 bg-[#F8F4EE] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A15A2A]">
            <span className="h-2 w-2 rounded-full bg-[#F5661F]" />
            Speakers &amp; Guests
          </div>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#2C1100] sm:text-5xl lg:text-[56px]">
            Voices Leading the
            <span className="mt-1 block font-serif italic text-[#F5661F]">
              Scientific Exchange
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.9] text-[#6E4A2F] sm:text-sm">
            A distinguished group of keynote speakers, lecturers, and invited
            experts contributing to conversations shaping women's health,
            specialist training, and regional collaboration.
          </p>
        </motion.div>

        {/* ── Divider ── */}
        <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        {/* ══ Featured speaker ════════════════════════════════ */}
        <FeaturedSpeakerCard speaker={featured} />

        {/* ══ Supporting speakers ═════════════════════════════ */}
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {others.map((speaker, i) => (
            <SpeakerCard
              key={speaker.name}
              speaker={speaker}
              index={i}
              delay={0.14 + i * 0.06}
            />
          ))}
        </div>

        {/* ══ TBA teaser strip ════════════════════════════════ */}
        <div className="mt-5">
          <TBAStrip delay={0.32} />
        </div>

        {/* ── Divider ── */}
        {/* <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div> */}

        {/* ══ Disclaimer note ══════════════════════════════════ */}
        {/* <motion.div
          {...fadeUp(0.38)}
          className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-[#F8F4EE]/80 px-8 py-6 shadow-[0_8px_24px_rgba(74,34,0,0.04)]"
        >
          <div className="flex items-start gap-4">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5661F]/12">
              <svg className="h-4 w-4 text-[#F5661F]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A15A2A]">
                Speaker Announcements
              </p>
              <p className="mt-2 text-sm leading-[1.85] text-[#6E4A2F]">
                The speaker list will continue to be updated as confirmations are
                finalised. Additional guest speakers, moderators, and invited
                dignitaries may be added closer to the event.
              </p>
            </div>
          </div>
        </motion.div> */}

        {/* ══ Bottom CTA ══════════════════════════════════════ */}
        {/* <motion.div
          {...fadeUp(0.44)}
          className="mt-10 flex flex-col items-center gap-5 rounded-2xl border border-[#4A2200]/10 bg-gradient-to-r from-[#2C1100] to-[#4A2200] px-8 py-10 text-center shadow-[0_20px_60px_rgba(44,17,0,0.18)] sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F8D8B8]/55">
              Keynotes · Lectures · Panel Conversations
            </p>
            <p className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
              Join leading voices in women's health
            </p>
          </div>
          <a
            href="#registration"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#F5661F] px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-white shadow-[0_10px_30px_rgba(245,102,31,0.30)] transition-all duration-300 hover:bg-[#D95516] hover:shadow-[0_14px_40px_rgba(245,102,31,0.40)] active:scale-[0.98]"
          >
            Register Interest
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div> */}

      </Container>
    </section>
  );
}
