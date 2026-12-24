"use client";

import { motion, useReducedMotion } from "framer-motion";
import { 
  Zap, Search, Cpu, Sliders, 
  Layers, MessageSquare, Shield, TrendingUp 
} from "lucide-react";

interface FeatureItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const features: FeatureItem[] = [
  {
    title: "Fast on Every Phone",
    icon: Zap,
    description: "Pages open quickly on mobile data so busy local customers don't get frustrated and leave."
  },
  {
    title: "Built to Rank Locally",
    icon: Search,
    description: "Structured cleanly so customers searching in Vapi, Daman, Silvassa, and Valsad find you on Google."
  },
  {
    title: "Clean, Reliable Setup",
    icon: Cpu,
    description: "No bloated themes or fragile plugins that break during updates—just a dependable site."
  },
  {
    title: "Tailored to Your Business",
    icon: Sliders,
    description: "Zero generic templates. Every page is shaped around what you sell and how buyers enquire."
  },
  {
    title: "Ready to Grow With You",
    icon: Layers,
    description: "Start with a core website today and easily add catalogs, booking, or online payments later."
  },
  {
    title: "Clear WhatsApp Updates",
    icon: MessageSquare,
    description: "Direct communication on WhatsApp or phone, live preview links, and zero hidden fees."
  },
  {
    title: "30–60 Days Free Care",
    icon: Shield,
    description: "Post-launch fixes, backups, and guidance included so you never feel left on your own."
  },
  {
    title: "Focused on Enquiries",
    icon: TrendingUp,
    description: "Every layout makes calling, messaging on WhatsApp, or requesting a quote effortless."
  }
];

export default function WhyChoose() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.06 }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" as const }
    }
  } as const;

  return (
    <section className="py-14 md:py-20 bg-surface border-t border-outline/60 relative overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-accent-strong uppercase tracking-widest font-bold text-xs">Why Craftly Studio</span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface mt-3 mb-4">
            Built for Peace of Mind &amp; Real Enquiries
          </h2>
          <p className="text-base md:text-lg text-on-surface-variant">
            Warm, straightforward service paired with fast websites your customers actually enjoy using.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="bg-[#fffdf9] border border-outline hover:border-accent/40 rounded-3xl p-6 shadow-[0_4px_20px_rgba(28,25,23,0.03)] hover:shadow-xl hover:shadow-accent/[0.05] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-accent-soft text-accent flex items-center justify-center mb-6 shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-on-surface mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
