import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe, Layers, MessageSquare, ShieldCheck } from "lucide-react";

interface ComparisonCell {
  text: string;
  icon?: "globe" | "layers" | "message" | "shield";
}

interface ComparisonRow {
  label: string;
  starter: ComparisonCell;
  growth: ComparisonCell;
  custom: ComparisonCell;
}

interface ComparisonGroup {
  heading: string;
  rows: ComparisonRow[];
}

const COMPARISON_GROUPS: ComparisonGroup[] = [
  {
    heading: "Overview & Timeline",
    rows: [
      {
        label: "Best for",
        starter: { text: "Clinics, consultants & local shops" },
        growth: { text: "Vapi GIDC factories & growing brands" },
        custom: { text: "Online stores, B2B portals & CRMs" },
      },
      {
        label: "How long",
        starter: { text: "1 to 2 weeks" },
        growth: { text: "2 to 4 weeks" },
        custom: { text: "4 to 8 weeks" },
      },
      {
        label: "Investment",
        starter: { text: "₹15,000 one-time" },
        growth: { text: "₹45,000 one-time" },
        custom: { text: "₹95,000+ custom scope" },
      },
    ],
  },
  {
    heading: "Features & Care",
    rows: [
      {
        label: "What you get",
        starter: { text: "Up to 5 core pages", icon: "globe" },
        growth: { text: "Custom site + product catalog", icon: "layers" },
        custom: { text: "Full store, booking or portal", icon: "layers" },
      },
      {
        label: "Updates & control",
        starter: { text: "We handle edits for you" },
        growth: { text: "Simple dashboard to edit anytime" },
        custom: { text: "Admin, staff & customer logins" },
      },
      {
        label: "Enquiries & alerts",
        starter: { text: "Contact form + WhatsApp button", icon: "message" },
        growth: { text: "Email alerts + saved lead list", icon: "message" },
        custom: { text: "Auto WhatsApp, email & UPI/cards", icon: "message" },
      },
      {
        label: "After launch",
        starter: { text: "30 days free fixes", icon: "shield" },
        growth: { text: "60 days free updates & help", icon: "shield" },
        custom: { text: "Priority support & check-ins", icon: "shield" },
      },
    ],
  },
];

function CellIcon({ icon }: { icon?: ComparisonCell["icon"] }) {
  if (!icon) return null;
  const className = "w-4 h-4 text-accent-strong shrink-0";
  switch (icon) {
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "message":
      return <MessageSquare className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}

export default function PlanComparison() {
  return (
    <section className="py-14 md:py-20 bg-white border-b border-outline/60">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="max-w-2xl mb-8 md:mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight mb-2.5">
            Which plan fits your business?
          </h2>
          <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
            Compare every option side by side in plain language—no technical jargon, just what helps you get more enquiries.
          </p>
        </div>

        <div className="rounded-3xl border border-outline bg-[#fffdf9] shadow-[0_10px_30px_rgba(28,25,23,0.04)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-outline/80">
                  <th
                    scope="col"
                    className="w-[22%] px-6 py-5 text-sm font-bold text-on-surface-variant"
                  >
                    Compare plans
                  </th>
                  <th
                    scope="col"
                    className="w-[26%] px-6 py-5 text-base font-display font-bold text-on-surface"
                  >
                    Starter Website
                  </th>
                  <th
                    scope="col"
                    className="w-[26%] px-6 py-5 text-base font-display font-bold text-accent-strong bg-accent-soft/45"
                  >
                    <span className="inline-flex items-center gap-2 flex-wrap">
                      <span>Growth &amp; Business Hub</span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-accent-strong border border-accent/25 shadow-xs">
                        Popular
                      </span>
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="w-[26%] px-6 py-5 text-base font-display font-bold text-on-surface"
                  >
                    E-Commerce &amp; Custom
                  </th>
                </tr>
              </thead>

              <tbody>
                {COMPARISON_GROUPS.map((group) => (
                  <GroupRows key={group.heading} group={group} />
                ))}

                {/* Next Step CTA Row */}
                <tr className="border-t border-outline/80">
                  <th
                    scope="row"
                    className="px-6 py-5 text-sm font-bold text-on-surface align-middle"
                  >
                    Next step
                  </th>
                  <td className="px-6 py-5 align-middle">
                    <Link
                      href="/contact?plan=starter"
                      className="group w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold bg-surface hover:bg-accent-soft text-on-surface hover:text-accent-strong border border-outline hover:border-accent/30 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      Choose Starter
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </td>
                  <td className="px-6 py-5 align-middle bg-accent-soft/45">
                    <Link
                      href="/contact?plan=growth"
                      className="group w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold bg-accent-strong hover:bg-[#bf3d14] text-white shadow-sm shadow-accent/20 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                      Get Free Audit
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </td>
                  <td className="px-6 py-5 align-middle">
                    <Link
                      href="/contact?plan=custom"
                      className="group w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold bg-surface hover:bg-accent-soft text-on-surface hover:text-accent-strong border border-outline hover:border-accent/30 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      Discuss Scope
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs md:text-sm text-on-surface-variant">
          <CheckCircle2 className="w-4 h-4 text-accent-strong shrink-0" aria-hidden="true" />
          <span>
            Still deciding? Start with a free 15-minute website audit and we&apos;ll recommend the lightest plan that fits your goals.
          </span>
        </p>
      </div>
    </section>
  );
}

function GroupRows({ group }: { group: ComparisonGroup }) {
  return (
    <>
      <tr className="bg-surface/70 border-b border-outline/70">
        <th
          colSpan={4}
          scope="colgroup"
          className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-on-surface-variant"
        >
          {group.heading}
        </th>
      </tr>
      {group.rows.map((row) => (
        <tr
          key={row.label}
          className="border-b border-outline/60 last:border-b-0"
        >
          <th
            scope="row"
            className="px-6 py-4 text-sm font-semibold text-on-surface"
          >
            {row.label}
          </th>
          <td className="px-6 py-4 text-sm text-on-surface-variant">
            <span className="inline-flex items-center gap-2">
              <CellIcon icon={row.starter.icon} />
              <span>{row.starter.text}</span>
            </span>
          </td>
          <td className="px-6 py-4 text-sm font-medium text-on-surface bg-accent-soft/45">
            <span className="inline-flex items-center gap-2">
              <CellIcon icon={row.growth.icon} />
              <span>{row.growth.text}</span>
            </span>
          </td>
          <td className="px-6 py-4 text-sm text-on-surface-variant">
            <span className="inline-flex items-center gap-2">
              <CellIcon icon={row.custom.icon} />
              <span>{row.custom.text}</span>
            </span>
          </td>
        </tr>
      ))}
    </>
  );
}
