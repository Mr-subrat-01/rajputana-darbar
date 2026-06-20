"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Crest } from "./Motifs";

const links = [
  { href: "#menu", label: "This Week's Darbar" },
  { href: "#plans", label: "Plans" },
  { href: "#about", label: "Our Kitchen" },
  { href: "#contact", label: "Order" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-maroon-deep/95 backdrop-blur shadow-[0_2px_20px_rgba(0,0,0,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between h-16 sm:h-20">
        <a href="#top" className="flex items-center gap-2.5 text-cream group">
          <Crest className="w-8 h-8 sm:w-9 sm:h-9 text-gold-bright group-hover:rotate-[8deg] transition-transform duration-500" />
          <span
            className="font-display text-lg sm:text-xl tracking-wide leading-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Rajputana <span className="text-gold-bright">Darbar</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm tracking-wide text-cream-dim hover:text-gold-bright transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="tel:9785605663"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-gold/60 px-4 py-2 text-sm text-gold-bright hover:bg-gold hover:text-maroon-deep transition-colors"
        >
          <Phone className="w-3.5 h-3.5" />
          9785605663
        </a>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden text-cream"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-maroon-deep border-t border-gold/20 px-5 py-4 flex flex-col gap-4 animate-rise">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-cream-dim text-base"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:9785605663"
            className="inline-flex items-center gap-2 text-gold-bright text-base mt-1"
          >
            <Phone className="w-4 h-4" /> Call 9785605663
          </a>
        </div>
      )}
    </header>
  );
}
