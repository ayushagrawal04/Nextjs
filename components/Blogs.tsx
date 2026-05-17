"use client";

import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
export default function BlogsSection() {
  return (
    
    <section
      id="blogs"
      className="scroll-mt-32 px-8 py-32"
    >
      <div className="mx-auto w-[80%]">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center font-serif text-[72px] leading-none"
        >
          Latest{" "}
          <span className="italic text-[#1557ff]">
            Insights
          </span>
        </motion.h2>

        {/* Sub Heading */}
        <motion.p
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{
            delay: 0.2,
            duration: 0.8,
            ease: "easeOut",
          }}
          className="mt-10 text-center font-mono text-[18px] text-black/70"
        >
          Thoughts, trends, and strategies from the Rivera Labs team.
        </motion.p>

        {/* Empty Blog Box */}
        <div className="mt-20 flex h-[330px] items-center justify-center rounded-md border border-black/10">
          <p className="font-mono text-[22px] text-black/45">
            No posts found yet. Check back soon!
          </p>
        </div>
      </div>
    </section>
  );
}