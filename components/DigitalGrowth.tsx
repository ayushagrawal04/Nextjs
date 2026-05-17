"use client";

import { motion } from "framer-motion";

export default function DigitalGrowth() {
  return (
    <section className="mx-auto grid w-[80%] grid-cols-2 items-center gap-20 px-8 py-28">
      
      
      <motion.div
        initial={{ opacity: 0, x: -120, rotate: -4 }}
        whileInView={{ opacity: 1, x: 0, rotate: 2 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative h-[720px] w-full overflow-hidden bg-[#009cff]"
      >
        <div className="absolute inset-0 bg-[url('/growth-bg.avif')] bg-cover bg-center opacity-40" />
        <div className="absolute inset-0 bg-[#008cff]/80" />

        <div className="absolute bottom-14 left-14 z-10 font-mono text-sm font-bold leading-8 text-white">
          <p>MARKETING / SEO / ADS /</p>
          <p>SOCIAL / CONTENT</p>

          <p className="mt-8">We build things that last.</p>
        </div>

        <div className="absolute bottom-0 left-0 h-14 w-28 bg-[#f8f8f5] [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
      </motion.div>

      <div>
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif text-[70px] leading-none text-black"
          >
            Digital growth
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="mt-8 font-serif text-[56px] italic leading-none text-[#1557ff]"
          >
            without compromise
          </motion.p>
        </div>

        <div className="space-y-14">
          <ServiceItem
            icon="▱"
            title="Product & Engineering"
            desc="From MVP development to full-scale web applications, we build robust, scalable solutions using the latest tech stacks like React, Next.js, and Node."
          />

          <ServiceItem
            icon="🚀"
            title="Digital Marketing"
            desc="Data-driven SEO, high-conversion ad campaigns, and social media handling that puts your brand in front of the right eyes."
          />

          <ServiceItem
            icon="✒"
            title="Content & Creative"
            desc="Professional photography, persuasive content writing, and lead generation strategies tailored to your business goals."
          />
        </div>
      </div>
    </section>
  );
}

type ServiceItemProps = {
  icon: string;
  title: string;
  desc: string;
};

function ServiceItem({ icon, title, desc }: ServiceItemProps) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="text-3xl">{icon}</span>
        <h3 className="font-serif text-[36px] text-black">{title}</h3>
      </div>

      <p className="mt-5 max-w-[680px] font-mono text-[16px] leading-8 text-black/60">
        {desc}
      </p>
    </div>
  );
}