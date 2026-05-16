"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { campusImages } from "@/data/siteData";

export default function CampusLifeSection() {
  // Alternate tall/short rows for masonry effect
  const heights = ["h-64", "h-80", "h-64", "h-72", "h-80", "h-64"];

  return (
    <section
      id="campus"
      className="relative overflow-hidden bg-light py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Life at JGU"
          title="Campus Life"
          description="A vibrant community of learners, creators, and leaders — experience the energy of JG University."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
          {campusImages.map((image, i) => (
            <ScrollReveal key={image.id} delay={i * 0.08}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`group relative overflow-hidden rounded-2xl ${heights[i]} cursor-pointer`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 33vw"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Category label */}
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                  <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-md">
                    {image.category}
                  </span>
                  <p className="mt-2 text-sm text-white/80">{image.alt}</p>
                </div>

                {/* Top gradient accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent scale-x-0 transition-transform duration-500 origin-center group-hover:scale-x-100" />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
