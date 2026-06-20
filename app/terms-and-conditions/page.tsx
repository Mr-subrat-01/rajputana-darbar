import { Crest, JaaliDivider } from "@/components/Motifs";

export default function TermsAndConditions() {
  return (
    <main className="flex-1 bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <Crest className="w-14 h-14 text-maroon mx-auto mb-4" />
          <h1
            className="font-display text-3xl sm:text-5xl text-maroon-deep mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Terms & Conditions
          </h1>
          <p className="text-xs uppercase tracking-[0.2em] text-maroon/60">
            Last Updated: June 2026
          </p>
          <JaaliDivider className="w-40 h-5 text-gold mx-auto mt-4" />
        </div>

        <div className="prose prose-stone max-w-none text-ink/80 space-y-6 text-sm sm:text-base leading-relaxed">
          <p>
            Welcome to <strong>Rajputana Darbar</strong>. These Terms & Conditions outline the rules and regulations for the use of Rajputana Darbar&apos;s Website and subscription tiffin services.
          </p>
          <p>
            By accessing this website and/or subscribing to our tiffin services, we assume you accept these Terms & Conditions in full. Do not continue to use Rajputana Darbar&apos;s website or services if you do not agree to all of the terms and conditions stated on this page.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            1. Tiffin Services & Subscription Plans
          </h2>
          <p>
            Rajputana Darbar offers monthly meal subscription plans delivered directly to subscribers in our designated delivery zones:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Normal Plan (₹3500/month):</strong> Includes daily lunch and dinner, 7 days a week, featuring rotating dal, sabzi, roti thalis, and weekend biryani specials.</li>
            <li><strong>Premium Plan (₹4000/month):</strong> Upgraded thalis containing richer mains (paneer, egg, non-veg options), daily sweets/desserts, Sunday dum biryani with chutney spread, and priority delivery slotting.</li>
          </ul>
          <p>
            Subscriptions are prepaid and run for a 30-day billing cycle starting from the day of first meal delivery.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            2. Delivery Schedule & Logistics
          </h2>
          <p>
            Meals are cooked fresh daily and delivered within the following designated time windows:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Lunch Delivery:</strong> 12:00 PM – 1:30 PM</li>
            <li><strong>Dinner Delivery:</strong> 7:00 PM – 8:30 PM</li>
          </ul>
          <p>
            While we strive to deliver all meals within the designated windows, delivery times may vary slightly due to traffic, weather, or other unavoidable situations. Subscribers are responsible for providing correct addresses and ensuring someone is available to receive the tiffin.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            3. Pausing & Modifying Subscriptions
          </h2>
          <p>
            We understand that subscribers may travel or miss meals. You can pause your subscription or skip specific meals under the following conditions:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Lunch Pause Notification:</strong> Must notify us by or before <strong>9:00 AM</strong> on the day of delivery.</li>
            <li><strong>Dinner Pause Notification:</strong> Must notify us by or before <strong>4:00 PM</strong> on the day of delivery.</li>
          </ul>
          <p>
            Notifications received after these cut-off times will not be eligible for adjustment, and the meal will be cooked and dispatched as scheduled. Skipped/paused meals will extend the duration of your 30-day subscription cycle accordingly.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            4. Payments & Billing
          </h2>
          <p>
            All subscription plans must be paid in full in advance before delivery commences. Payments can be processed via UPI, bank transfer, or online payment links provided by our support team. Prices are subject to revision, but active subscriptions will not be affected until their next renewal cycle.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            5. User Conduct & Messaging Consent
          </h2>
          <p>
            By subscribing, you agree to receive transaction details, service updates, menu announcements, and support chats on your registered phone number via WhatsApp or SMS. You agree to maintain respectful communication with our delivery personnel and customer support team.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            6. Limitation of Liability
          </h2>
          <p>
            Rajputana Darbar prepares all meals under strict hygiene conditions. However, customers with specific food allergies or dietary restrictions must notify us prior to subscribing. Rajputana Darbar will not be held liable for adverse reactions to food ingredients if allergies were not disclosed in writing beforehand.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            7. Contact Information
          </h2>
          <p>
            If you have any questions or concerns regarding our terms and conditions, please reach out to us:
          </p>
          <div className="bg-cream-dim/60 border border-maroon/15 rounded-xl p-6 mt-4">
            <p className="font-semibold text-maroon-deep mb-1">Rajputana Darbar</p>
            <p className="text-sm">Jaipur, Rajasthan, India</p>
            <p className="text-sm mt-2"><strong>Phone / WhatsApp:</strong> +91 9785605663</p>
            <p className="text-sm"><strong>Email:</strong> support@rajputanadarbar.com</p>
          </div>
        </div>

        <div className="text-center mt-12">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-maroon-deep text-cream font-semibold px-6 py-3 text-sm tracking-wide hover:bg-gold hover:text-maroon-deep transition-all duration-300"
          >
            Back to Home
          </a>
        </div>
      </div>
    </main>
  );
}
