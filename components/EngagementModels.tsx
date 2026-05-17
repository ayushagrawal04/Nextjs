"use client";

import { motion, TargetAndTransition } from "framer-motion";

const plans = [
  {
    smallTitle: "The Foundation",
    title: "Web Development",
    desc: "A high-performance website tailored to your brand.",
    button: "Request Web Quote",
    features: [
      "Custom UI/UX Design",
      "Responsive & Mobile-First",
      "CMS Integration",
      "Basic SEO & Speed Optimization",
      "1 Month Post-Launch Support",
    ],
  },
  {
    smallTitle: "Total Growth",
    title: "Web + Marketing",
    desc: "The complete ecosystem: Build it, then scale it.",
    button: "Get Combined Quote",
    best: true,
    features: [
      "Everything in Web Dev",
      "Everything in Marketing",
      "Integrated Analytics Dashboard",
      "Unified Brand Strategy",
      "Priority Support",
    ],
  },
  {
    smallTitle: "The Amplifier",
    title: "Digital Marketing",
    desc: "Drive traffic, leads, and revenue to your existing site.",
    button: "Request Marketing Quote",
    features: [
      "Comprehensive SEO Audit & Strategy",
      "Social Media Management",
      "Paid Ad Campaigns (Meta/Google)",
      "Content Creation & Copywriting",
      "Monthly Performance Reporting",
    ],
  },
];

export default function EngagementModels() {
  return (
    <section id="pricing" className="mx-auto w-[80%] px-8 py-32">
      {/* Heading */}
      <div className="text-center">
        <h2 className="font-serif text-[58px] leading-none">
          Engagement{" "}
          <span className="relative italic">
            Models
            <span className="absolute bottom-1 left-0 h-[2px] w-full bg-[#1557ff]" />
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-[650px] font-mono text-[17px] leading-7 text-black/70">
          Flexible packages tailored to your specific goals. Choose a path and
          let's craft a custom plan.
        </p>
      </div>

      
      <div className="mt-20 grid grid-cols-3 gap-12 [perspective:1200px]">
       
        <PlanCard
          plan={plans[0]}
          initial={{ opacity: 0, x: -120, rotateY: -18 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
        />

        <PlanCard
          plan={plans[1]}
          initial={{ opacity: 0, scale: 0.75, rotateX: 12 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          center
        />

        <PlanCard
          plan={plans[2]}
          initial={{ opacity: 0, x: 120, rotateY: 18 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
        />
      </div>
    </section>
  );
}

type Plan = {
  smallTitle: string;
  title: string;
  desc: string;
  button: string;
  best?: boolean;
  features: string[];
};

type PlanCardProps = {
  plan: Plan;
  initial: TargetAndTransition;
  whileInView: TargetAndTransition;
  center?: boolean;
};

function PlanCard({ plan, initial, whileInView, center }: PlanCardProps) {
  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      viewport={{ once: false, amount: 0.35 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      whileHover={{
        y: -12,
        rotateX: 3,
        rotateY: center ? 0 : 4,
        scale: 1.02,
      }}
      className={`relative min-h-[560px] border bg-white px-10 py-12 shadow-[10px_10px_0px_rgba(0,0,0,0.12)] transition-transform [transform-style:preserve-3d] ${
        center
          ? "border-[#1557ff] bg-[#eef2ff]"
          : "border-black/10"
      }`}
    >
      
      <div className="absolute -top-4 left-1/2 h-6 w-20 -translate-x-1/2 bg-[#e7c27b]/60" />

      {plan.best && (
        <div className="absolute -top-5 left-1/2 z-10 -translate-x-1/2 rotate-[-3deg] bg-[repeating-linear-gradient(45deg,#e7c27b_0px,#e7c27b_6px,#f2dca6_6px,#f2dca6_12px)] px-6 py-3 font-mono text-sm tracking-widest">
          BEST VALUE
        </div>
      )}

      <p className="font-serif text-[22px] text-black/80">{plan.smallTitle}</p>

      <h3 className="mt-8 font-serif text-[36px] leading-tight">
        {plan.title}
      </h3>

      <p className="mt-8 min-h-[55px] font-mono text-[15px] leading-7 text-black/60">
        {plan.desc}
      </p>

      <button
        className={`mt-6 w-full border border-black px-6 py-4 font-mono text-sm font-bold transition-all duration-300 ${
          center
            ? "bg-black text-white hover:bg-[#1557ff] hover:border-[#1557ff]"
            : "bg-white text-black hover:bg-black hover:text-white"
        }`}
      >
        {plan.button} <span className="ml-2">→</span>
      </button>

      <ul className="mt-9 space-y-6 font-mono text-[14px]">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-4">
            <span className="text-[#1557ff]">✓</span>
            <span className={feature.includes("Everything") ? "font-bold" : ""}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}