import { ChefHat, Truck, ShieldCheck, Leaf, Star } from "lucide-react";
import { JaaliDivider } from "./Motifs";

const features = [
  {
    icon: ChefHat,
    title: "Daily Fresh Cooking",
    desc: "Every thali is cooked the same day it's served — nothing pre-made, nothing reheated.",
  },
  {
    icon: Truck,
    title: "Home Delivery",
    desc: "Lunch and dinner arrive on schedule, right to your door, on Swiggy, Zomato or direct.",
  },
  {
    icon: ShieldCheck,
    title: "Hygienic Packaging",
    desc: "Sealed steel tiffins and food-safe containers, packed with care in our kitchen.",
  },
  {
    icon: Leaf,
    title: "Veg & Non-Veg",
    desc: "Choose your spread — both options run through the week, every week.",
  },
  {
    icon: Star,
    title: "Weekly Specials",
    desc: "Biryani Sundays, Chole Bhature Fridays — the menu changes so your plate never gets boring.",
  },
];

export function About() {
  return (
    <section id="about" className="relative bg-cream-dim py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center mb-14">
          <p className="uppercase text-xs sm:text-sm tracking-[0.35em] text-maroon mb-3">
            Our Kitchen
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl text-maroon-deep mb-4 text-balance"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Swaad jo dil se banaye, seva jo dil tak pahunchaye.
          </h2>
          <JaaliDivider className="w-40 h-5 text-gold mx-auto" />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-gold/10 rounded-2xl filter blur-2xl opacity-75 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <div className="relative rounded-2xl overflow-hidden border border-gold bg-maroon-deep shadow-2xl">
              <img
                src="/images/menus/general-promo-poster.jpeg"
                alt="Rajputana Darbar Monthly Tiffin Center Poster"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
              {features.map(({ icon: Icon, title, desc }, idx) => (
                <div
                  key={title}
                  className={`group rounded-2xl border border-maroon/10 bg-white/70 p-6 hover:border-gold hover:-translate-y-1 transition-all duration-300 ${
                    idx === 4 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-maroon-deep flex items-center justify-center mb-4 group-hover:bg-gold-bright transition-colors duration-300">
                    <Icon className="w-5 h-5 text-gold-bright group-hover:text-maroon-deep transition-colors duration-300" />
                  </div>
                  <h3 className="font-medium text-maroon-deep mb-1.5 text-[15px]">
                    {title}
                  </h3>
                  <p className="text-sm text-ink/60 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
