"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="mx-auto grid w-[80%] grid-cols-2 items-center gap-20 px-8 pt-22 pb-24">
      
      <div          >
        <motion.h1
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-[70px] leading-[1.05] tracking-tight"
        >
          A seasoned team <br />
          for high{" "}
          <span className="italic text-[#1557ff]">
            impact <br />
            digital products
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="mt-12 max-w-[360px] font-mono text-[13px] leading-8"
        >
          At Rivera Labs, we use an integrated approach to design, code, and
          scale MVPs, apps, and brands for the modern web.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.7 }}
          className="mt-10 bg-black px-14 py-5 font-mono text-base font-bold text-white transition hover:bg-[#1557ff]"
        >
          Start a Project
        </motion.button>
      </div>

    
      <motion.div
        initial={{ opacity: 0, scale: 0.9, x: 60 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.9 }}
        className="relative flex justify-end"
      >
       
        <div className="absolute -top-8 right-[-20px] z-20 h-14 w-44 rotate-[-6deg] bg-[repeating-linear-gradient(45deg,#e7c27b_0px,#e7c27b_6px,#f2dca6_6px,#f2dca6_12px)]" />

        <div className="relative h-[600px] w-[650px] bg-white">
          <Image
            src="/hero-art.png"
            alt="Rivera Labs abstract design"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="absolute -bottom-8 -left-10 h-28 w-28 rotate-[15deg] border border-black" />
      </motion.div>
    </section>
  );
}