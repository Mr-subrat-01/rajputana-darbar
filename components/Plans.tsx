"use client";

import { Check, ExternalLink } from "lucide-react";
import { JaaliDivider } from "./Motifs";

const normalIncludes = [
  "Lunch & dinner, 7 days a week",
  "Rotating dal, sabzi & roti thali",
  "Weekend biryani specials",
  "Home delivery available",
];

const premiumIncludes = [
  "Everything in Normal, upgraded",
  "Richer mains — paneer, egg & non-veg options",
  "Daily sweet or dessert add-on",
  "Sunday dum biryani + chatni spread",
  "Priority delivery slot",
];

export function Plans() {
  return (
    <section id="plans" className="relative bg-maroon-deep text-cream py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 jaali-bg opacity-[0.12] pointer-events-none" />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center mb-14">
          <p className="uppercase text-xs sm:text-sm tracking-[0.35em] text-gold-pale mb-3">
            Choose Your Seal
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl text-gold-bright mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Monthly Tiffin Subscription
          </h2>
          <JaaliDivider className="w-40 h-5 text-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch max-w-4xl mx-auto">
          {/* Normal */}
          <div className="relative rounded-2xl border border-gold/30 bg-maroon/40 p-8 sm:p-10 flex flex-col group transition-all duration-300 hover:border-gold/60">
            <span className="uppercase text-xs tracking-[0.35em] text-gold-pale/75 mb-4">
              Normal
            </span>
            <div className="flex items-baseline gap-1 mb-1">
              <span
                className="font-display text-5xl sm:text-6xl text-gold-bright"
                style={{ fontFamily: "var(--font-display)" }}
              >
                ₹3500
              </span>
            </div>
            <p className="text-gold-pale/50 text-sm mb-5">per month</p>

            <div className="relative h-36 sm:h-40 rounded-xl overflow-hidden mb-6 border border-gold/20 bg-maroon-deep/50">
              <img
                src="/images/normal_plan.png"
                alt="Normal Plan Thali"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/90 to-transparent" />
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {normalIncludes.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm sm:text-[15px] text-cream-dim">
                  <Check className="w-4 h-4 text-gold-bright flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/919785605663?text=Hi%2C%20I'd%20like%20to%20subscribe%20to%20the%20Normal%20plan%20(%E2%82%B93500%2Fmonth)."
              target="_blank"
              rel="noopener noreferrer"
              className="text-center rounded-full border border-gold/50 px-6 py-3 text-sm tracking-wide hover:bg-gold hover:text-maroon-deep hover:border-gold transition-colors"
            >
              Choose Normal
            </a>
            <a
              href="/images/menus/normal-weekly-menu.jpeg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 justify-center text-xs text-gold-pale hover:text-gold-bright underline mt-4 tracking-wide uppercase transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Full Menu Card
            </a>
          </div>

          {/* Premium - featured */}
          <div className="relative rounded-2xl border-2 border-gold-bright bg-gold-bright text-maroon-deep p-8 sm:p-10 flex flex-col group shadow-[0_18px_50px_rgba(0,0,0,0.3)]">
            <span className="absolute -top-3 right-6 bg-maroon-deep text-gold-bright text-[10px] uppercase tracking-[0.25em] px-3 py-1 rounded-full">
              Most Loved
            </span>
            <span className="uppercase text-xs tracking-[0.3em] text-maroon/70 mb-4">
              Premium
            </span>
            <div className="flex items-baseline gap-1 mb-1">
              <span
                className="font-display text-5xl sm:text-6xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                ₹4000
              </span>
            </div>
            <p className="text-maroon-deep/70 text-sm mb-5">per month</p>

            <div className="relative h-36 sm:h-40 rounded-xl overflow-hidden mb-6 border border-maroon-deep/20 bg-gold-bright/35">
              <img
                src="/images/premium_plan.png"
                alt="Premium Plan Thali"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gold-bright/90 to-transparent" />
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {premiumIncludes.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm sm:text-[15px]">
                  <Check className="w-4 h-4 text-maroon-deep flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/919785605663?text=Hi%2C%20I'd%20like%20to%20subscribe%20to%20the%20Premium%20plan%20(%E2%82%B94000%2Fmonth)."
              target="_blank"
              rel="noopener noreferrer"
              className="text-center rounded-full bg-maroon-deep text-cream px-6 py-3 text-sm tracking-wide hover:bg-ink transition-colors"
            >
              Choose Premium
            </a>
            <a
              href="/images/menus/premium-weekly-menu.jpeg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 justify-center text-xs text-maroon hover:text-maroon-deep underline mt-4 tracking-wide uppercase transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Full Menu Card
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
