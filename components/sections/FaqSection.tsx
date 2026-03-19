"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";

const faqs = [
  {
    q: "Who can attend the event?",
    a: "The event is intended for graduands, ECSACOG fellows, trainers, faculty, invited delegates, institutional representatives, and selected guests participating in the graduation ceremony and scientific conference.",
  },
  {
    q: "How can I register my interest?",
    a: "You can use the registration and contact sections of this page to express interest, request information, and receive updates as participation details are finalised.",
  },
  {
    q: "Will full programme details be shared later?",
    a: "Yes. The detailed ceremony schedule, scientific sessions, speaker information, and logistics guidance will be shared closer to the event with registered participants and invited guests.",
  },
  {
    q: "Will venue and accommodation details be provided?",
    a: "Yes. Venue directions, accommodation guidance, and related travel information will be communicated as part of the final participant information package.",
  },
  {
    q: "Are speaker and graduand lists final?",
    a: "Not yet. Speaker confirmations, graduand profiles, and selected programme elements may continue to be refined as the event approaches.",
  },
  {
    q: "Can institutions or partners still get involved?",
    a: "Yes. Institutions, partners, and supporting organisations may still express interest in participation, collaboration, or sponsorship through the contact section.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#F8F4EE] py-28 sm:py-32 lg:py-36"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-[#F5661F]/5 blur-[90px]" />
        <div className="absolute right-[-70px] top-24 h-72 w-72 rounded-full bg-[#4BAE4F]/5 blur-[90px]" />
        <div className="absolute left-1/2 bottom-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#F8D8B8]/14 blur-[110px]" />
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4A2200]/10 bg-white/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A15A2A]">
            <span className="h-2 w-2 rounded-full bg-[#F5661F]" />
            Frequently Asked Questions
          </div>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#2C1100] sm:text-5xl lg:text-[56px]">
            Everything You Need to
            <span className="mt-1 block font-serif italic text-[#F5661F]">
              Know Before the Event
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.9] text-[#6E4A2F] sm:text-sm">
            A quick guide to common questions about participation, programme
            updates, venue details, and event preparation.
          </p>
        </motion.div>

        <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        {/* FAQ accordion */}
        <div className="mx-auto max-w-4xl space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = open === i;

            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: i * 0.04, ease: "easeOut" }}
                className="overflow-hidden rounded-[24px] border border-[#4A2200]/10 bg-white/85 shadow-[0_10px_30px_rgba(74,34,0,0.04)] backdrop-blur-sm"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7"
                >
                  <div>
                    <p className="text-lg font-semibold tracking-[-0.02em] text-[#2C1100]">
                      {faq.q}
                    </p>
                  </div>

                  <div
                    className={[
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                      isOpen
                        ? "border-[#F5661F]/30 bg-[#F5661F]/10 text-[#F5661F]"
                        : "border-[#4A2200]/10 bg-[#F8F4EE] text-[#A15A2A]",
                    ].join(" ")}
                  >
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-xl font-light leading-none"
                    >
                      +
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#4A2200]/8 px-6 py-5 sm:px-7">
                        <p className="text-[15px] leading-[1.9] text-[#6E4A2F]">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <div className="my-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-[#4A2200]/15 to-transparent" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#F5661F]/50" />
          <div className="h-px flex-1 bg-gradient-to-l from-[#4A2200]/15 to-transparent" />
        </div>

        {/* Support block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="mx-auto max-w-4xl overflow-hidden rounded-[28px] bg-[#1C0A02] px-8 py-10 shadow-[0_20px_60px_rgba(28,10,2,0.20)] sm:px-10"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F8D8B8]/60">
                Need More Information?
              </p>
              <h3 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
                We’re Happy to Help
              </h3>
            </div>

            <div>
              <p className="text-[15px] leading-[1.9] text-white/65">
                For additional guidance on participation, logistics, or event
                details, use the contact section to reach the organisers and
                receive the latest updates.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#F5661F] px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-white shadow-[0_10px_30px_rgba(245,102,31,0.28)] transition-all duration-300 hover:bg-[#D95516] hover:shadow-[0_14px_40px_rgba(245,102,31,0.36)]"
            >
              Contact Organisers
            </a>

            <a
              href="#registration"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/15"
            >
              Register Interest
            </a>
          </div>

          <div className="mt-8 h-[2px] w-full bg-gradient-to-r from-[#F5661F] via-[#A15A2A] to-transparent opacity-40" />
        </motion.div>
      </Container>
    </section>
  );
}