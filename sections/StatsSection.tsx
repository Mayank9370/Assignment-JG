"use client";

import AnimatedCounter from "@/components/ui/AnimatedCounter";
import GradientBlob from "@/components/ui/GradientBlob";
import { statistics } from "@/data/siteData";

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-dark via-dark-800 to-dark py-20 sm:py-28">
      {/* Decorative blobs */}
      <GradientBlob
        className="-top-40 -left-40"
        size="500px"
        color1="rgba(124, 58, 237, 0.12)"
        color2="rgba(6, 182, 212, 0.08)"
      />
      <GradientBlob
        className="-bottom-40 -right-40"
        size="400px"
        color1="rgba(6, 182, 212, 0.12)"
        color2="rgba(124, 58, 237, 0.08)"
        delay={5}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {statistics.map((stat) => (
            <div key={stat.id} className="text-center">
              <div className="font-display text-4xl font-bold sm:text-5xl lg:text-6xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="gradient-text-warm"
                />
              </div>
              <p className="mt-3 text-sm font-medium uppercase tracking-wider text-light-300/60 sm:text-base">
                {stat.label}
              </p>
              <div className="mx-auto mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r from-primary/40 to-accent/40" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
