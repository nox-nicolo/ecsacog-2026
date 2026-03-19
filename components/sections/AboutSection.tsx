"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(): TimeLeft {
  const diff = new Date("2026-08-26T08:00:00").getTime() - Date.now();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(diff / 864e5),
    hours: Math.floor((diff / 36e5) % 24),
    minutes: Math.floor((diff / 6e4) % 60),
    seconds: Math.floor((diff / 1e3) % 60),
  };
}

const EVENTS = [
  {
    index: "1",
    tag: "Graduation Ceremony",
    tagColor: "#F5661F",
    date: "26 August 2026",
    title: "The Inaugural Cohort",
    description:
      "A defining milestone for ECSACOG — honoring its first graduating specialists and recognising their commitment to advancing women's health across East, Central, and Southern Africa.",
  },
  {
    index: "2",
    tag: "Scientific Conference",
    tagColor: "#4BAE4F",
    date: "27–28 August 2026",
    title: "ZSOG & ECSACOG Joint Conference",
    description:
      "Two days of scientific dialogue, research presentations, and professional exchange, bringing together leading voices in Obstetrics and Gynaecology from across the region.",
  },
];

const HIGHLIGHTS = [
  {
    number: "1",
    title: "Historic First Graduation",
    body: "Celebrating ECSACOG’s inaugural cohort — a landmark achievement in postgraduate Obstetrics and Gynaecology training across the region.",
    accent: "#F5661F",
    bg: "bg-[#F5661F]/10",
  },
  {
    number: "02",
    title: "Scientific Exchange",
    body: "A dedicated platform for dialogue, research presentations, and a shared vision for the future of women’s health and specialist practice.",
    accent: "#A15A2A",
    bg: "bg-[#A15A2A]/10",
  },
  {
    number: "03",
    title: "Regional Collaboration",
    body: "Graduates, trainers, institutions, and partners from across East, Central, and Southern Africa — united in purpose and progress.",
    accent: "#4BAE4F",
    bg: "bg-[#4BAE4F]/10",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.75, delay, ease: "easeOut" as const },
});

function CountBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-24 w-full items-center justify-center rounded-2xl border border-[#4A2200]/12 bg-gradient-to-b from-white to-[#FFF8F2] shadow-[0_12px_40px_rgba(74,34,0,0.07),inset_0_1px_0_rgba(255,255,255,0.9)] sm:h-28">
        <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#F5661F]/30 to-transparent" />
        <span className="font-serif text-4xl font-semibold tracking-[-0.04em] text-[#2C1100] sm:text-5xl lg:text-6xl">
          {String(value).padStart(2, "0")}
        </span>
      </div>

      <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A15A2A]">
        {label}
      </span>
    </div>
  );
}

