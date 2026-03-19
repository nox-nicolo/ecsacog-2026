"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

/* ─── Data ───────────────────────────────────────────────── */

const allPartners = [
  // ── Tier 1 — Host
  {
    name: "ECSACOG",
    fullName: "East, Central & Southern Africa\nCollege of Obs & Gyn",
    type: "Host Institution",
    accent: "#F5661F",
    logo: "/ecsacog-logo.png",   // ← real logo
    isHost: true,
  },
  // ── Tier 2 — Official
  {
    name: "ECSA-HC",
    fullName: "East Central and Southern Africa Health Community",
    type: "Official Partner",
    accent: "#4BAE4F",
    logo: "/ecsahc.png",            // ← real logo
    isHost: false,
  },
  {
    name: "ZSOG",
    fullName: "Zimbabwe Society of\nObstetricians & Gynaecologists",
    type: "Official Co-Host",
    accent: "#4BAE4F",
    logo: "/zsog.png",            // ← real logo
    isHost: false,
  },
  {
    name: "Ministry of Health",
    fullName: "Ministry of Health\nZimbabwe",
    type: "Official Partner",
    accent: "#A15A2A",
    logo: "/ministry.png",                   // ← placeholder
    isHost: false,
  },
  // ── Tier 3 — Supporting / Sponsors
  {
    name: "Gold Sponsor",
    fullName: "Partner name\nto be confirmed",
    type: "Partner",
    accent: "#F5661F",
    logo: null,
    isHost: false,
  },
  {
    name: "Silver Sponsor",
    fullName: "Partner name\nto be confirmed",
    type: "Partner",
    accent: "#A15A2A",
    logo: null,
    isHost: false,
  },
  {
    name: "Bronze Sponsor",
    fullName: "Partner name\nto be confirmed",
    type: "Partner",
    accent: "#A15A2A",
    logo: null,
    isHost: false,
  },
];

/* ─── Animation ──────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/* ─── Partner Item ───────────────────────────────────────── */
function PartnerItem({
  name,
  fullName,
  type,
  accent,
  logo,
  isHost,
}: (typeof allPartners)[0]) {
  const circleSize = isHost ? "h-54 w-54" : "h-48 w-48";
  const hasLogo    = !!logo;

  return (
    <div className="group flex shrink-0 flex-col items-center gap-3 text-center">

      {/* ── Logo circle ── */}
      <div
        className={[
          "relative flex items-center justify-center overflow-hidden rounded-full transition-all duration-500 group-hover:scale-105",
          circleSize,
          !hasLogo
            ? "border-2 border-dashed border-[#4A2200]/12 bg-[#F8F4EE]"
            : "border-2 shadow-[0_8px_28px_rgba(0,0,0,0.10)]",
        ].join(" ")}
        style={
          hasLogo
            ? { borderColor: `${accent}30`, boxShadow: `0 8px 28px ${accent}18` }
            : {}
        }
      >
        {hasLogo ? (
          /* Real logo */
          <Image
            src={logo!}
            alt={`${name} logo`}
            fill
            className="object-cover"
            sizes="(max-width: 100%) 100%, 100%"
          />
        ) : (
          /* Placeholder slot */
          <div className="flex flex-col items-center gap-1 px-2">
            <svg
              className="h-6 w-6 text-[#4A2200]/18"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.3}
            >
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#4A2200]/20">
              Logo
            </span>
          </div>
        )}

        {/* Host pulse ring */}
        {isHost && (
          <div
            className="pointer-events-none absolute -inset-2 rounded-full opacity-10 animate-[ping_3.5s_ease-in-out_infinite]"
            style={{ background: accent }}
          />
        )}
      </div>

      {/* ── Labels ── */}
      <div className="flex flex-col items-center gap-1">
        {/* Type badge */}
        <span
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.2em]"
          style={{
            color: accent,
            background: `${accent}14`,
            border: `1px solid ${accent}22`,
          }}
        >
          <span
            className={["h-1 w-1 rounded-full", !hasLogo ? "animate-pulse" : ""].join(" ")}
            style={{ background: accent }}
          />
          {type}
        </span>

        {/* Name */}
        <p
          className={[
            "mt-0.5 font-semibold leading-tight tracking-[-0.01em] text-[#2C1100]",
            isHost ? "text-sm" : "text-[13px]",
            !hasLogo && "opacity-35",
          ].join(" ")}
        >
          {hasLogo ? name : "TBC"}
        </p>

        {/* Full name — line breaks respected */}
        <p className="mt-0.5 max-w-[120px] whitespace-pre-line text-[10px] leading-[1.5] text-[#6E4A2F]/45">
          {fullName}
        </p>
      </div>
    </div>
  );
}

/* ─── Component ──────────────────────────────────────────── */
export default function PartnersSection() {
  return (
    <section
      id="partners"
      className="relative overflow-hidden bg-white py-28 sm:py-32 lg:py-36"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-[#F5661F]/5 blur-[90px]" />
        <div className="absolute -right-16 top-24 h-72 w-72 rounded-full bg-[#4BAE4F]/5 blur-[90px]" />
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#F8D8B8]/14 blur-[110px]" />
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
            Partners &amp; Sponsors
          </div>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#2C1100] sm:text-5xl lg:text-[56px]">
            Supported by
            <span className="mt-1 block font-serif italic text-[#F5661F]">
              Valued Partners
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.9] text-[#6E4A2F] sm:text-sm" >
            This milestone event is strengthened by the contribution of
            institutions, ministries, and organisations committed to advancing
            specialist training and women's health across the region.
          </p>
        </motion.div>

        {/* ── Divider ── */}
        <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        {/* ══ Horizontal scrolling partner row ════════════════ */}
        <motion.div {...fadeUp(0.08)}>
          <div className="relative">
            {/* Left fade edge */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white to-transparent" />
            {/* Right fade edge */}
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white to-transparent" />

            {/* Scroll track */}
            <div
              className="flex items-start gap-10 overflow-x-auto px-8 py-8"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {allPartners.map((partner, i) => (
                <div key={i} className="flex shrink-0 items-start gap-10">
                  <PartnerItem {...partner} />

                  {/* Tier divider — after host (i=0) and after official block (i=2) */}
                  {(i === 0 || i === 2) && (
                    <div className="mt-4 h-16 w-px shrink-0 self-center bg-gradient-to-b from-transparent via-[#4A2200]/12 to-transparent" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Swipe hint — mobile only */}
          <p className="mt-1 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A2200]/22 sm:hidden">
            Swipe to see all partners →
          </p>
        </motion.div>

      </Container>

      {/* Hide scrollbar — WebKit */}
      <style>{`
        .overflow-x-auto::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
}
