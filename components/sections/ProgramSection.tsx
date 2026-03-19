"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

/* ─── Data ───────────────────────────────────────────────── */
const graduationTimeline = [
  {
    time: "08:00 AM",
    title: "Arrival & Registration",
    description:
      "Guests, graduands, faculty, and invited delegates arrive at the venue and complete registration ahead of the formal ceremony.",
    accent: "#F5661F",
  },
  {
    time: "08:45 AM",
    title: "Robing & Assembly",
    description:
      "Graduands, academic leaders, and ceremonial officials assemble and prepare for the formal academic procession.",
    accent: "#4BAE4F",
  },
  {
    time: "09:15 AM",
    title: "Academic Procession",
    description:
      "A ceremonial entrance led by ECSACOG leadership, faculty, and the graduating cohort marks the official opening of the day.",
    accent: "#F5661F",
  },
  {
    time: "09:30 AM",
    title: "Opening Ceremony",
    description:
      "Welcome remarks and formal opening of the ECSACOG First Graduation Ceremony set the tone for the celebration.",
    accent: "#A15A2A",
  },
  {
    time: "10:00 AM",
    title: "President's Address",
    description:
      "An institutional address reflecting on this historic milestone and the future of specialist training across the region.",
    accent: "#4BAE4F",
  },
  {
    time: "10:30 AM",
    title: "Keynote Address",
    description:
      "A distinguished keynote speaker shares reflections on excellence, leadership, and advancing women's health in Africa.",
    accent: "#F5661F",
  },
  {
    time: "11:15 AM",
    title: "Conferment of Graduation",
    description:
      "The inaugural ECSACOG cohort is formally recognised and conferred in a defining moment of pride and achievement.",
    accent: "#A15A2A",
  },
  {
    time: "12:00 PM",
    title: "Awards & Recognition",
    description:
      "Recognition is given to outstanding graduates, faculty, institutions, and partners who contributed to this milestone.",
    accent: "#4BAE4F",
  },
  {
    time: "12:30 PM",
    title: "Closing Remarks",
    description:
      "A formal conclusion to the ceremony with appreciation extended to guests, organisers, and participating institutions.",
    accent: "#F5661F",
  },
  {
    time: "01:00 PM",
    title: "Official Photography & Reception",
    description:
      "Graduands, faculty, leadership, and guests gather for official photography followed by celebration and networking.",
    accent: "#A15A2A",
  },
];

const conferenceDays = [
  {
    day: "Day 01",
    date: "27 August 2026",
    title: "Research, Innovation & Clinical Practice",
    accent: "#F5661F",
    sessions: [
      { time: "08:30 AM", label: "Opening Scientific Session" },
      { time: "09:30 AM", label: "Research Presentations" },
      { time: "11:00 AM", label: "Expert Lecture" },
      { time: "12:00 PM", label: "Panel Discussion" },
      { time: "01:00 PM", label: "Networking Break" },
      { time: "02:30 PM", label: "Afternoon Scientific Exchange" },
    ],
  },
  {
    day: "Day 02",
    date: "28 August 2026",
    title: "Leadership, Collaboration & Future Directions",
    accent: "#4BAE4F",
    sessions: [
      { time: "08:30 AM", label: "Morning Plenary Session" },
      { time: "09:30 AM", label: "Interactive Workshops" },
      { time: "11:00 AM", label: "Joint Discussions" },
      { time: "12:30 PM", label: "Regional Perspectives" },
      { time: "02:00 PM", label: "Closing Scientific Reflections" },
      { time: "03:30 PM", label: "Conference Wrap-Up" },
    ],
  },
];

