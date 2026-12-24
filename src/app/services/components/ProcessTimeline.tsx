const steps = [
  {
    title: "Plan",
    text: "We learn what you sell and who your customers are.",
    result: "A fixed scope and quote within 48 hours",
  },
  {
    title: "Preview & Approve",
    text: "We design and build your site. You test it on your phone before launch.",
    result: "A fast, mobile-friendly website you love",
  },
  {
    title: "Launch & Grow",
    text: "We set up Google visibility and keep your site updated and backed up.",
    result: "100% ownership plus post-launch support",
  },
];

export default function ProcessTimeline() {
  return (
    <section className="py-14 md:py-20 bg-bg-primary">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-accent-strong">
            How it works
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold text-on-surface md:text-4xl">
            From first call to more enquiries
          </h2>
          <p className="mt-3 text-base md:text-lg text-on-surface-variant leading-relaxed">
            You tell us about your business. We handle the rest.
          </p>
        </div>

        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col rounded-2xl border border-outline hover:border-accent/40 bg-[#fffdf9] p-6 md:p-7 shadow-[0_4px_20px_rgba(28,25,23,0.03)] hover:shadow-[0_10px_28px_rgba(28,25,23,0.06)] transition-all duration-200"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent-soft text-accent-strong text-xs font-bold">
                0{index + 1}
              </span>
              <h3 className="font-display mt-3 text-xl font-bold text-on-surface">
                {step.title}
              </h3>
              <p className="mt-2 text-sm md:text-base text-on-surface-variant leading-relaxed">
                {step.text}
              </p>
              <p className="mt-auto pt-6 text-sm md:text-base font-semibold text-on-surface">
                <span className="text-accent-strong mr-1.5" aria-hidden="true">
                  ✓
                </span>
                You get: {step.result}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