export default function AboutSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F8F4EE] py-28 sm:py-32 lg:py-36"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 select-none">
        <div className="absolute -left-20 top-16 h-80 w-80 rounded-full bg-[#F5661F]/7 blur-[90px]" />
        <div className="absolute -right-16 top-10 h-72 w-72 rounded-full bg-[#4BAE4F]/5 blur-[80px]" />
        <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#F8D8B8]/20 blur-[100px]" />
      </div>

      {/* Subtle dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(74,34,0,0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          opacity: 0.22,
        }}
      />

      <Container className="relative z-10">
        {/* Section header */}
        <motion.div
          {...fadeUp(0.05)}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-8">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#4A2200]/12 bg-white/80 px-4 py-1.5 shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#F5661F]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A15A2A]">
                26 August 2026
              </span>
            </div>

            <div className="hidden h-px w-16 bg-[#4A2200]/15 lg:block" />

            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#4A2200]/40">
              Harare, Zimbabwe
            </span>
          </div>
        </motion.div>

        <motion.div
          {...fadeUp(0.12)}
          className="mx-auto mt-6 max-w-4xl text-center"
        >
          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#2C1100] sm:text-5xl lg:text-[56px]">
            ECSACOG First Graduation Ceremony
            <span className="block font-serif italic text-[#F5661F]">
              &amp; Scientific Conference
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-[1.85] text-[#6E4A2F] sm:text-sm">
            Celebrating the inaugural graduating cohort of specialist
            Obstetricians and Gynaecologists — while opening a shared scientific
            dialogue on the future of women’s health across East, Central, and
            Southern Africa.
          </p>
        </motion.div>

        {/* Horizontal rule */}
        <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        {/* Countdown */}
        <motion.div {...fadeUp(0.18)}>
          <p className="mb-8 text-center text-[11px] font-semibold uppercase tracking-[0.32em] text-[#A15A2A]/70">
            Countdown to the Inaugural Ceremony
          </p>

          <div className="mx-auto max-w-2xl">
            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {[
                { label: "Days", value: timeLeft.days },
                { label: "Hours", value: timeLeft.hours },
                { label: "Minutes", value: timeLeft.minutes },
                { label: "Seconds", value: timeLeft.seconds },
              ].map((item) => (
                <CountBox
                  key={item.label}
                  value={item.value}
                  label={item.label}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Horizontal rule */}
        <div className="my-16 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        {/* Two event cards */}
        <motion.div {...fadeUp(0.22)} className="grid gap-6 lg:grid-cols-2">
          {EVENTS.map((ev) => (
            <div
              key={ev.index}
              className="group relative overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-white/75 p-8 shadow-[0_16px_48px_rgba(74,34,0,0.06)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_64px_rgba(74,34,0,0.10)] sm:p-10"
            >
              <span className="pointer-events-none absolute right-6 top-4 select-none font-serif text-[96px] font-bold leading-none tracking-tight text-[#4A2200]/[0.04]">
                {ev.index}
              </span>

              <div className="mb-6 flex items-start justify-between gap-4">
                <div
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em]"
                  style={{
                    color: ev.tagColor,
                    background: `${ev.tagColor}18`,
                    border: `1px solid ${ev.tagColor}30`,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: ev.tagColor }}
                  />
                  {ev.tag}
                </div>

                <span className="mt-0.5 shrink-0 font-serif text-sm font-semibold text-[#4A2200]/55">
                  {ev.date}
                </span>
              </div>

              <div
                className="mb-5 h-[2px] w-10 rounded-full transition-all duration-500 group-hover:w-16"
                style={{ background: ev.tagColor }}
              />

              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#2C1100] sm:text-3xl">
                {ev.title}
              </h3>

              <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-[#6E4A2F]">
                {ev.description}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Horizontal rule */}
        <div className="my-16 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        {/* Three highlight cards */}
        <motion.div {...fadeUp(0.28)} className="grid gap-5 md:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.number}
              className="group relative overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-white/80 p-7 shadow-[0_10px_32px_rgba(74,34,0,0.05)] backdrop-blur-sm transition-all duration-400 hover:-translate-y-1 hover:border-[#F5661F]/20 hover:shadow-[0_20px_48px_rgba(74,34,0,0.09)]"
            >
              <span className="pointer-events-none absolute right-5 top-3 select-none font-serif text-6xl font-bold text-[#4A2200]/[0.04]">
                {item.number}
              </span>

              <div
                className={`mb-5 flex h-10 w-10 items-center justify-center rounded-xl ${item.bg}`}
              >
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
              </div>

              <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#2C1100]">
                {item.title}
              </h3>

              <p className="mt-3 text-[14px] leading-[1.8] text-[#6E4A2F]">
                {item.body}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Bottom CTA strip */}
        <motion.div
          {...fadeUp(0.34)}
          className="mt-16 flex flex-col items-center gap-5 rounded-2xl border border-[#4A2200]/10 bg-gradient-to-r from-[#2C1100] to-[#4A2200] px-8 py-10 text-center shadow-[0_20px_60px_rgba(44,17,0,0.18)] sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F8D8B8]/60">
              Rainbow Towers Hotel · Harare, Zimbabwe
            </p>
            <p className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
              Be part of this landmark event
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
        </motion.div>
      </Container>
    </section>
  );
}