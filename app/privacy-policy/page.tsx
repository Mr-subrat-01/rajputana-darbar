import { Crest, JaaliDivider } from "@/components/Motifs";

export default function PrivacyPolicy() {
  return (
    <main className="flex-1 bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center mb-12">
          <Crest className="w-14 h-14 text-maroon mx-auto mb-4" />
          <h1
            className="font-display text-3xl sm:text-5xl text-maroon-deep mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Privacy Policy
          </h1>
          <p className="text-xs uppercase tracking-[0.2em] text-maroon/60">
            Last Updated: June 2026
          </p>
          <JaaliDivider className="w-40 h-5 text-gold mx-auto mt-4" />
        </div>

        <div className="prose prose-stone max-w-none text-ink/80 space-y-6 text-sm sm:text-base leading-relaxed">
          <p>
            At <strong>Rajputana Darbar</strong>, accessible from our website, one of our main priorities is the privacy of our visitors and subscribers. This Privacy Policy document contains types of information that is collected and recorded by Rajputana Darbar and how we use it.
          </p>
          <p>
            If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at <strong>support@rajputanadarbar.com</strong> or via phone/WhatsApp at <strong>+91 9785605663</strong>.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            1. Information We Collect
          </h2>
          <p>
            We collect personal information that you voluntarily provide to us when you subscribe to our tiffin plans or contact us. This information may include:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Personal Identifiers:</strong> Name, contact number (including WhatsApp numbers), and email address.</li>
            <li><strong>Delivery Information:</strong> Physical delivery address, residential or office landmarks, and delivery instructions.</li>
            <li><strong>Transaction Information:</strong> Details about your subscribed plans (Normal or Premium), subscription status, payments, and delivery history.</li>
          </ul>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            2. How We Use Your Information
          </h2>
          <p>
            We use the information we collect in various ways, including to:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Provide, operate, and maintain our daily tiffin delivery service.</li>
            <li>Process your monthly subscriptions, payments, and manage cancellations.</li>
            <li>Deliver your meals to the specified addresses on time.</li>
            <li>Communicate with you directly or through our customer service team.</li>
            <li>Send you updates, menu calendars, order confirmations, and service announcements.</li>
          </ul>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            3. WhatsApp & Mobile Communications
          </h2>
          <p>
            By subscribing to our services and providing your mobile number, you consent to receive transactional and operational updates from Rajputana Darbar via WhatsApp and SMS messages. These communications include:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Weekly meal plan updates and daily menu spotlights.</li>
            <li>Subscription reminders and billing details.</li>
            <li>Delivery status updates and chat support.</li>
          </ul>
          <p>
            We do not use your WhatsApp contact details for unsolicited promotional spam. You can opt-out of WhatsApp communications at any time by replying &quot;STOP&quot; to our messages or contacting our support team, though doing so may affect our ability to notify you of delivery timings.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            4. Data Sharing & Third Parties
          </h2>
          <p>
            Rajputana Darbar values your privacy. We do not sell, trade, or rent your personal identification information to third parties. We may share information with trusted third-party service providers only to the extent necessary to:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Fulfill delivery logistics (e.g., sharing delivery addresses with delivery agents or integration platforms).</li>
            <li>Process secure payments (via RBI-compliant payment gateways).</li>
            <li>Comply with applicable local laws, regulations, or court orders.</li>
          </ul>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            5. Data Security
          </h2>
          <p>
            We adopt appropriate data collection, storage, and processing practices, and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information, contact numbers, and transaction records.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            6. Changes to This Privacy Policy
          </h2>
          <p>
            Rajputana Darbar reserves the right to update this privacy policy at any time. When we do, we will revise the updated date at the top of this page. We encourage subscribers to check this page frequently for any changes to stay informed about how we protect the personal information we collect.
          </p>

          <h2
            className="font-display text-xl sm:text-2xl text-maroon-deep mt-8 mb-3 font-semibold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            7. Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this website, please contact us at:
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
