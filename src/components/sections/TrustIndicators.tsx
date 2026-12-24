import { KeyRound, MapPin, ShieldCheck, Zap } from "lucide-react";

const PROOF_ITEMS = [
  {
    title: "Everything Is 100% Yours",
    detail: "Your website name, hosting account, and files belong to you—zero lock-in.",
    icon: KeyRound,
  },
  {
    title: "Pay as You See Progress",
    detail: "40% to start, 40% when you approve the preview, and 20% at launch.",
    icon: ShieldCheck,
  },
  {
    title: "Meet Us in Person in Vapi",
    detail: "Based right here in Vapi—always happy to visit your office or clinic.",
    icon: MapPin,
  },
  {
    title: "Fast & Reliable on Every Phone",
    detail: "Built clean from scratch so your site stays quick and easy to use.",
    icon: Zap,
  },
];

export default function TrustIndicators() {
  return (
    <section
      aria-label="What we guarantee"
      className="py-8 md:py-10 bg-surface border-y border-outline"
    >
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROOF_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 bg-[#fffdf9] border border-outline rounded-2xl p-4 shadow-[0_2px_10px_rgba(28,25,23,0.03)]"
              >
                <div className="w-9 h-9 rounded-lg bg-accent-soft text-accent-strong flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-on-surface leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-on-surface-variant leading-relaxed mt-0.5">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
