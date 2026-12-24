import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";
import { BUSINESS_INFO } from "@/lib/seo/constants";

export const metadata: Metadata = buildMetadata({
  title: "Refund & Cancellation Policy — Craftly Studio",
  description:
    "Read the Refund and Cancellation Policy for Craftly Studio — covering project deposits, milestone payments, cancellations, and refund eligibility.",
  path: "/refund-policy",
  noIndex: false,
  keywords: [
    "Craftly Studio refund policy",
    "Craftly Studio cancellation policy",
    "web development agency Vapi refund policy",
  ],
});

const lastUpdated = "December 2026";

export default function RefundPolicyPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      <h1 className="font-display text-4xl md:text-5xl font-semibold text-on-surface mb-3 tracking-tight">
        Refund &amp; Cancellation Policy
      </h1>
      <p className="text-base font-medium text-on-surface mb-8">
        Last updated: {lastUpdated}
      </p>

      <div className="space-y-8 text-on-surface-variant text-sm md:text-base leading-relaxed">
        {/* 1. Overview */}
        <section id="overview">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            1. Overview
          </h2>
          <p className="mb-4">
            This Refund &amp; Cancellation Policy applies to all website
            development, e-commerce, custom web application, SEO, AI automation,
            and design services provided by{" "}
            <strong className="text-on-surface">{BUSINESS_INFO.legalName}</strong>.
          </p>
          <p>
            By engaging our services or submitting a payment, you agree to the
            terms set out in this policy alongside our{" "}
            <Link href="/terms" className="underline text-on-surface hover:text-accent">
              Terms of Service
            </Link>
            .
          </p>
        </section>

        {/* 2. Project Deposits & Milestone Payments */}
        <section id="deposits-and-milestones">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            2. Project Deposits &amp; Milestone Payments
          </h2>
          <p>
            Custom digital projects are billed in structured stages (such as an
            initial project deposit and subsequent milestone payments) as agreed
            in your written proposal or invoice. Initial deposits reserve
            dedicated engineering and design capacity and cover discovery,
            planning, and initial setup work.
          </p>
        </section>

        {/* 3. Eligible Refund Scenarios */}
        <section id="eligible-refunds">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            3. Eligible Refund Scenarios
          </h2>
          <p className="mb-4">
            Refund requests are reviewed fairly on a case-by-case basis and may
            be approved in the following situations:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong className="text-on-surface">Before Work Begins:</strong>{" "}
              If you cancel a project in writing before discovery, design, or
              development work has started, we may refund the deposit minus any
              payment processing or administrative fees.
            </li>
            <li>
              <strong className="text-on-surface">Duplicate or Billing Errors:</strong>{" "}
              Any duplicate payment or verified overcharge will be refunded in
              full.
            </li>
            <li>
              <strong className="text-on-surface">Failure to Deliver Agreed Scope:</strong>{" "}
              If {BUSINESS_INFO.legalName} is unable to deliver the core
              functionalities explicitly agreed in the signed scope of work and
              cannot resolve the issue within a reasonable cure period.
            </li>
          </ul>
        </section>

        {/* 4. Non-Refundable Items */}
        <section id="non-refundable">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            4. Non-Refundable Items
          </h2>
          <p className="mb-4">
            The following payments are non-refundable once incurred or
            completed:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Completed project milestones, approved design mockups, or
              delivered code/assets.
            </li>
            <li>
              Third-party costs purchased on your behalf (including domain
              registrations, hosting plans, SSL certificates, stock assets,
              software licenses, or API credits).
            </li>
            <li>
              Ongoing monthly retainers (such as SEO, maintenance, or hosting
              support) for periods in which work has already been performed.
            </li>
            <li>
              Delays or cancellations resulting from missing client content,
              delayed feedback, or change of mind after work has progressed.
            </li>
          </ul>
        </section>

        {/* 5. Cancellation Terms */}
        <section id="cancellation">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            5. Cancellation Terms
          </h2>
          <p className="mb-4">
            Either party may request cancellation of an ongoing project by
            providing written notice via email. Upon cancellation:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Work will stop immediately upon receipt of written cancellation
              notice.
            </li>
            <li>
              You will be invoiced only for work completed up to the
              cancellation date, and any unused portion of an advance payment
              beyond completed work may be refunded at our discretion.
            </li>
            <li>
              For monthly retainer services, cancellations must be requested at
              least 7 days before the next billing cycle to avoid renewal
              charges.
            </li>
          </ul>
        </section>

        {/* 6. How to Request a Refund */}
        <section id="how-to-request">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            6. How to Request a Refund
          </h2>
          <p>
            To request a cancellation or refund, please email{" "}
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="underline text-on-surface hover:text-accent"
            >
              {BUSINESS_INFO.email}
            </a>{" "}
            within 14 days of the payment or milestone issue, including your
            name, business name, invoice number, and a brief explanation of your
            request.
          </p>
        </section>

        {/* 7. Processing Time */}
        <section id="processing-time">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            7. Processing Time
          </h2>
          <p>
            We review all refund requests within 5 business days. Approved
            refunds are issued to the original payment method within 7&ndash;10
            business days, depending on your bank or payment provider.
          </p>
        </section>

        {/* 8. Contact Us */}
        <section id="contact-us">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            8. Contact Us
          </h2>
          <p>
            If you have any questions about this Refund &amp; Cancellation
            Policy, please contact us by email:{" "}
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
