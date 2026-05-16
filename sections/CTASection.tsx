"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import GradientBlob from "@/components/ui/GradientBlob";
import { ctaData } from "@/data/siteData";

export default function CTASection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-dark py-24 sm:py-32">
      <GradientBlob className="top-0 left-0" size="600px" color1="rgba(6,182,212,0.15)" color2="rgba(168,85,247,0.1)" />
      <GradientBlob className="bottom-0 right-0" size="500px" color1="rgba(124,58,237,0.15)" color2="rgba(6,182,212,0.1)" delay={3} />
      <div className="absolute inset-0 animate-shimmer" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 inline-block rounded-full bg-white/10 px-5 py-1.5 text-sm font-semibold text-white/90 backdrop-blur-sm border border-white/10"
        >
          {ctaData.subtitle}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl lg:text-6xl"
        >
          {ctaData.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-white/80"
        >
          {ctaData.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-primary shadow-2xl shadow-dark/20 transition-all duration-300 hover:scale-105 hover:shadow-white/20"
          >
            {ctaData.primaryButton}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:border-white/60"
          >
            <Phone className="h-4 w-4" />
            {ctaData.secondaryButton}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
