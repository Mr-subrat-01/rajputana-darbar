"use client";

import { useState, useMemo } from "react";
import { UtensilsCrossed, Moon, ExternalLink } from "lucide-react";
import { weekMenu } from "@/lib/menu-data";
import { JaaliDivider } from "./Motifs";

function getTodayIndex() {
  // JS: 0=Sunday..6=Saturday -> map to 0=Monday..6=Sunday
  const d = new Date().getDay();
  return (d + 6) % 7;
}

export function WeeklyMenu() {
  const todayIdx = useMemo(() => getTodayIndex(), []);
  const [activeIdx, setActiveIdx] = useState(todayIdx);
  const [plan, setPlan] = useState<"normal" | "premium">("premium");

  const active = weekMenu[activeIdx];
  const meal = active[plan];

  const menuImgSrc = plan === "premium" ? "/images/menus/premium-weekly-menu.jpeg" : "/images/menus/normal-weekly-menu.jpeg";

  return (
    <section id="menu" className="relative bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <p className="uppercase text-xs sm:text-sm tracking-[0.35em] text-maroon mb-3">
            The Weekly Darbar
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl text-maroon-deep mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            This Week&apos;s Thali Calendar
          </h2>
          <JaaliDivider className="w-40 h-5 text-gold mx-auto" />
        </div>

        {/* plan toggle */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-full border border-maroon/20 bg-white/60 p-1">
            {(["normal", "premium"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPlan(p)}
                className={`px-5 sm:px-6 py-2 rounded-full text-sm tracking-wide capitalize transition-colors ${plan === p
                  ? "bg-maroon-deep text-cream"
                  : "text-maroon-deep/70 hover:text-maroon-deep"
                  }`}
              >
                {p} plan
              </button>
            ))}
          </div>
        </div>

        {/* day selector - court calendar strip */}
        <div className="flex gap-2 overflow-x-auto scrollbar-thin pt-3 pb-3 mb-8 sm:justify-center">
          {weekMenu.map((d, i) => {
            const isActive = i === activeIdx;
            const isToday = i === todayIdx;

            return (
              <button
                key={d.day}
                onClick={() => setActiveIdx(i)}
                className={`relative px-6 py-3 rounded-xl text-sm font-medium tracking-wide transition-all duration-300 min-w-[70px] ${
                  isActive
                    ? "bg-maroon-deep text-cream shadow-md"
                    : "bg-white/60 text-maroon hover:bg-white hover:text-maroon-deep border border-maroon/10"
                }`}
              >
                {isToday && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-gold text-maroon-deep text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold shadow-sm whitespace-nowrap">
                    Today
                  </span>
                )}
                {d.day.substring(0, 3)}
              </button>
            );
          })}
        </div>

        {/* active day's menu card detail */}
        <div className="relative rounded-3xl border border-gold bg-maroon-deep p-6 sm:p-10 shadow-2xl text-cream overflow-hidden">
          <div className="absolute inset-0 jaali-bg opacity-10 pointer-events-none" />
          <div className="relative">
            <h3
              className="font-display text-2xl sm:text-3xl text-gold-bright mb-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {active.day}
            </h3>
            <p className="text-xs uppercase tracking-[0.25em] text-cream-dim/70 mb-7">
              {plan === "premium" ? "Premium Darbar Thali" : "Normal Darbar Thali"}
            </p>

            <div className="grid lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-3 text-gold-pale">
                    <UtensilsCrossed className="w-4 h-4" />
                    <span className="text-sm uppercase tracking-wider">Lunch</span>
                  </div>
                  <ul className="space-y-2">
                    {meal.lunch.map((item) => (
                      <li
                        key={item}
                        className="text-cream-dim text-[15px] sm:text-base leading-snug flex gap-2"
                      >
                        <span className="text-gold-bright">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3 text-gold-pale">
                    <Moon className="w-4 h-4" />
                    <span className="text-sm uppercase tracking-wider">Dinner</span>
                  </div>
                  <ul className="space-y-2">
                    {meal.dinner.map((item) => (
                      <li
                        key={item}
                        className="text-cream-dim text-[15px] sm:text-base leading-snug flex gap-2"
                      >
                        <span className="text-gold-bright">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-gold/30 bg-maroon/20 shadow-inner group">
                <img
                  src="/images/rajasthani_thali.png"
                  alt="Thali of the Day"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/80 via-transparent to-transparent flex items-end p-4">
                  <p className="text-xs uppercase tracking-widest text-gold-bright font-semibold">
                    Thali of the Day
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-xs sm:text-sm text-maroon-deep font-semibold mt-6 tracking-wide">
          Lunch 12:00 PM – 1:30 PM &nbsp;·&nbsp; Dinner 7:00 PM – 8:30 PM
        </p>

        <div className="flex justify-center mt-4">
          <a
            href={menuImgSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-maroon-deep/30 px-5 py-2 text-sm text-maroon-deep hover:bg-maroon-deep hover:text-cream transition-all duration-300 shadow-sm font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            View Full Menu Card
          </a>
        </div>
      </div>
    </section>
  );
}