/* ─── Animation ──────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.75, delay, ease: "easeOut" as const },
});

/* ─── Day Banner ─────────────────────────────────────────── */
function DayBanner({
  index,
  tag,
  date,
  title,
  accent,
  delay,
}: {
  index: string;
  tag: string;
  date: string;
  title: string;
  accent: string;
  delay?: number;
}) {
  return (
    <motion.div
      {...fadeUp(delay ?? 0)}
      className="relative overflow-hidden rounded-2xl bg-[#1C0A02] px-8 py-8 sm:px-10"
    >
      <span className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 select-none font-serif text-[120px] font-bold leading-none tracking-tight text-white/[0.04]">
        {index}
      </span>

      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-64 opacity-20"
        style={{
          background: `radial-gradient(ellipse at left center, ${accent}60 0%, transparent 70%)`,
        }}
      />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div
            className="mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em]"
            style={{
              color: accent,
              background: `${accent}20`,
              border: `1px solid ${accent}35`,
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: accent }}
            />
            {tag}
          </div>

          <h3 className="font-serif text-2xl font-semibold italic text-white sm:text-3xl">
            {title}
          </h3>
        </div>

        <div className="shrink-0 text-right">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/40">
            Date
          </p>
          <p className="mt-1 font-serif text-xl font-semibold text-white/80">
            {date}
          </p>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 h-[2px] w-full opacity-30"
        style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
      />
    </motion.div>
  );
}

/* ─── Timeline Card ──────────────────────────────────────── */
function TimelineCard({
  item,
  index,
  delay,
}: {
  item: (typeof graduationTimeline)[0];
  index: number;
  delay: number;
}) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      {...fadeUp(delay)}
      className="relative grid items-center gap-6 lg:grid-cols-2 lg:gap-16"
    >
      <div className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
        <div
          className="h-5 w-5 rounded-full border-[3px] border-white shadow-[0_0_0_4px_rgba(0,0,0,0.06)]"
          style={{ backgroundColor: item.accent }}
        />
        <div
          className="absolute left-1/2 top-1/2 -z-10 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20"
          style={{ background: item.accent }}
        />
      </div>

      <div className={isLeft ? "lg:pr-12" : "lg:col-start-2 lg:pl-12"}>
        <div className="group relative overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-[#FFFDF9] p-6 shadow-[0_12px_36px_rgba(74,34,0,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_56px_rgba(74,34,0,0.10)] sm:p-7">
          <div
            className="mb-5 h-[2px] rounded-full transition-all duration-500 group-hover:w-20"
            style={{ backgroundColor: item.accent, width: "48px" }}
          />

          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em]"
              style={{
                color: item.accent,
                background: `${item.accent}12`,
                border: `1px solid ${item.accent}25`,
              }}
            >
              <svg
                className="h-3 w-3"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="8" cy="8" r="6.5" />
                <path strokeLinecap="round" d="M8 5v3.5l2 1.5" />
              </svg>
              {item.time}
            </span>

            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#4A2200]/35">
              Graduation Programme
            </span>
          </div>

          <h4 className="text-xl font-semibold tracking-[-0.02em] text-[#2C1100] sm:text-2xl">
            {item.title}
          </h4>

          <p className="mt-3 text-[14px] leading-[1.85] text-[#6E4A2F]">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Conference Session Row ─────────────────────────────── */
function SessionRow({
  session,
  accent,
  index,
}: {
  session: { time: string; label: string };
  accent: string;
  index: number;
}) {
  return (
    <div className="group flex items-center gap-4 rounded-xl border border-[#4A2200]/8 bg-white/70 px-5 py-3.5 transition-all duration-300 hover:border-[#4A2200]/18 hover:bg-white hover:shadow-[0_8px_24px_rgba(74,34,0,0.06)]">
      <span className="w-5 shrink-0 text-[11px] font-semibold tabular-nums text-[#4A2200]/25">
        {String(index + 1).padStart(2, "0")}
      </span>

      <span
        className="shrink-0 rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider"
        style={{
          color: accent,
          background: `${accent}12`,
          border: `1px solid ${accent}22`,
        }}
      >
        {session.time}
      </span>

      <div className="h-3 w-px shrink-0 bg-[#4A2200]/15" />

      <span className="text-[14px] font-medium text-[#3C1A00]">
        {session.label}
      </span>

      <svg
        className="ml-auto h-4 w-4 shrink-0 translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        style={{ color: accent }}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </div>
  );
}

