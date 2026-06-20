import { Phone, MessageCircle, Clock, MapPin } from "lucide-react";
import { Crest, JaaliDivider } from "./Motifs";

export function Contact() {
  return (
    <section id="contact" className="relative bg-maroon-deep text-cream py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 jaali-bg opacity-[0.12] pointer-events-none" />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center">
        <Crest className="w-14 h-14 text-gold-bright mx-auto mb-6" />
        <p className="uppercase text-xs sm:text-sm tracking-[0.35em] text-gold-pale mb-3">
          Reserve Your Thali
        </p>
        <h2
          className="font-display text-3xl sm:text-5xl mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Order This Month&apos;s Darbar
        </h2>
        <JaaliDivider className="w-40 h-5 text-gold mx-auto mb-10" />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href="https://wa.me/919785605663"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold-bright text-maroon-deep font-semibold px-8 py-4 text-sm tracking-wide hover:bg-cream transition-colors w-full sm:w-auto justify-center"
          >
            <img src="/images/whatsapp.png" alt="WhatsApp" className="w-5 h-5 object-contain" />
            Message on WhatsApp
          </a>
          <a
            href="tel:9785605663"
            className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-8 py-4 text-sm tracking-wide hover:border-gold-bright hover:text-gold-bright transition-colors w-full sm:w-auto justify-center"
          >
            <Phone className="w-4 h-4" />
            9785605663
          </a>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 text-left max-w-xl mx-auto">
          <div className="flex items-start gap-3 rounded-xl border border-gold/20 bg-maroon/30 px-5 py-4">
            <Clock className="w-4 h-4 text-gold-bright mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm text-cream-dim/90 font-medium mb-0.5">
                Delivery Hours
              </p>
              <p className="text-xs text-cream-dim/60">
                Lunch 12:00–1:30 PM · Dinner 7:00–8:30 PM
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-gold/20 bg-maroon/30 px-5 py-4">
            <MapPin className="w-4 h-4 text-gold-bright flex-shrink-0" />
            <div>
              <p className="text-sm text-cream-dim/90 font-medium mb-1.5">
                Also Available On
              </p>
              <div className="flex items-center gap-3.5">
                <img src="/images/swiggy.png" alt="Swiggy" className="h-6 object-contain" />
                <img src="/images/zomato.png" alt="Zomato" className="h-6 object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-cream-dim/60 py-12 border-t border-gold/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <p
            className="text-sm font-display text-cream font-medium tracking-wide"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Rajputana <span className="text-gold-bright">Darbar</span>
          </p>
          <p className="text-xs text-cream-dim/40">
            © {new Date().getFullYear()} Rajputana Darbar. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-cream-dim/75 font-medium">
          <a href="/privacy-policy" className="hover:text-gold-bright transition-colors">
            Privacy Policy
          </a>
          <a href="/terms-and-conditions" className="hover:text-gold-bright transition-colors">
            Terms & Conditions
          </a>
          <a href="/refund-policy" className="hover:text-gold-bright transition-colors">
            Refund & Cancellation
          </a>
          <a href="/#contact" className="hover:text-gold-bright transition-colors">
            Contact Us
          </a>
        </div>

        <p className="text-xs tracking-wider text-gold-pale/40 italic">
          Good Food · Good Mood
        </p>
      </div>
    </footer>
  );
}
