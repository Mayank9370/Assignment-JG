"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { videoSectionData } from "@/data/siteData";

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="relative overflow-hidden bg-dark py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 gradient-mesh opacity-20" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle={videoSectionData.subtitle}
          title={videoSectionData.title}
          description={videoSectionData.description}
          light
        />
        <div className="mt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl shadow-2xl shadow-primary/20"
          >
            <div className="relative aspect-video">
              <Image
                src={videoSectionData.thumbnail}
                alt="Campus Video Tour"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 896px"
              />
              <div className="absolute inset-0 bg-dark/40" />
              <button
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 flex items-center justify-center group"
                aria-label="Play video"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 transition-all group-hover:bg-white/30"
                >
                  <Play className="h-8 w-8 text-white ml-1" />
                </motion.div>
                <div className="absolute h-24 w-24 rounded-full bg-white/10 animate-ping" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-dark/90 backdrop-blur-md p-4"
            onClick={() => setIsPlaying(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`${videoSectionData.videoUrl}?autoplay=1`}
                title="JG University Tour"
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="h-full w-full"
              />
              <button
                onClick={() => setIsPlaying(false)}
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-dark/70 text-white hover:bg-dark transition-colors"
                aria-label="Close video"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
