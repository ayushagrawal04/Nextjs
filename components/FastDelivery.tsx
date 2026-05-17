"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function FastDelivery() {
  return (
    <section className="bg-white text-black mx-auto grid w-[80%] grid-cols-2 items-center gap-24 px-8 py-32">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.75 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative border-2 border-black bg-white p-10"
      >
        <div className="absolute -top-8 right-[-20px] z-20 rotate-[12deg] bg-[repeating-linear-gradient(45deg,#e7c27b_0px,#e7c27b_6px,#f2dca6_6px,#f2dca6_12px)] px-8 py-3 font-mono text-lg italic">
          Excellence
        </div>

        <div className="relative h-[620px] w-full">
          <Image
            src="/fast-delivery.png"
            alt="Fast delivery"
            fill
            className="object-cover"
          />
        </div>

        <div className="absolute -bottom-16 -left-8 h-24 w-24 rounded-full border-[3px] border-[#1557ff]" />
      </motion.div>

      <div>
        <h2 className="font-serif text-[64px] leading-tight text-black">
          Lightning fast{" "}
          <span className="italic text-[#1557ff]">deliveries.</span>
        </h2>

        <motion.p
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-14 max-w-[720px] font-mono text-[18px] leading-9 text-black/70"
        >
          We understand time is money. That's why we have optimized our workflow
          to deliver high-quality results in record time. No more waiting months
          for your product.
        </motion.p>

        <div className="mt-14 space-y-8 font-mono text-[16px]">
          <motion.p
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            <span className="text-[#1557ff]">⚡</span>{" "}
            <strong>Ship within 7 days:</strong> From concept to deployment
            faster than ever.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="text-[#1557ff]">◷</span>{" "}
            <strong>Round the clock updates:</strong> Stay in the loop with
            real-time progress.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="text-[#1557ff]">▧</span>{" "}
            <strong>Quality Guaranteed:</strong> Speed doesn't mean cutting
            corners.
          </motion.p>
        </div>

        <button className="mt-16 bg-black px-14 py-5 font-mono text-lg font-bold text-white transition hover:bg-[#1557ff]">
          Get Started Now
        </button>
      </div>
    </section>
  );
}