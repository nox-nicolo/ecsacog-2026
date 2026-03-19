"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Container from "@/components/ui/Container";

/* ─── Data ───────────────────────────────────────────────── */
const venueDetails = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: "Location",
    value: "Harare, Zimbabwe",
    sub: "Rainbow Towers Hotel",
    accent: "#F5661F",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    label: "Dates",
    value: "26 – 28 Aug 2026",
    sub: "Three landmark days",
    accent: "#4BAE4F",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    label: "Venue",
    value: "Rainbow Towers",
    sub: "Premier conference hotel",
    accent: "#A15A2A",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
      </svg>
    ),
    label: "Region",
    value: "East & Southern Africa",
    sub: "12 member countries",
    accent: "#F5661F",
  },
];

const venueFeatures = [
  {
    number: "01",
    title: "Ceremony Venue",
    body: "A grand ballroom setting befitting the historic occasion — formal, elegant, and designed to honour the moment.",
    accent: "#F5661F",
  },
  {
    number: "02",
    title: "Conference Facilities",
    body: "State-of-the-art meeting rooms, plenary halls, and breakout spaces for two days of scientific exchange.",
    accent: "#4BAE4F",
  },
  {
    number: "03",
    title: "Accommodation",
    body: "On-site guest rooms and suites available for delegates — full details shared with registered participants.",
    accent: "#A15A2A",
  },
];

/* ─── Animation ──────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/* ─── Detail Card ────────────────────────────────────────── */
function DetailCard({ item, delay }: { item: (typeof venueDetails)[0]; delay: number }) {
  return (
    <motion.div
      {...fadeUp(delay)}
      className="group flex items-start gap-4 rounded-2xl border border-[#4A2200]/10 bg-[#FFFDF9] p-5 shadow-[0_10px_30px_rgba(74,34,0,0.05)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(74,34,0,0.09)]"
    >
      {/* Icon box */}
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-110"
        style={{ background: `${item.accent}14`, color: item.accent }}
      >
        <span className="h-5 w-5">{item.icon}</span>
      </div>

      <div>
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.24em]"
          style={{ color: item.accent }}
        >
          {item.label}
        </p>
        <p className="mt-1 font-serif text-lg font-semibold leading-tight text-[#2C1100]">
          {item.value}
        </p>
        <p className="mt-0.5 text-[12px] text-[#6E4A2F]/70">{item.sub}</p>
      </div>
    </motion.div>
  );
}

/* ─── Feature Card ───────────────────────────────────────── */
function FeatureCard({ item, delay }: { item: (typeof venueFeatures)[0]; delay: number }) {
  return (
    <motion.div
      {...fadeUp(delay)}
      className="group relative overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-white/80 p-6 shadow-[0_10px_30px_rgba(74,34,0,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(74,34,0,0.09)]"
    >
      {/* Hover tint */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `${item.accent}05` }}
      />
      {/* Watermark */}
      <span className="pointer-events-none absolute right-4 top-1 select-none font-serif text-[72px] font-bold leading-none text-[#4A2200]/[0.04]">
        {item.number}
      </span>

      <div className="relative">
        <div
          className="mb-4 h-[2px] w-10 rounded-full bg-[var(--ac)] transition-all duration-500 group-hover:w-16"
          style={{ "--ac": item.accent } as React.CSSProperties}
        />
        <p
          className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em]"
          style={{ color: item.accent }}
        >
          {item.number}
        </p>
        <h4 className="text-lg font-semibold tracking-[-0.02em] text-[#2C1100]">
          {item.title}
        </h4>
        <p className="mt-3 text-[14px] leading-[1.85] text-[#6E4A2F]">{item.body}</p>
      </div>
    </motion.div>
  );
}

