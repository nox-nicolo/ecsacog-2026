"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const contactItems = [
  {
    label: "Email",
    value: "ecsacog@ecsahc.org",
    href: "mailto:ecsacog@ecsahc.org",
    accent: "#F5661F",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16v12H4z" />
        <path d="M22 6l-10 7L2 6" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+255-27-2549362/5/6",
    href: "tel:+255272549362",
    accent: "#4BAE4F",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.08 4.18 2 2 0 014.06 2h3a2 2 0 012 1.72c.12.9.33 1.77.63 2.6a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.48-1.18a2 2 0 012.11-.45c.83.3 1.7.51 2.6.63A2 2 0 0122 16.92z" />
      </svg>
    ),
  },
  {
    label: "Venue",
    value: "Rainbow Towers Hotel, Harare, Zimbabwe",
    href: "#venue",
    accent: "#A15A2A",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function ContactSection() {
  return (
    <section
      id="contact"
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
            Contact &amp; Stay Updated
          </div>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#2C1100] sm:text-5xl lg:text-[56px]">
            Let's Stay
            <span className="mt-1 block font-serif italic text-[#F5661F]">
              Connected
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[13px] leading-[1.8] text-[#6E4A2F] sm:text-sm">
            For enquiries, participation details, or event updates — reach out
            through the contacts below and stay informed as the programme
            continues to take shape.
          </p>
        </motion.div>

        {/* ── Divider ── */}
        <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        {/* ══ Two-col layout ══════════════════════════════════ */}
        <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">

          {/* ── Contact cards ── */}
          <div className="flex flex-col gap-4">
            {contactItems.map((item, i) => (
              <motion.a
                key={item.label}
                {...fadeUp(0.1 + i * 0.05)}
                href={item.href}
                className="group relative overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-[#FFFDF9] p-6 shadow-[0_12px_36px_rgba(74,34,0,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_56px_rgba(74,34,0,0.09)]"
              >
                {/* Hover tint */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `${item.accent}05` }}
                />

                {/* Accent bar */}
                <div
                  className="absolute inset-y-0 left-0 w-[3px] rounded-full opacity-60"
                  style={{ background: item.accent }}
                />

                <div className="relative flex items-center gap-4 pl-2">
                  {/* Icon */}
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-110"
                    style={{ background: `${item.accent}14`, color: item.accent }}
                  >
                    <span className="h-5 w-5">{item.icon}</span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className="text-[10px] font-semibold uppercase tracking-[0.24em]"
                      style={{ color: item.accent }}
                    >
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-[#2C1100]">
                      {item.value}
                    </p>
                  </div>

                  {/* Arrow — appears on hover */}
                  <svg
                    className="h-4 w-4 shrink-0 translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    style={{ color: item.accent }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </motion.a>
            ))}
          </div>

          {/* ── Dark enquiry card ── */}
          <motion.div
            {...fadeUp(0.22)}
            className="group relative overflow-hidden rounded-2xl bg-[#1C0A02] px-8 py-10 shadow-[0_24px_70px_rgba(28,10,2,0.20)] sm:px-10"
          >
            {/* Glow */}
            <div
              className="pointer-events-none absolute left-0 top-0 h-full w-2/3 opacity-18 transition-opacity duration-500 group-hover:opacity-28"
              style={{ background: "radial-gradient(ellipse at left top, #F5661F80 0%, transparent 65%)" }}
            />
            {/* Watermark */}
            <span className="pointer-events-none absolute right-4 bottom-4 select-none font-serif text-[96px] font-bold leading-none tracking-tight text-white/[0.03]">
              2026
            </span>

            <div className="relative flex h-full flex-col justify-between gap-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F8D8B8]/55">
                  Event Enquiries
                </p>

                <h3 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  We're here to help
                </h3>

                <p className="mt-4 text-[15px] leading-[1.9] text-white/60">
                  Whether you're attending as a graduand, delegate, partner, or
                  guest — we welcome your enquiry. Further details will be shared
                  as the event takes shape.
                </p>

                {/* Three quick-contact items */}
                <div className="mt-8 space-y-3">
                  {[
                    { label: "General enquiries", value: "info@ecsacog.org", accent: "#F5661F" },
                    { label: "Registration", value: "register@ecsacog.org", accent: "#4BAE4F" },
                    { label: "Partnerships", value: "partners@ecsacog.org", accent: "#A15A2A" },
                  ].map((c) => (
                    <div key={c.label} className="flex items-center justify-between gap-4 border-b border-white/6 pb-3 last:border-0 last:pb-0">
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">
                        {c.label}
                      </span>
                      <span
                        className="font-mono text-[12px] font-medium"
                        style={{ color: c.accent }}
                      >
                        {c.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Single strong CTA */}
              <a
                href="mailto:info@ecsacog.org"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#F5661F] px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-white shadow-[0_10px_30px_rgba(245,102,31,0.28)] transition-all duration-300 hover:bg-[#D95516] hover:shadow-[0_14px_40px_rgba(245,102,31,0.36)] active:scale-[0.98]"
              >
                Email the Organisers
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Bottom accent line */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-700 group-hover:w-full"
              style={{ background: "linear-gradient(90deg, #F5661F, transparent)" }}
            />
          </motion.div>
        </div>

        {/* ── Divider ── */}
        <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        {/* ══ Closing strip ═══════════════════════════════════ */}
        <motion.div
          {...fadeUp(0.34)}
          className="flex flex-col items-center gap-5 rounded-2xl border border-[#4A2200]/10 bg-gradient-to-r from-[#2C1100] to-[#4A2200] px-8 py-10 text-center shadow-[0_20px_60px_rgba(44,17,0,0.18)] sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F8D8B8]/55">
              ECSACOG First Graduation Ceremony &amp; Scientific Conference
            </p>
            <p className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
              We look forward to welcoming you to Harare
            </p>
          </div>

          <a
            href="#home"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/18 active:scale-[0.98]"
          >
            Back to Top
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </a>
        </motion.div>

      </Container>
    </section>
  );
}
