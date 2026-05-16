"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { features } from "@/data/siteData";

export default function FeaturesSection() {
  return (
    <section className="relative overflow-hidden bg-dark py-24 sm:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 gradient-mesh opacity-30" />
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Why Choose Us"
          title="Our Strengths"
          description="What sets JG University apart — a blend of innovation, mentorship, and modern infrastructure."
          light
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={feature.id} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:border-primary/30 hover:bg-white/10"
                >
                  {/* Icon */}
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 transition-all duration-500 group-hover:from-primary group-hover:to-accent group-hover:shadow-lg group-hover:shadow-primary/30">
                    <Icon className="h-7 w-7 text-primary transition-colors duration-500 group-hover:text-white" />
                  </div>

                  <h3 className="font-display text-xl font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-light-300/70">
                    {feature.description}
                  </p>

                  {/* Corner glow on hover */}
                  <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-[60px] transition-opacity duration-500 group-hover:opacity-100" />
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
