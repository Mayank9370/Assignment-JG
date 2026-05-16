"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { heroSlides } from "@/data/siteData";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" as const },
  }),
};

export default function HeroSection() {

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Floating gradient blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 z-10 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px] animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 z-10 h-[400px] w-[400px] rounded-full bg-accent/20 blur-[100px] animate-float-slow" style={{ animationDelay: "4s" }} />

      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        speed={1200}
        className="h-full w-full"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            {({ isActive }) => (
              <div className="relative flex h-full w-full items-center">
                {/* Background Image */}
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  priority={slide.id === 1}
                  sizes="100vw"
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/70 to-dark/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-dark/30" />

                {/* Content */}
                <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="max-w-3xl">
                    {isActive && (
                      <>
                        <motion.span
                          custom={0}
                          variants={textVariants}
                          initial="hidden"
                          animate="visible"
                          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-white/90 backdrop-blur-sm"
                        >
                          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                          {slide.subtitle}
                        </motion.span>

                        <motion.h1
                          custom={1}
                          variants={textVariants}
                          initial="hidden"
                          animate="visible"
                          className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
                        >
                          {slide.title}
                        </motion.h1>

                        <motion.p
                          custom={2}
                          variants={textVariants}
                          initial="hidden"
                          animate="visible"
                          className="mt-6 max-w-xl text-lg leading-relaxed text-light-300/90 sm:text-xl"
                        >
                          {slide.description}
                        </motion.p>

                        <motion.div
                          custom={3}
                          variants={textVariants}
                          initial="hidden"
                          animate="visible"
                          className="mt-10 flex flex-wrap gap-4"
                        >
                          <a
                            href="#programs"
                            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-primary/30 transition-all duration-300 hover:shadow-primary/50 hover:scale-105"
                          >
                            {slide.ctaPrimary}
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </a>
                          <a
                            href="#contact"
                            className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/60"
                          >
                            {slide.ctaSecondary}
                          </a>
                        </motion.div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-white/60 transition-colors hover:text-white"
          aria-label="Scroll down"
        >
          <span className="text-xs font-medium uppercase tracking-widest">
            Scroll Down
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