/* ─── Component ──────────────────────────────────────────── */
export default function ProgramSection() {
  return (
    <section
      id="program"
      className="relative overflow-hidden bg-white py-28 sm:py-32 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-[#F5661F]/5 blur-[90px]" />
        <div className="absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-[#4BAE4F]/5 blur-[90px]" />
        <div className="absolute left-1/2 top-[45%] h-80 w-80 -translate-x-1/2 rounded-full bg-[#F8D8B8]/10 blur-[110px]" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(74,34,0,0.05) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          opacity: 0.18,
        }}
      />

      <Container className="relative z-10">
        <motion.div {...fadeUp(0.05)} className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4A2200]/10 bg-[#F8F4EE] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A15A2A]">
            <span className="h-2 w-2 rounded-full bg-[#F5661F]" />
            Programme Overview
          </div>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#2C1100] sm:text-5xl lg:text-[56px]">
            The Event Journey
            <span className="mt-1 block font-serif italic text-[#F5661F]">
              From Ceremony to Scientific Exchange
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.9] text-[#6E4A2F] sm:text-sm">
            Three landmark days — a historic graduation, then two days of
            scientific dialogue, regional collaboration, and professional
            exchange.
          </p>
        </motion.div>

        <div className="my-16 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        <DayBanner
          index="01"
          tag="Graduation Ceremony"
          date="26 August 2026"
          title="The Inaugural Cohort"
          accent="#F5661F"
          delay={0.08}
        />

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-[#F5661F]/25 via-[#4A2200]/10 to-[#4BAE4F]/25 lg:block" />

          <div className="space-y-8 lg:space-y-10">
            {graduationTimeline.map((item, i) => (
              <TimelineCard
                key={item.title}
                item={item}
                index={i}
                delay={0.1 + i * 0.025}
              />
            ))}
          </div>
        </div>

        <div className="my-20 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#4BAE4F]/60" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        <motion.div {...fadeUp(0.22)} className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4A2200]/10 bg-[#F8F4EE] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A15A2A]">
            <span className="h-2 w-2 rounded-full bg-[#4BAE4F]" />
            Scientific Conference Programme
          </div>

          <h3 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#2C1100] sm:text-4xl">
            Two Days of Scientific Exchange
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-[1.9] text-[#6E4A2F] sm:text-sm">
            Following the graduation ceremony, the joint ZSOG &amp; ECSACOG
            scientific conference brings together leading voices in Obstetrics
            and Gynaecology for dialogue, research exchange, and regional
            collaboration.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {conferenceDays.map((day, i) => (
            <motion.div key={day.day} {...fadeUp(0.26 + i * 0.06)}>
              <DayBanner
                index={`0${i + 2}`}
                tag={day.day}
                date={day.date}
                title={day.title}
                accent={day.accent}
              />

              <div className="mt-4 space-y-2.5">
                {day.sessions.map((session, si) => (
                  <SessionRow
                    key={session.label}
                    session={session}
                    accent={day.accent}
                    index={si}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* <div className="my-16 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div> */}

        {/* <motion.div
          {...fadeUp(0.4)}
          className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#4A2200]/10 bg-[#F8F4EE]/80 px-8 py-6 shadow-[0_8px_24px_rgba(74,34,0,0.04)]"
        >
          <div className="flex items-start gap-4">
            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5661F]/12">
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
                Programme Note
              </p>
              <p className="mt-2 text-sm leading-[1.85] text-[#6E4A2F]">
                Session times and programme details may be refined closer to the
                event. A final schedule will be shared with all registered
                participants and invited guests.
              </p>
            </div>
          </div>
        </motion.div> */}

        {/* <motion.div
          {...fadeUp(0.46)}
          className="mt-10 flex flex-col items-center gap-5 rounded-2xl border border-[#4A2200]/10 bg-gradient-to-r from-[#2C1100] to-[#4A2200] px-8 py-10 text-center shadow-[0_20px_60px_rgba(44,17,0,0.18)] sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F8D8B8]/55">
              Rainbow Towers Hotel · Harare, Zimbabwe
            </p>
            <p className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
              Three days. One historic milestone.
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