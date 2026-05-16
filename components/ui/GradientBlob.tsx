"use client";

import { motion } from "framer-motion";

interface GradientBlobProps {
  className?: string;
  color1?: string;
  color2?: string;
  size?: string;
  delay?: number;
}

export default function GradientBlob({
  className = "",
  color1 = "rgba(124, 58, 237, 0.15)",
  color2 = "rgba(6, 182, 212, 0.15)",
  size = "400px",
  delay = 0,
}: GradientBlobProps) {
  return (
    <motion.div
      className={`pointer-events-none absolute animate-blob ${className}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${color1}, ${color2})`,
        filter: "blur(60px)",
      }}
      animate={{
        scale: [1, 1.1, 1],
        rotate: [0, 90, 180, 270, 360],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
        delay,
      }}
    />
  );
}
