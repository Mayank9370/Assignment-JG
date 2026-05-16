"use client";

import { GraduationCap, MapPin, Phone, Mail, Globe, Camera, MessageCircle, Briefcase, Video } from "lucide-react";
import { footerData, universityName } from "@/data/siteData";

const socialIcons: Record<string, React.ElementType> = {
  facebook: Globe,
  instagram: Camera,
  twitter: MessageCircle,
  linkedin: Briefcase,
  youtube: Video,
};

export default function Footer() {
  return (
    <footer className="relative bg-dark pt-20 pb-8">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-3 group">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/30">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="font-display text-xl font-bold text-white">{universityName}</span>
                <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-light-300/50">Excellence by Choice</span>
              </div>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-light-300/60">{footerData.description}</p>

            {/* Contact Info */}
            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3 text-sm text-light-300/60">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>{footerData.contactInfo.address}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-light-300/60">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span>{footerData.contactInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-light-300/60">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span>{footerData.contactInfo.email}</span>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {footerData.columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">{column.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-light-300/60 transition-colors duration-300 hover:text-primary">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-sm text-light-300/40">{footerData.copyright}</p>
          <div className="flex gap-3">
            {footerData.socialLinks.map((social) => {
              const Icon = socialIcons[social.icon] || Globe;
              return (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.platform}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-light-300/60 transition-all duration-300 hover:bg-primary/20 hover:text-primary hover:scale-110"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
