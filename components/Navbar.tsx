"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { Crest } from "./Motifs";

const links = [
  { href: "/#menu", label: "Today's Menu" },
  { href: "/#plans", label: "Tiffin Plans" },
  { href: "/#about", label: "About Us" },
  { href: "/#contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isHome = pathname === "/";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        open
          ? "bg-transparent"
          : !isHome || scrolled
          ? "bg-maroon-deep/95 backdrop-blur shadow-[0_2px_20px_rgba(0,0,0,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between h-16 sm:h-20">
        <a href="/" className="flex items-center gap-2.5 text-cream group">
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
          className="md:hidden text-cream z-50 relative p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="w-6 h-6 text-gold-bright" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden fixed inset-0 z-40 bg-maroon-deep/98 backdrop-blur-md flex flex-col justify-center items-center px-6 py-20 animate-rise">
          <div className="absolute inset-0 jaali-bg opacity-[0.08] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center justify-center gap-8 text-center w-full my-auto">
            <Crest className="w-16 h-16 text-gold-bright/35 mb-2 animate-pulse" />
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl tracking-wider text-cream-dim hover:text-gold-bright transition-all duration-300 hover:scale-105 active:scale-95"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {l.label}
              </a>
            ))}
            <div className="w-24 h-px bg-gold/30 my-2" />
            <a
              href="tel:9785605663"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3 text-gold-bright text-lg hover:bg-gold hover:text-maroon-deep transition-all duration-300"
            >
              <Phone className="w-4 h-4" /> 9785605663
            </a>

            <div className="flex items-center gap-5 mt-4 bg-white/5 px-5 py-2.5 rounded-2xl border border-white/10 shadow-inner">
              <a href="https://wa.me/919785605663" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform active:scale-95">
                <img src="/images/whatsapp.png" alt="WhatsApp" className="h-6 object-contain" />
              </a>
              <span className="w-px h-4 bg-gold/30" />
              <img src="/images/swiggy.png" alt="Swiggy" className="h-6 object-contain" />
              <span className="w-px h-4 bg-gold/30" />
              <img src="/images/zomato.png" alt="Zomato" className="h-6 object-contain" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
