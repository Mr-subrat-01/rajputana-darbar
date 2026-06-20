import { Crest, JaaliDivider } from "@/components/Motifs";

export default function RefundPolicy() {
  return (
    <main className="flex-1 bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <Crest className="w-14 h-14 text-maroon mx-auto mb-4" />
          <h1
            className="font-display text-3xl sm:text-5xl text-maroon-deep mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Refund & Cancellation Policy
          </h1>
          <p className="text-xs uppercase tracking-[0.2em] text-maroon/60">
            Last Updated: June 2026
          </p>
          <JaaliDivider className="w-40 h-5 text-gold mx-auto mt-4" />
        </div>

        <div className="prose prose-stone max-w-none text-ink/80 space-y-6 text-sm sm:text-base leading-relaxed">
          <p>
            At <strong>Rajputana Darbar</strong>, we want to ensure you have the best dining experience. We understand that plans change, and you may need to cancel your subscription or request a refund. This Refund & Cancellation Policy describes how we handle cancellations, paused plans, and refund requests.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            1. Subscription Cancellations
          </h2>
          <p>
            You can request to cancel your monthly subscription at any time. To cancel, please message us on WhatsApp at <strong>+91 9785605663</strong> or email us at <strong>support@rajputanadarbar.com</strong> with your registered contact number.
          </p>
          <p>
            Cancellations requested before the first meal of the billing cycle is prepared and dispatched will receive a full 100% refund.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            2. Refund Eligibility
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Before Service Starts:</strong> If you cancel your subscription before any meals have been delivered, you are eligible for a 100% refund.</li>
            <li><strong>Mid-Cycle Cancellations:</strong> If you choose to cancel your subscription mid-cycle (after deliveries have begun), refunds will not be issued in cash. However, you can transfer your remaining subscription days to a friend or family member in our delivery zone, or pause the plan for up to 60 days.</li>
            <li><strong>Service Disruptions:</strong> In the rare event that Rajputana Darbar is unable to deliver meals due to internal operational issues, weather disasters, or government restrictions, we will automatically credit the undelivered days to your next billing cycle or issue a pro-rata refund for those specific days.</li>
          </ul>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            3. Meal Pauses and Subscription Extensions
          </h2>
          <p>
            Instead of canceling, we encourage subscribers to pause their service when traveling or unavailable.
          </p>
          <p>
            When you pause a meal within the cut-off times (by 9:00 AM for lunch, and by 4:00 PM for dinner), the paused meals are not lost. Instead, they are credited forward, extending your 30-day billing cycle by the corresponding number of meals. Paused days are not eligible for cash refunds.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            4. Refund Processing Time
          </h2>
          <p>
            Once a refund is approved by our management team, the refund will be processed back to the original payment source (UPI, bank account, or debit/credit card) within <strong>5 to 7 business days</strong>, in compliance with standard banking timelines.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            5. Contact and Disputes
          </h2>
          <p>
            For any disputes, double payments, or billing issues, please contact us immediately so we can resolve the issue:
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
