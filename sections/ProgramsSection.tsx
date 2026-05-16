"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { programs } from "@/data/siteData";

export default function ProgramsSection() {
  return (
    <section
      id="programs"
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      {/* Background mesh */}
      <div className="gradient-mesh absolute inset-0 opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Academic Excellence"
          title="Our Programs"
          description="Explore future-ready programs designed to equip you with skills that match evolving industry demands."
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program, i) => (
            <ScrollReveal key={program.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-shadow duration-500"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/20 to-transparent" />

                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      {program.category}
                    </span>
                  </div>

                  {/* Duration */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white/90">
                    <Clock className="h-3.5 w-3.5" />
                    <span className="text-xs font-medium">{program.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-dark group-hover:text-primary transition-colors duration-300">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-dark-700 line-clamp-3">
                    {program.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-primary font-semibold text-sm opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <span>Learn More</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                {/* Bottom gradient accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent scale-x-0 transition-transform duration-500 origin-left group-hover:scale-x-100" />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
