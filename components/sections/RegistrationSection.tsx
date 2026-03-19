"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

/* ─── Types ───────────────────────────────────────────────── */
type FormState = "idle" | "submitting" | "success" | "error";

/* ─── Data ───────────────────────────────────────────────── */
const participantGroups = [
  {
    number: "",
    title: "Graduands",
    description:
      "Fellows forming part of the inaugural graduating cohort invited to participate in the formal ceremony.",
    accent: "#F5661F",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    number: "",
    title: "Faculty & Trainers",
    description:
      "Supervisors, academic leaders, and ECSACOG faculty contributing to the ceremony and scientific programme.",
    accent: "#4BAE4F",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    number: "",
    title: "Delegates & Guests",
    description:
      "Invited participants, professional guests, and institutional representatives attending either or both events.",
    accent: "#A15A2A",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
      </svg>
    ),
  },
];

const CATEGORIES = [
  "Graduand – Ceremony Attendance",
  "Faculty / Trainer / Supervisor",
  "Delegate – Scientific Conference",
  "Institutional Representative",
  "Invited Guest",
  "Media / Press",
];

/* ─── Animation ──────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/* ─── Input component ────────────────────────────────────── */
function Field({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
}: {
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A15A2A]">
        {label}
        {required && <span className="ml-1 text-[#F5661F]">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full rounded-xl border border-[#4A2200]/12 bg-[#FFFDF9] px-4 py-3 text-[14px] text-[#2C1100] placeholder-[#4A2200]/30 outline-none ring-0 transition-all duration-300 focus:border-[#F5661F]/50 focus:bg-white focus:shadow-[0_0_0_3px_rgba(245,102,31,0.10)] focus:ring-0"
      />
    </div>
  );
}

/* ─── Component ──────────────────────────────────────────── */
export default function RegistrationSection() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    institution: "",
    country: "",
    category: "",
    message: "",
  });
  const [formState, setFormState] = useState<FormState>("idle");

  const set = (key: keyof typeof form) => (val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormState("submitting");
    // Replace with your actual form submission logic / API call
    await new Promise((r) => setTimeout(r, 1400));
    setFormState("success");
  }

  return (
    <section
      id="registration"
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
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#F5661F]" />
            Registration &amp; Participation
          </div>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#2C1100] sm:text-5xl lg:text-[56px]">
            Join the Event —
            <span className="mt-1 block font-serif italic text-[#F5661F]">
              Be Part of the Milestone
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.9] text-[#6E4A2F] sm:text-sm">
            Full registration opens soon. Register your interest now to receive
            priority updates, programme details, and participation guidance
            directly to your inbox.
          </p>
        </motion.div>

        {/* ── Divider ── */}
        <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        {/* ══ Main two-col layout ══════════════════════════════ */}
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">

          {/* ── Left: who + urgency ── */}
          <div className="flex flex-col gap-5">

            {/* Urgency banner */}
            <motion.div
              {...fadeUp(0.1)}
              className="relative overflow-hidden rounded-2xl bg-[#1C0A02] px-6 py-6"
            >
              <div className="pointer-events-none absolute left-0 top-0 h-full w-2/3 opacity-20"
                style={{ background: "radial-gradient(ellipse at left top, #F5661F80 0%, transparent 65%)" }}
              />
              <div className="relative">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-2 w-2 rounded-full bg-[#F5661F]">
                    <span className="h-2 w-2 animate-ping rounded-full bg-[#F5661F] opacity-75" />
                  </span>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F8D8B8]/60">
                    Registration Opens Soon
                  </p>
                </div>
                <p className="mt-3 font-serif text-xl font-semibold text-white">
                  Express your interest early
                </p>
                <p className="mt-2 text-[13px] leading-[1.8] text-white/55">
                  Priority updates and participation details will be shared with
                  registered interest holders first.
                </p>
              </div>
              <div className="absolute bottom-0 left-0 h-[2px] w-full opacity-30"
                style={{ background: "linear-gradient(90deg, #F5661F, transparent)" }}
              />
            </motion.div>

            {/* Participant group cards */}
            {participantGroups.map((group, i) => (
              <motion.div
                key={group.title}
                {...fadeUp(0.14 + i * 0.05)}
                className="group relative overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-[#FFFDF9] p-5 shadow-[0_10px_30px_rgba(74,34,0,0.05)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(74,34,0,0.08)]"
              >
                {/* Watermark */}
                <span className="pointer-events-none absolute right-4 top-1 select-none font-serif text-[64px] font-bold leading-none text-[#4A2200]/[0.04]">
                  {group.number}
                </span>

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-110"
                    style={{ background: `${group.accent}14`, color: group.accent }}
                  >
                    <span className="h-5 w-5">{group.icon}</span>
                  </div>

                  <div className="min-w-0">
                    {/* Accent bar */}
                    <div
                      className="mb-2 h-[2px] w-8 rounded-full bg-[var(--ac)] transition-all duration-500 group-hover:w-12"
                      style={{ "--ac": group.accent } as React.CSSProperties}
                    />
                    <h3 className="text-base font-semibold tracking-[-0.02em] text-[#2C1100]">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.8] text-[#6E4A2F]">
                      {group.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Event summary strip */}
            <motion.div
              {...fadeUp(0.28)}
              className="rounded-2xl border border-[#4A2200]/10 bg-[#F8F4EE]/80 px-5 py-4"
            >
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A15A2A]">
                Event at a Glance
              </p>
              {[
                { label: "Graduation", value: "26 Aug 2026", accent: "#F5661F" },
                { label: "Conference", value: "27–28 Aug 2026", accent: "#4BAE4F" },
                { label: "Venue", value: "Rainbow Towers, Harare", accent: "#A15A2A" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between border-t border-[#4A2200]/8 py-2.5 first:border-t-0">
                  <span className="text-[12px] font-medium text-[#6E4A2F]">{item.label}</span>
                  <span
                    className="font-serif text-[13px] font-semibold"
                    style={{ color: item.accent }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: the form ── */}
          <motion.div {...fadeUp(0.12)}>
            <div className="overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-[#FFFDF9] shadow-[0_20px_60px_rgba(74,34,0,0.08)]">

              {/* Form header */}
              <div className="border-b border-[#4A2200]/8 px-7 py-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A15A2A]">
                  Interest Registration
                </p>
                <p className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[#2C1100]">
                  Register your interest
                </p>
              </div>

              {formState === "success" ? (
                /* ── Success state ── */
                <div className="flex flex-col items-center px-7 py-14 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#4BAE4F]/12">
                    <svg className="h-8 w-8 text-[#4BAE4F]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[#2C1100]">
                    Interest Registered
                  </h3>
                  <p className="mt-3 max-w-xs text-[14px] leading-[1.85] text-[#6E4A2F]">
                    Thank you. You'll receive priority updates and registration
                    details as the event approaches.
                  </p>
                  <div className="mt-8 h-px w-20 bg-gradient-to-r from-transparent via-[#F5661F]/40 to-transparent" />
                  <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-[#A15A2A]/60">
                    ECSACOG First Graduation · August 2026
                  </p>
                </div>
              ) : (
                /* ── Form ── */
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 px-7 py-7">

                  {/* Name row */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="First Name"
                      placeholder="e.g. Amara"
                      value={form.firstName}
                      onChange={set("firstName")}
                      required
                    />
                    <Field
                      label="Last Name"
                      placeholder="e.g. Osei"
                      value={form.lastName}
                      onChange={set("lastName")}
                      required
                    />
                  </div>

                  <Field
                    label="Email Address"
                    type="email"
                    placeholder="you@institution.org"
                    value={form.email}
                    onChange={set("email")}
                    required
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Institution / Organisation"
                      placeholder="University / Hospital"
                      value={form.institution}
                      onChange={set("institution")}
                    />
                    <Field
                      label="Country"
                      placeholder="e.g. Kenya"
                      value={form.country}
                      onChange={set("country")}
                      required
                    />
                  </div>

                  {/* Category select */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A15A2A]">
                      Participation Category <span className="text-[#F5661F]">*</span>
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => set("category")(e.target.value)}
                      required
                      className="w-full appearance-none rounded-xl border border-[#4A2200]/12 bg-[#FFFDF9] px-4 py-3 text-[14px] text-[#2C1100] outline-none transition-all duration-300 focus:border-[#F5661F]/50 focus:bg-white focus:shadow-[0_0_0_3px_rgba(245,102,31,0.10)]"
                    >
                      <option value="" disabled>Select your category…</option>
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  {/* Optional message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A15A2A]">
                      Additional Message <span className="text-[#4A2200]/30 font-normal">(optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Any specific interests, questions, or requirements…"
                      value={form.message}
                      onChange={(e) => set("message")(e.target.value)}
                      className="w-full resize-none rounded-xl border border-[#4A2200]/12 bg-[#FFFDF9] px-4 py-3 text-[14px] text-[#2C1100] placeholder-[#4A2200]/30 outline-none transition-all duration-300 focus:border-[#F5661F]/50 focus:bg-white focus:shadow-[0_0_0_3px_rgba(245,102,31,0.10)]"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={formState === "submitting"}
                    className="mt-1 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#F5661F] px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-white shadow-[0_10px_30px_rgba(245,102,31,0.28)] transition-all duration-300 hover:bg-[#D95516] hover:shadow-[0_14px_40px_rgba(245,102,31,0.36)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {formState === "submitting" ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Submitting…
                      </>
                    ) : (
                      <>
                        Register Interest
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] leading-[1.8] text-[#6E4A2F]/55">
                    By submitting, you agree to receive event-related updates from ECSACOG.
                    Your information will not be shared with third parties.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* ── Divider ── */}
        {/* <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div> */}

        {/* ══ Bottom CTA ══════════════════════════════════════ */}
        {/* <motion.div
          {...fadeUp(0.36)}
          className="flex flex-col items-center gap-5 rounded-2xl border border-[#4A2200]/10 bg-gradient-to-r from-[#2C1100] to-[#4A2200] px-8 py-10 text-center shadow-[0_20px_60px_rgba(44,17,0,0.18)] sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F8D8B8]/55">
              Questions? We're here to help.
            </p>
            <p className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
              Contact the organising team
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/18 active:scale-[0.98]"
          >
            Get in Touch
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div> */}

      </Container>
    </section>
  );
}
