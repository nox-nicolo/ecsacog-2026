"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Programme", href: "#program" },
  { label: "Speakers", href: "#speakers" },
  { label: "Registration", href: "#registration" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-[#4A2200]/10 bg-[rgba(248,244,238,0.82)] shadow-[0_10px_30px_rgba(74,34,0,0.08)] backdrop-blur-md"
            : "bg-transparent",
        ].join(" ")}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="ECSACOG home"
          >
            <Image
              src="/ecsacog-logo.png"
              alt="ECSACOG logo"
              width={46}
              height={46}
              className={[
                "h-11 w-11 rounded-full object-contain transition-all duration-500",
                scrolled ? "" : "drop-shadow-[0_0_10px_rgba(255,255,255,0.18)]",
              ].join(" ")}
              priority
            />

            <div className="leading-none">
              <span
                className={[
                  "block text-sm font-bold uppercase tracking-[0.18em] transition-colors duration-500",
                  scrolled ? "text-[#4A2200]" : "text-white",
                ].join(" ")}
              >
                ECSACOG
              </span>

              <span
                className={[
                  "block text-[10px] tracking-widest transition-colors duration-500",
                  scrolled ? "text-[#6E4A2F]" : "text-white/75",
                ].join(" ")}
              >
                Graduation Ceremony &amp; Scientific Conference 2026
              </span>
            </div>
          </Link>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={[
                  "relative text-[13px] font-medium tracking-wide transition-colors duration-300",
                  "after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full",
                  scrolled
                    ? "text-[#5C4635] hover:text-[#4A2200]"
                    : "text-white/90 hover:text-[#FDE7D8]",
                ].join(" ")}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#registration"
              className={[
                "hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2 text-[13px] font-semibold tracking-wide transition-all duration-300",
                scrolled
                  ? "bg-[#F5661F] text-white shadow-md hover:bg-[#D95516] hover:shadow-[0_10px_30px_rgba(245,102,31,0.22)]"
                  : "border border-white/35 bg-white/12 text-white backdrop-blur-sm hover:bg-white/20",
              ].join(" ")}
            >
              Register Interest
            </a>

            <button
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="relative flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-md lg:hidden"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={[
                    "block h-0.5 w-5 rounded-full transition-all duration-300",
                    scrolled ? "bg-[#4A2200]" : "bg-white",
                    i === 0 && menuOpen ? "translate-y-[7px] rotate-45" : "",
                    i === 1 && menuOpen ? "scale-x-0 opacity-0" : "",
                    i === 2 && menuOpen ? "-translate-y-[7px] -rotate-45" : "",
                  ].join(" ")}
                />
              ))}
            </button>
          </div>
        </div>
      </header>

      <div
        aria-hidden={!menuOpen}
        className={[
          "fixed inset-0 z-40 flex flex-col bg-[rgba(248,244,238,0.96)] backdrop-blur-lg transition-all duration-500 lg:hidden",
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        ].join(" ")}
      >
        <div className="h-20 shrink-0" />

        <nav className="flex flex-1 flex-col items-center justify-center gap-1 px-8">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: menuOpen ? `${i * 50}ms` : "0ms" }}
              className={[
                "w-full border-b border-[#4A2200]/8 py-4 text-center text-lg font-medium tracking-wide text-[#4A2200] transition-all duration-300 hover:text-[#F5661F]",
                menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              ].join(" ")}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#registration"
            onClick={() => setMenuOpen(false)}
            style={{
              transitionDelay: menuOpen ? `${navLinks.length * 50 + 50}ms` : "0ms",
            }}
            className={[
              "mt-8 w-full rounded-full bg-[#F5661F] py-3.5 text-center text-sm font-semibold tracking-widest text-white shadow-lg transition-all duration-300 hover:bg-[#D95516] hover:shadow-[0_10px_30px_rgba(245,102,31,0.22)]",
              menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            ].join(" ")}
          >
            Register Interest
          </a>
        </nav>
      </div>
    </>
  );
}