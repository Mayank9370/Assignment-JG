"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Star, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/siteData";
import "swiper/css";
import "swiper/css/pagination";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="gradient-mesh absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Student Voices"
          title="What Our Students Say"
          description="Hear from students and alumni who've experienced the JG University journey."
        />
        <div className="mt-12">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={32}
            loop
            breakpoints={{ 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            className="pb-16"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="group relative overflow-hidden rounded-3xl border border-light-200 bg-white/80 p-8 shadow-lg backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:border-primary/20">
                  <div className="absolute top-4 right-4 text-primary/10"><Quote className="h-12 w-12" /></div>
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-amber-400 text-amber-400" : "fill-light-200 text-light-200"}`} />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-dark-700 line-clamp-5">&ldquo;{t.review}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-4 border-t border-light-200/60 pt-6">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-primary/20">
                      <Image src={t.image} alt={t.name} fill className="object-cover" sizes="48px" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-dark">{t.name}</h4>
                      <p className="text-xs text-dark-700">{t.course}</p>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent scale-x-0 transition-transform duration-500 origin-left group-hover:scale-x-100" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