/* ─── Component ──────────────────────────────────────────── */
export default function VenueSection() {
  const stickyRef = useRef<HTMLDivElement>(null);

  // Track scroll through the tall 200vh wrapper
  const { scrollYProgress } = useScroll({
    target: stickyRef,
    offset: ["start start", "end end"],
  });

  // Image drifts up gently — parallax feel
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  // Image breathes slightly larger
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  // Overlay only darkens in the SECOND half — first half is fully bright
  const overlayOpacity = useTransform(scrollYProgress, [0.5, 0.9], [0, 0.60]);

  return (
    <section id="venue" className="relative bg-[#F8F4EE]">

      {/* ══ Tall scroll wrapper — gives the sticky image room to breathe ══
          200vh means the user scrolls a full viewport height while the
          image is completely visible before the card layer arrives.      */}
      <div ref={stickyRef} className="relative h-[200vh]">

        {/* Sticky image — stays pinned while you scroll through the 200vh wrapper */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">

          {/* Parallax + scale on the image itself */}
          <motion.div
            className="absolute inset-0"
            style={{ y: imageY, scale: imageScale }}
          >
            <Image
              src="/location.jpg"
              alt="Rainbow Towers Hotel, Harare, Zimbabwe"
              fill
              priority
              className="object-cover object-center"
            />
          </motion.div>

          {/* Base cinematic overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(170deg,rgba(14,5,1,0.10)_0%,rgba(18,7,1,0.30)_45%,rgba(18,7,1,0.75)_75%,rgba(14,5,1,0.92)_100%)]" />

          {/* Progressive darkening as the card approaches */}
          <motion.div
            className="absolute inset-0 bg-[#0E0501]"
            style={{ opacity: overlayOpacity }}
          />

          {/* Brand glows */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-[6%] top-[12%] h-72 w-72 rounded-full bg-[#F5661F]/18 blur-[80px]" />
            <div className="absolute right-[8%] top-[16%] h-56 w-56 rounded-full bg-[#F8D8B8]/10 blur-[70px]" />
          </div>

          {/* ── Details overlaid on the image — bottom anchored ── */}
          <div className="absolute inset-x-0 bottom-0 z-10 pb-14 sm:pb-16 lg:pb-20">
            <Container>
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Badge */}
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/85 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F5661F]" />
                  Official Venue · August 2026
                </div>

                {/* Hotel name — two lines, second faded for depth */}
                <h2 className="font-serif text-5xl font-semibold leading-[1.0] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
                  Rainbow Towers
                </h2>
                <h2 className="font-serif text-5xl font-semibold leading-[1.0] tracking-[-0.02em] text-white/45 sm:text-6xl lg:text-7xl">
                  Hotel &amp; Conference
                </h2>

                {/* Location line */}
                <p className="mt-5 flex items-center gap-2 text-[13px] font-medium text-[#F8D8B8]/80">
                  <svg className="h-4 w-4 shrink-0 text-[#F5661F]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  Harare, Zimbabwe
                </p>

                {/* Info pills */}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {["26 Aug — Graduation Ceremony", "27–28 Aug — Scientific Conference", "Harare, Zimbabwe"].map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/75 backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Scroll cue */}
                <div className="mt-10 flex items-center gap-3 text-white/35">
                  <div className="relative h-8 w-px overflow-hidden bg-white/15">
                    <div className="absolute top-0 h-1/2 w-full animate-[scrollDrop_2s_ease-in-out_infinite] bg-white/60" />
                  </div>
                  <span className="text-[9px] uppercase tracking-[0.3em]">Scroll to explore</span>
                </div>
              </motion.div>
            </Container>
          </div>
        </div>
        {/* End sticky */}
      </div>
      {/* End tall wrapper — card layer begins here, overlapping the sticky image
          which is still pinned at the bottom of the wrapper viewport          */}

      {/* ══ Card layer — rises over the still-visible sticky image ══════════
          -mt-[45vh] pulls the card halfway up over the last viewport of image.
          rounded-t-[48px] + heavy shadow creates the "sheet lifting" feel.   */}
      <div className="relative z-20 -mt-[45vh] rounded-t-[44px] bg-[#F8F4EE] pt-12 shadow-[0_-24px_80px_rgba(14,5,1,0.40)] sm:rounded-t-[52px] sm:pt-16 lg:rounded-t-[60px] lg:pt-20">

        {/* Subtle notch / drag indicator */}
        <div className="mx-auto mb-10 h-1 w-12 rounded-full bg-[#4A2200]/15" />

        {/* Background glows */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[52px]">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#F5661F]/5 blur-[90px]" />
          <div className="absolute -right-16 top-20 h-72 w-72 rounded-full bg-[#4BAE4F]/4 blur-[90px]" />
          <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#F8D8B8]/16 blur-[110px]" />
        </div>

        {/* Dot grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(74,34,0,0.05) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
            opacity: 0.12,
          }}
        />

        <Container className="relative z-10 pb-28 sm:pb-32 lg:pb-36">

          {/* ── Section label + heading ── */}
          <motion.div {...fadeUp(0.05)} className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#4A2200]/10 bg-white/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A15A2A]">
              <span className="h-2 w-2 rounded-full bg-[#F5661F]" />
              Venue &amp; Host City
            </div>

            <h3 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#2C1100] sm:text-4xl lg:text-5xl">
              A Setting Worthy of the
              <span className="mt-1 block font-serif italic text-[#F5661F]">
                Historic Milestone
              </span>
            </h3>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.9] text-[#6E4A2F] sm:text-sm">
              Rainbow Towers Hotel provides an elegant and memorable backdrop for
              both the ceremonial recognition and scientific exchange that define
              this landmark event.
            </p>
          </motion.div>

          {/* ── Divider ── */}
          <div className="my-12 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
            <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
          </div>

          {/* ── 4 detail cards ── */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {venueDetails.map((item, i) => (
              <DetailCard key={item.label} item={item} delay={0.08 + i * 0.05} />
            ))}
          </div>

          {/* ── Divider ── */}
          <div className="my-12 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
            <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
          </div>

          {/* ── Two-col: feature cards + map ── */}
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">

            {/* Feature cards */}
            <div className="flex flex-col gap-4">
              {venueFeatures.map((item, i) => (
                <FeatureCard key={item.number} item={item} delay={0.14 + i * 0.05} />
              ))}
            </div>

            {/* Map + note column */}
            <div className="flex flex-col gap-4">
              {/* Map embed */}
              <motion.div
                {...fadeUp(0.2)}
                className="relative overflow-hidden rounded-2xl border border-[#4A2200]/10 shadow-[0_12px_36px_rgba(74,34,0,0.07)]"
                style={{ height: "280px" }}
              >
                <iframe
                  title="Rainbow Towers Hotel, Harare"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.1234567890!2d31.0490!3d-17.8295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a4e706f17375%3A0x7b8b8b8b8b8b8b8b!2sRainbow%20Towers%20Hotel%20%26%20Conference%20Centre!5e0!3m2!1sen!2szw!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "sepia(0.3) saturate(0.8)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                {/* Map overlay label */}
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#2C1100]/80 to-transparent px-5 py-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F8D8B8]/70">
                    Conference Venue
                  </p>
                  <p className="mt-0.5 font-serif text-base font-semibold text-white">
                    Rainbow Towers Hotel, Harare
                  </p>
                </div>
              </motion.div>

              {/* Venue note */}
              <motion.div
                {...fadeUp(0.26)}
                className="rounded-2xl border border-[#4A2200]/10 bg-white/80 px-6 py-5"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5661F]/12">
                    <svg className="h-4 w-4 text-[#F5661F]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A15A2A]">
                      Travel &amp; Accommodation
                    </p>
                    <p className="mt-2 text-sm leading-[1.85] text-[#6E4A2F]">
                      Full directions, access details, and accommodation guidance
                      will be shared with registered participants and invited
                      guests closer to the event.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Dark quote block */}
              <motion.div
                {...fadeUp(0.3)}
                className="relative overflow-hidden rounded-2xl bg-[#1C0A02] px-6 py-6"
              >
                <div className="pointer-events-none absolute left-0 top-0 h-full w-2/3 opacity-15"
                  style={{ background: "radial-gradient(ellipse at left top, #F5661F80 0%, transparent 65%)" }}
                />
                <p className="relative font-serif text-base italic leading-[1.85] text-white/65">
                  "An elegant setting for a landmark event — bringing the ECSACOG
                  community together in the heart of Zimbabwe."
                </p>
                <div className="relative mt-4 flex items-center gap-3">
                  <div className="h-px w-8 bg-[#F5661F]/50" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F8D8B8]/45">
                    ECSACOG 2026
                  </p>
                </div>
                <div className="absolute bottom-0 left-0 h-[2px] w-full opacity-25"
                  style={{ background: "linear-gradient(90deg, #F5661F, transparent)" }}
                />
              </motion.div>
            </div>
          </div>

          {/* ── Divider ── */}
          {/* <div className="my-12 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
            <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
          </div> */}

          {/* ── Bottom CTA ── */}
          {/* <motion.div
            {...fadeUp(0.38)}
            className="flex flex-col items-center gap-5 rounded-2xl border border-[#4A2200]/10 bg-gradient-to-r from-[#2C1100] to-[#4A2200] px-8 py-10 text-center shadow-[0_20px_60px_rgba(44,17,0,0.18)] sm:flex-row sm:justify-between sm:text-left"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F8D8B8]/55">
                Rainbow Towers Hotel · Harare, Zimbabwe
              </p>
              <p className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                Join us in a setting worthy of the occasion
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
      </div>

      {/* Keyframe for scroll indicator */}
      <style>{`
        @keyframes scrollDrop {
          0%   { transform: translateY(-100%); opacity: 1; }
          100% { transform: translateY(200%);  opacity: 0; }
        }
      `}</style>
    </section>
  );
}
