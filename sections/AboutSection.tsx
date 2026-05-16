"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import ScrollReveal from "@/components/ui/ScrollReveal";
import GradientBlob from "@/components/ui/GradientBlob";
import { aboutData } from "@/data/siteData";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-light py-24 sm:py-32"
    >
      {/* Background decoration */}
      <GradientBlob
        className="-top-20 -right-20"
        size="500px"
        color1="rgba(124, 58, 237, 0.06)"
        color2="rgba(6, 182, 212, 0.06)"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle={aboutData.subtitle}
          title={aboutData.title}
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Left — Image + Floating Card */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src={aboutData.image}
                  alt="JG University Campus"
                  width={600}
                  height={450}
                  className="h-[400px] w-full object-cover lg:h-[500px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
              </div>

              {/* Floating stats card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute -bottom-8 -right-4 rounded-2xl bg-white p-6 shadow-2xl sm:-right-8"
              >
                <div className="grid grid-cols-2 gap-4">
                  {aboutData.stats.map((stat, i) => (
                    <div key={i} className="text-center">
                      <div className="font-display text-2xl font-bold gradient-text">
                        <AnimatedCounter
                          value={stat.value}
                          suffix={stat.suffix}
                        />
                      </div>
                      <p className="mt-1 text-xs font-medium text-dark-700">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Decorative accent */}
              <div className="absolute -top-4 -left-4 h-24 w-24 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 blur-sm -z-10" />
            </div>
          </ScrollReveal>

          {/* Right — Content */}
          <ScrollReveal direction="right">
            <div>
              <p className="text-lg leading-relaxed text-dark-700">
                {aboutData.description}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {aboutData.highlights.map((highlight, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm transition-all duration-300 hover:shadow-md hover:bg-primary/5"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm font-medium text-dark">
                      {highlight.text}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#programs"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-light px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all duration-300 hover:shadow-xl hover:scale-105"
                >
                  Explore Programs
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-dark/10 px-8 py-3.5 text-sm font-semibold text-dark transition-all duration-300 hover:border-primary hover:text-primary"
                >
                  Learn More
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
