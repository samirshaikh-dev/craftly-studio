import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";
import { BUSINESS_INFO } from "@/lib/seo/constants";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service — Craftly Studio",
  description:
    "Read the Terms of Service for Craftly Studio — a web development and digital solutions agency in Vapi, Gujarat, India.",
  path: "/terms",
  noIndex: false,
  keywords: [
    "Craftly Studio terms of service",
    "Craftly Studio terms and conditions",
    "web development agency Vapi terms",
    "digital agency Gujarat terms and conditions",
    "Craftly Studio refund policy",
    "Craftly Studio governing law India",
  ],
});

const lastUpdated = "December 2026";

export default function TermsPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      <h1 className="font-display text-4xl md:text-5xl font-semibold text-on-surface mb-3 tracking-tight">
        Terms of Service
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
            These terms of service (&ldquo;Terms&rdquo;) as mentioned hereinabove
            govern the use of products and services provided by{" "}
            <strong className="text-on-surface">{BUSINESS_INFO.legalName}</strong>{" "}
            and its affiliates/group companies. All the applications, files,
            links, texts, contents and associated information as uploaded, saved
            or downloaded through the website of{" "}
            <Link href="/" className="underline text-on-surface hover:text-accent">
              {BUSINESS_INFO.legalName}
            </Link>{" "}
            are subject to the terms of service.
          </p>
          <p className="mb-4">
            Our{" "}
            <Link href="/privacy" className="underline text-on-surface hover:text-accent">
              Privacy Policy
            </Link>{" "}
            also governs your use of our Service and explains how we collect,
            safeguard and disclose information that results from your use of our
            web pages.
          </p>
          <p className="mb-4">
            Your agreement with us includes these Terms and our Privacy Policy
            (&ldquo;Agreements&rdquo;). You acknowledge that you have read and
            understood Agreements, and agree to be bound of them.
          </p>
          <p>
            These Terms apply to all visitors, users and others who wish to
            access or use Service.
          </p>
        </section>

        {/* 2. Communications */}
        <section id="communications">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            2. Communications
          </h2>
          <p>
            By using our Service, you agree to subscribe to newsletters, marketing
            or promotional materials and other information we may send. However,
            you may opt out of receiving any, or all, of these communications from
            us by following the unsubscribe link or by emailing at{" "}
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="underline text-on-surface hover:text-accent"
            >
              {BUSINESS_INFO.email}
            </a>
            .
          </p>
        </section>

        {/* 3. Purchases */}
        <section id="purchases">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            3. Purchases
          </h2>
          <p className="mb-4">
            If you wish to purchase any product or service made available through
            Service (&ldquo;Purchase&rdquo;), you may be asked to supply certain
            information relevant to your Purchase including, without limitation,
            your business details, billing address, contact information, and
            payment details.
          </p>
          <p className="mb-4">
            You represent and warrant that: (i) you have the legal right to use
            any payment method(s) in connection with any Purchase; and that (ii)
            the information you supply to us is true, correct and complete.
          </p>
          <p className="mb-4">
            We may employ the use of third-party services for the purpose of
            facilitating payment and the completion of Purchases. By submitting your
            information, you grant us the right to provide the information to
            these third parties subject to our Privacy Policy.
          </p>
          <p>
            We reserve the right to refuse or cancel your order or project
            engagement at any time for reasons including but not limited to:
            service availability, errors in the description or price of the
            service, error in your order, or other reasons including suspected
            fraud or unauthorized transactions.
          </p>
        </section>

        {/* 4. Contests, Sweepstakes and Promotions */}
        <section id="promotions">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            4. Contests, Sweepstakes and Promotions
          </h2>
          <p>
            Any contests, sweepstakes or other promotions (collectively,
            &ldquo;Promotions&rdquo;) made available through Service may be
            governed by rules that are separate from these Terms of Service. If
            you participate in any Promotions, please review the applicable rules
            as well as our Privacy Policy. If the rules for a Promotion conflict
            with these Terms of Service, Promotion rules will apply.
          </p>
        </section>

        {/* 5. Refunds */}
        <section id="refunds">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            5. Refunds
          </h2>
          <p>
            Refunds and cancellations for our services are governed by our{" "}
            <Link
              href="/refund-policy"
              className="underline text-on-surface hover:text-accent"
            >
              Refund &amp; Cancellation Policy
            </Link>
            .
          </p>
        </section>

        {/* 6. Content */}
        <section id="content">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            6. Content
          </h2>
          <p className="mb-4">
            Our Service allows you to post, link, store, share and otherwise make
            available certain information, text, graphics, videos, or other
            material (&ldquo;Content&rdquo;). You are responsible for Content that
            you post on or through Service, including its legality, reliability,
            and appropriateness.
          </p>
          <p className="mb-4">
            By posting or providing Content on or through Service, you represent
            and warrant that: (i) Content is yours (you own it) and/or you have
            the right to use it and the right to grant us the rights and license
            as provided in these Terms, and (ii) that the posting of your Content
            on or through Service does not violate the privacy rights, publicity
            rights, copyrights, contract rights or any other rights of any person
            or entity. We reserve the right to terminate the account or engagement
            of anyone found to be infringing on a copyright.
          </p>
          <p className="mb-4">
            You retain any and all of your rights to any Content you submit, post
            or display on or through Service and you are responsible for
            protecting those rights. We take no responsibility and assume no
            liability for Content you or any third party posts on or through
            Service.
          </p>
          <p>
            {BUSINESS_INFO.name} has the right but not the obligation to monitor
            and edit all Content provided by users. Content found on or through
            this Service are the property of {BUSINESS_INFO.name} or used with
            permission. You may not distribute, modify, transmit, reuse, download,
            repost, copy, or use said Content, whether in whole or in part, for
            commercial purposes or for personal gain, without express advance
            written permission from us.
          </p>
        </section>

        {/* 7. Prohibited Uses */}
        <section id="prohibited-uses">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            7. Prohibited Uses
          </h2>
          <p className="mb-4">
            You may use Service only for lawful purposes and in accordance with
            Terms. You agree not to use Service:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>
              In any way that violates any applicable national or international
              law or regulation.
            </li>
            <li>
              For the purpose of exploiting, harming, or attempting to exploit or
              harm minors in any way by exposing them to inappropriate content or
              otherwise.
            </li>
            <li>
              To transmit, or procure the sending of, any advertising or
              promotional material, including any &ldquo;junk mail&rdquo;,
              &ldquo;chain letter,&rdquo; &ldquo;spam,&rdquo; or any other similar
              solicitation.
            </li>
            <li>
              To impersonate or attempt to impersonate Company, a Company
              employee, another user, or any other person or entity.
            </li>
            <li>
              In any way that infringes upon the rights of others, or in any way
              is illegal, threatening, fraudulent, or harmful, or in connection
              with any unlawful, illegal, fraudulent, or harmful purpose or
              activity.
            </li>
            <li>
              To engage in any other conduct that restricts or inhibits
              anyone&apos;s use or enjoyment of Service, or which, as determined
              by us, may harm or offend Company or users of Service or expose them
              to liability.
            </li>
          </ul>
          <p className="mb-4">Additionally, you agree not to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Use Service in any manner that could disable, overburden, damage, or
              impair Service or interfere with any other party&apos;s use of
              Service, including their ability to engage in real-time activities
              through Service.
            </li>
            <li>
              Use any robot, spider, or other automatic device, process, or means
              to access Service for any purpose, including monitoring or copying
              any of the material on Service.
            </li>
            <li>
              Use any manual process to monitor or copy any of the material on
              Service or for any other unauthorized purpose without our prior
              written consent.
            </li>
            <li>
              Use any device, software, or routine that interferes with the proper
              working of Service.
            </li>
            <li>
              Introduce any viruses, trojan horses, worms, logic bombs, or other
              material which is malicious or technologically harmful.
            </li>
            <li>
              Attempt to gain unauthorized access to, interfere with, damage, or
              disrupt any parts of Service, the server on which Service is stored,
              or any server, computer, or database connected to Service.
            </li>
            <li>
              Attack Service via a denial-of-service attack or a distributed
              denial-of-service attack.
            </li>
            <li>
              Take any action that may damage or falsify Company rating or
              reputation.
            </li>
            <li>
              Otherwise attempt to interfere with the proper working of Service.
            </li>
          </ul>
        </section>

        {/* 8. Analytics */}
        <section id="analytics">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            8. Analytics
          </h2>
          <p>
            We may use third-party Service Providers to monitor and analyze the
            use of our Service.
          </p>
        </section>

        {/* 9. No Use By Minors */}
        <section id="no-use-by-minors">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            9. No Use By Minors
          </h2>
          <p>
            Service is intended only for access and use by individuals at least
            eighteen (18) years old. By accessing or using Service, you warrant
            and represent that you are at least eighteen (18) years of age and
            with the full authority, right, and capacity to enter into this
            agreement and abide by all of the terms and conditions of Terms. If
            you are not at least eighteen (18) years old, you are prohibited from
            both the access and usage of Service.
          </p>
        </section>

        {/* 10. Accounts */}
        <section id="accounts">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            10. Accounts
          </h2>
          <p className="mb-4">
            When you create an account or portal profile with us, you guarantee
            that the information you provide us is accurate, complete, and
            current at all times. Inaccurate, incomplete, or obsolete
            information may result in the immediate termination of your account
            on Service.
          </p>
          <p className="mb-4">
            You are responsible for maintaining the confidentiality of your
            account and password, including but not limited to the restriction of
            access to your computer and/or account. You agree to accept
            responsibility for any and all activities or actions that occur under
            your account and/or password, whether your password is with our
            Service or a third-party service. You must notify us immediately upon
            becoming aware of any breach of security or unauthorized use of your
            account.
          </p>
          <p>
            You may not use as a username the name of another person or entity or
            that is not lawfully available for use, a name or trademark that is
            subject to any rights of another person or entity other than you,
            without appropriate authorization. We reserve the right to refuse
            service, terminate accounts, remove or edit content, or cancel orders
            in our sole discretion.
          </p>
        </section>

        {/* 11. Intellectual Property */}
        <section id="intellectual-property">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            11. Intellectual Property
          </h2>
          <p className="mb-4">
            Service and its original content (excluding Content provided by
            users), features and functionality are and will remain the exclusive
            property of <strong>{BUSINESS_INFO.legalName}</strong> and its
            licensors. Service is protected by copyright, trademark, and other
            laws of India and foreign countries. Our trademarks may not be used in
            connection with any product or service without the prior written
            consent of {BUSINESS_INFO.legalName}.
          </p>
          <p>
            Ownership of custom client deliverables created under a paid project
            agreement is governed by the applicable project proposal or statement
            of work upon receipt of full payment.
          </p>
        </section>

        {/* 12. Copyright Policy */}
        <section id="copyright-policy">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            12. Copyright Policy
          </h2>
          <p className="mb-4">
            We respect the intellectual property rights of others. It is our
            policy to respond to any claim that Content posted on Service
            infringes on the copyright or other intellectual property rights
            (&ldquo;Infringement&rdquo;) of any person or entity.
          </p>
          <p className="mb-4">
            If you are a copyright owner, or authorized on behalf of one, and you
            believe that the copyrighted work has been copied in a way that
            constitutes copyright infringement, please submit your claim via
            email to{" "}
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="text-accent hover:underline"
            >
              {BUSINESS_INFO.email}
            </a>
            , with the subject line: &ldquo;Copyright Infringement&rdquo; and
            include in your claim a detailed description of the alleged
            Infringement.
          </p>
          <p>
            You may be held accountable for damages (including costs and
            attorneys&apos; fees) for misrepresentation or bad-faith claims on the
            infringement of any Content found on and/or through Service on your
            copyright.
          </p>
        </section>

        {/* 13. Error Reporting and Feedback */}
        <section id="error-reporting">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            13. Error Reporting and Feedback
          </h2>
          <p className="mb-4">
            You may provide us either directly at{" "}
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="text-accent hover:underline"
            >
              {BUSINESS_INFO.email}
            </a>{" "}
            or via third-party sites and tools with information and feedback
            concerning errors, suggestions for improvements, ideas, problems,
            complaints, and other matters related to our Service
            (&ldquo;Feedback&rdquo;).
          </p>
          <p>
            You acknowledge and agree that: (i) you shall not retain, acquire or
            assert any intellectual property right or other right, title or
            interest in or to the Feedback; (ii) Company may have development
            ideas similar to the Feedback; (iii) Feedback does not contain
            confidential information or proprietary information from you or any
            third party; and (iv) Company is not under any obligation of
            confidentiality with respect to the Feedback. In the event the
            transfer of the ownership to the Feedback is not possible due to
            applicable mandatory laws, you grant Company and its affiliates an
            exclusive, transferable, irrevocable, free-of-charge, sub-licensable,
            unlimited and perpetual right to use (including copy, modify, create
            derivative works, publish, distribute and commercialize) Feedback in
            any manner and for any purpose.
          </p>
        </section>

        {/* 14. Links To Other Web Sites */}
        <section id="links-to-other-websites">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            14. Links To Other Web Sites
          </h2>
          <p className="mb-4">
            Our Service may contain links to third-party web sites or services
            that are not owned or controlled by {BUSINESS_INFO.name}.
          </p>
          <p className="mb-4">
            {BUSINESS_INFO.name} has no control over, and assumes no
            responsibility for the content, privacy policies, or practices of any
            third-party web sites or services. We do not warrant the offerings of
            any of these entities/individuals or their websites.
          </p>
          <p>
            YOU ACKNOWLEDGE AND AGREE THAT COMPANY SHALL NOT BE RESPONSIBLE OR
            LIABLE, DIRECTLY OR INDIRECTLY, FOR ANY DAMAGE OR LOSS CAUSED OR
            ALLEGED TO BE CAUSED BY OR IN CONNECTION WITH USE OF OR RELIANCE ON
            ANY SUCH CONTENT, GOODS OR SERVICES AVAILABLE ON OR THROUGH ANY SUCH
            THIRD-PARTY WEB SITES OR SERVICES. WE STRONGLY ADVISE YOU TO READ THE
            TERMS OF SERVICE AND PRIVACY POLICIES OF ANY THIRD-PARTY WEB SITES OR
            SERVICES THAT YOU VISIT.
          </p>
        </section>

        {/* 15. Disclaimer Of Warranty */}
        <section id="disclaimer-of-warranty">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            15. Disclaimer Of Warranty
          </h2>
          <p className="mb-4">
            THESE SERVICES ARE PROVIDED BY COMPANY ON AN &ldquo;AS IS&rdquo; AND
            &ldquo;AS AVAILABLE&rdquo; BASIS. COMPANY MAKES NO REPRESENTATIONS OR
            WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, AS TO THE OPERATION OF
            THEIR SERVICES, OR THE INFORMATION, CONTENT OR MATERIALS INCLUDED
            THEREIN. YOU EXPRESSLY AGREE THAT YOUR USE OF THESE SERVICES, THEIR
            CONTENT, AND ANY SERVICES OR ITEMS OBTAINED FROM US IS AT YOUR SOLE
            RISK.
          </p>
          <p className="mb-4">
            NEITHER COMPANY NOR ANY PERSON ASSOCIATED WITH COMPANY MAKES ANY
            WARRANTY OR REPRESENTATION WITH RESPECT TO THE COMPLETENESS,
            SECURITY, RELIABILITY, QUALITY, ACCURACY, OR AVAILABILITY OF THE
            SERVICES. WITHOUT LIMITING THE FOREGOING, NEITHER COMPANY NOR ANYONE
            ASSOCIATED WITH COMPANY REPRESENTS OR WARRANTS THAT THE SERVICES,
            THEIR CONTENT, OR ANY SERVICES OR ITEMS OBTAINED THROUGH THE SERVICES
            WILL BE ACCURATE, RELIABLE, ERROR-FREE, OR UNINTERRUPTED, THAT DEFECTS
            WILL BE CORRECTED, THAT THE SERVICES OR THE SERVER THAT MAKES IT
            AVAILABLE ARE FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS OR THAT THE
            SERVICES OR ANY SERVICES OR ITEMS OBTAINED THROUGH THE SERVICES WILL
            OTHERWISE MEET YOUR NEEDS OR EXPECTATIONS.
          </p>
          <p>
            COMPANY HEREBY DISCLAIMS ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS
            OR IMPLIED, STATUTORY, OR OTHERWISE, INCLUDING BUT NOT LIMITED TO ANY
            WARRANTIES OF MERCHANTABILITY, NON-INFRINGEMENT, AND FITNESS FOR
            PARTICULAR PURPOSE. THE FOREGOING DOES NOT AFFECT ANY WARRANTIES WHICH
            CANNOT BE EXCLUDED OR LIMITED UNDER APPLICABLE LAW.
          </p>
        </section>

        {/* 16. Limitation Of Liability */}
        <section id="limitation-of-liability">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            16. Limitation Of Liability
          </h2>
          <p>
            EXCEPT AS PROHIBITED BY LAW, YOU WILL HOLD US AND OUR OFFICERS,
            DIRECTORS, EMPLOYEES, AND AGENTS HARMLESS FOR ANY INDIRECT, PUNITIVE,
            SPECIAL, INCIDENTAL, OR CONSEQUENTIAL DAMAGE, HOWEVER IT ARISES
            (INCLUDING ATTORNEYS&apos; FEES AND ALL RELATED COSTS AND EXPENSES OF
            LITIGATION AND ARBITRATION, OR AT TRIAL OR ON APPEAL, IF ANY, WHETHER
            OR NOT LITIGATION OR ARBITRATION IS INSTITUTED), WHETHER IN AN ACTION
            OF CONTRACT, NEGLIGENCE, OR OTHER TORTIOUS ACTION, OR ARISING OUT OF
            OR IN CONNECTION WITH THIS AGREEMENT, INCLUDING WITHOUT LIMITATION ANY
            CLAIM FOR PERSONAL INJURY OR PROPERTY DAMAGE, ARISING FROM THIS
            AGREEMENT AND ANY VIOLATION BY YOU OF ANY FEDERAL, STATE, OR LOCAL
            LAWS, STATUTES, RULES, OR REGULATIONS, EVEN IF COMPANY HAS BEEN
            PREVIOUSLY ADVISED OF THE POSSIBILITY OF SUCH DAMAGE. IF THERE IS
            LIABILITY FOUND ON THE PART OF COMPANY, IT WILL BE LIMITED TO THE
            AMOUNT PAID FOR THE PRODUCTS AND/OR SERVICES, AND UNDER NO
            CIRCUMSTANCES WILL THERE BE CONSEQUENTIAL OR PUNITIVE DAMAGES.
          </p>
        </section>

        {/* 17. Termination */}
        <section id="termination">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            17. Termination
          </h2>
          <p className="mb-4">
            We may terminate or suspend your account and bar access to Service
            immediately, without prior notice or liability, under our sole
            discretion, for any reason whatsoever and without limitation,
            including but not limited to a breach of Terms.
          </p>
          <p className="mb-4">
            If you wish to terminate your account, you may simply discontinue
            using Service.
          </p>
          <p>
            All provisions of Terms which by their nature should survive
            termination shall survive termination, including, without limitation,
            ownership provisions, warranty disclaimers, indemnity and limitations
            of liability.
          </p>
        </section>

        {/* 18. Governing Law */}
        <section id="governing-law">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            18. Governing Law
          </h2>
          <p>
            These Terms shall be governed and construed in accordance with the laws
            of <strong>India</strong>, without regard to its conflict of law
            provisions. Any disputes arising under these Terms shall be subject
            to the exclusive jurisdiction of the courts in Valsad / Vapi,
            Gujarat, India. These Terms constitute the entire agreement between
            us regarding our Service and supersede any prior agreements.
          </p>
        </section>

        {/* 19. Changes To Service */}
        <section id="changes-to-service">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            19. Changes To Service
          </h2>
          <p>
            We reserve the right to withdraw or amend our Service, and any service
            or material we provide via Service, in our sole discretion without
            notice. We will not be liable if for any reason all or any part of
            Service is unavailable at any time or for any period. From time to
            time, we may restrict access to some parts of Service, or the entire
            Service, to users, including registered users.
          </p>
        </section>

        {/* 20. Amendments To Terms */}
        <section id="amendments-to-terms">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            20. Amendments To Terms
          </h2>
          <p className="mb-4">
            We may amend Terms at any time by posting the amended terms on this
            site. It is your responsibility to review these Terms periodically.
          </p>
          <p>
            Your continued use of the Platform following the posting of revised
            Terms means that you accept and agree to the changes. You are expected
            to check this page frequently so you are aware of any changes, as
            they are binding on you. By continuing to access or use our Service
            after any revisions become effective, you agree to be bound by the
            revised terms. If you do not agree to the new terms, you are no longer
            authorized to use Service.
          </p>
        </section>

        {/* 21. Waiver And Severability */}
        <section id="waiver-and-severability">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            21. Waiver And Severability
          </h2>
          <p className="mb-4">
            No waiver by Company of any term or condition set forth in Terms shall
            be deemed a further or continuing waiver of such term or condition or
            a waiver of any other term or condition, and any failure of Company to
            assert a right or provision under Terms shall not constitute a waiver
            of such right or provision.
          </p>
          <p>
            If any provision of Terms is held by a court or other tribunal of
            competent jurisdiction to be invalid, illegal or unenforceable for any
            reason, such provision shall be eliminated or limited to the minimum
            extent such that the remaining provisions of Terms will continue in
            full force and effect.
          </p>
        </section>

        {/* 22. Acknowledgement */}
        <section id="acknowledgement">
          <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
            22. Acknowledgement
          </h2>
          <p>
            BY USING SERVICE OR OTHER SERVICES PROVIDED BY US, YOU ACKNOWLEDGE
            THAT YOU HAVE READ THESE TERMS OF SERVICE AND AGREE TO BE BOUND BY
            THEM.
          </p>
        </section>

        {/* 23. Contact Us */}
        <section id="contact-us">
          <h2 className="font-display text-2xl md:text-3xl font-medium text-on-surface mb-3">
            23. Contact Us
          </h2>
          <p>
            Please send your feedback, comments, requests for technical support
            by email:{" "}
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
