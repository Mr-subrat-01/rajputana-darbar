import { Check } from "lucide-react";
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
            className="font-display text-3xl sm:text-5xl mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Monthly Meal Plans
          </h2>
          <JaaliDivider className="w-40 h-5 text-gold mx-auto" />
        </div>

        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
          {/* Normal */}
          <div className="relative rounded-2xl border border-gold/30 bg-maroon/40 p-8 sm:p-10 flex flex-col">
            <span className="uppercase text-xs tracking-[0.3em] text-gold-pale mb-4">
              Normal
            </span>
            <div className="flex items-baseline gap-1 mb-1">
              <span
                className="font-display text-5xl sm:text-6xl text-cream"
                style={{ fontFamily: "var(--font-display)" }}
              >
                ₹3500
              </span>
            </div>
            <p className="text-cream-dim/70 text-sm mb-7">per month</p>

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
          </div>

          {/* Premium - featured */}
          <div className="relative rounded-2xl border-2 border-gold-bright bg-gold-bright text-maroon-deep p-8 sm:p-10 flex flex-col shadow-[0_18px_50px_rgba(0,0,0,0.3)]">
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
            <p className="text-maroon-deep/70 text-sm mb-7">per month</p>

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
          </div>
        </div>
      </div>
    </section>
  );
}
