import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";
import { BUSINESS_INFO } from "@/lib/seo/constants";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy — Craftly Studio",
  description:
    "Read the Privacy Policy for Craftly Studio — how we collect, use, store, and protect your information.",
  path: "/privacy",
  noIndex: false,
  keywords: [
    "Craftly Studio privacy policy",
    "web development agency Vapi privacy policy",
    "Craftly Studio data protection",
  ],
});

const lastUpdated = "December 2026";

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      <h1 className="font-display text-4xl md:text-5xl font-semibold text-on-surface mb-3 tracking-tight">
        Privacy Policy
      </h1>
      <p className="text-base font-medium text-on-surface mb-8">
        Last updated: {lastUpdated}
      </p>

      <div className="space-y-8 text-on-surface-variant text-sm md:text-base leading-relaxed">
        {/* 1. Introduction */}
        <section id="introduction">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            1. Introduction
          </h2>
          <p className="mb-4">
            <strong className="text-on-surface">{BUSINESS_INFO.legalName}</strong>{" "}
            (&ldquo;us&rdquo;, &ldquo;we&rdquo;, or &ldquo;our&rdquo;) operates
            our website and digital services (&ldquo;Service&rdquo;). This
            Privacy Policy explains how we collect, use, and protect your
            information when you use our Service.
          </p>
          <p>
            By using the Service, you agree to this policy alongside our{" "}
            <Link href="/terms" className="underline text-on-surface hover:text-accent">
              Terms of Service
            </Link>
            .
          </p>
        </section>

        {/* 2. Information We Collect */}
        <section id="information-we-collect">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            2. Information We Collect
          </h2>
          <p className="mb-4">
            <strong className="text-on-surface">Personal Data:</strong>{" "}
            Information you voluntarily provide through contact forms, audit
            requests, or email, such as your name, email address, phone number,
            company name, and project details.
          </p>
          <p className="mb-4">
            <strong className="text-on-surface">Usage Data:</strong> Technical
            data sent automatically by your browser, including IP address,
            browser type and version, pages visited, and timestamps.
          </p>
          <p>
            <strong className="text-on-surface">Cookies:</strong> Small files
            used to remember preferences and understand site traffic. You can
            disable cookies in your browser settings at any time.
          </p>
        </section>

        {/* 3. How We Use Information */}
        <section id="how-we-use-information">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            3. How We Use Information
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To operate, maintain, and improve our website and services.</li>
            <li>
              To respond to website audit requests, project inquiries, and
              support messages.
            </li>
            <li>To send service or project updates when requested.</li>
            <li>
              To monitor site performance, detect technical issues, and fulfill
              contractual or legal obligations.
            </li>
          </ul>
        </section>

        {/* 4. Data Sharing & Service Providers */}
        <section id="data-sharing">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            4. Data Sharing &amp; Service Providers
          </h2>
          <p className="mb-4">
            We do not sell or rent your personal data. We share information only
            with trusted third-party providers (such as cloud hosting, database,
            email delivery, and analytics services) strictly as needed to
            operate the Service, or when required by law.
          </p>
        </section>

        {/* 5. Data Retention & Security */}
        <section id="retention-and-security">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            5. Data Retention &amp; Security
          </h2>
          <p>
            We retain personal data only as long as necessary to fulfill the
            purposes in this policy or comply with legal obligations. While we
            use commercially reasonable safeguards to protect your data, no
            method of internet transmission or electronic storage is 100% secure.
          </p>
        </section>

        {/* 6. External Links */}
        <section id="external-links">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            6. External Links
          </h2>
          <p>
            Our Service may link to third-party websites we do not operate. We
            are not responsible for the content or privacy practices of those
            sites and encourage you to review their policies.
          </p>
        </section>

        {/* 7. Children's Privacy */}
        <section id="childrens-privacy">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            7. Children&apos;s Privacy
          </h2>
          <p>
            Our Service is not intended for anyone under 18 years of age, and we
            do not knowingly collect personal data from minors. If you believe a
            minor has provided us with personal data, please contact us so we
            can remove it.
          </p>
        </section>

        {/* 8. Changes to This Policy */}
        <section id="changes">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            8. Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy periodically by posting the
            revised version on this page and updating the &ldquo;Last
            updated&rdquo; date above.
          </p>
        </section>

        {/* 9. Contact Us */}
        <section id="contact-us">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            9. Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us at{" "}
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="underline text-on-surface hover:text-accent"
            >
              {BUSINESS_INFO.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
