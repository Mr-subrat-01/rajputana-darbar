import { Phone, MessageCircle } from "lucide-react";
import { Crest, CornerFlourish } from "./Motifs";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-maroon-deep text-cream pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* ambient jaali texture */}
      <div className="absolute inset-0 jaali-bg opacity-40 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,161,74,0.16), transparent 60%)",
        }}
      />

      <CornerFlourish className="absolute top-6 left-5 sm:top-10 sm:left-10 w-14 h-14 sm:w-20 sm:h-20 text-gold/50" />
      <CornerFlourish className="absolute top-6 right-5 sm:top-10 sm:right-10 w-14 h-14 sm:w-20 sm:h-20 text-gold/50 scale-x-[-1]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 flex flex-col items-center text-center">
        <Crest className="w-16 h-16 sm:w-20 sm:h-20 text-gold-bright mb-6 animate-seal" />

        <p
          className="uppercase text-xs sm:text-sm tracking-[0.35em] text-gold-pale mb-4 animate-rise"
          style={{ animationDelay: "0.1s" }}
        >
          Monthly Tiffin Center
        </p>

        <h1
          className="font-display text-balance text-4xl sm:text-6xl lg:text-7xl leading-[1.05] mb-5 animate-rise"
          style={{ fontFamily: "var(--font-display)", animationDelay: "0.18s" }}
        >
          Rajputana <span className="text-gold-bright">Darbar</span>
        </h1>

        <p
          className="font-serif italic text-xl sm:text-2xl text-cream-dim mb-2 animate-rise"
          style={{ fontFamily: "var(--font-serif)", animationDelay: "0.26s" }}
        >
          Ghar jaisa swaad, roz ki behtar shuruaat.
        </p>
        <p
          className="text-sm sm:text-base text-cream-dim/80 max-w-xl mb-10 animate-rise"
          style={{ animationDelay: "0.32s" }}
        >
          A royal thali, ladled out fresh every single day — home-style
          Rajasthani cooking delivered straight to your door, lunch and
          dinner, all month long.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center gap-4 animate-rise"
          style={{ animationDelay: "0.4s" }}
        >
          <a
            href="#plans"
            className="inline-flex items-center gap-2 rounded-full bg-gold-bright text-maroon-deep font-semibold px-7 py-3.5 text-sm tracking-wide shadow-[0_8px_24px_rgba(232,199,102,0.25)] hover:bg-cream transition-colors"
          >
            See Monthly Plans
          </a>
          <a
            href="https://wa.me/919785605663"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-7 py-3.5 text-sm tracking-wide text-cream hover:border-gold-bright hover:text-gold-bright transition-colors"
          >
            <img src="/images/whatsapp.png" alt="WhatsApp" className="w-4 h-4 object-contain" />
            WhatsApp Us
          </a>
          <a
            href="tel:9785605663"
            className="inline-flex items-center gap-2 text-sm tracking-wide text-cream-dim hover:text-gold-bright transition-colors"
          >
            <Phone className="w-4 h-4" />
            9785605663
          </a>
        </div>
      </div>
    </section>
  );
}
