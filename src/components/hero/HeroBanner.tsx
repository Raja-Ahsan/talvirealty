"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SafeImage } from "@/components/ui/SafeImage";
import { IMAGES } from "@/lib/constants";

const ORBS = [
  { className: "left-[8%] top-[18%] h-72 w-72", delay: 0 },
  { className: "right-[12%] top-[32%] h-56 w-56", delay: 1.2 },
  { className: "bottom-[22%] left-[38%] h-40 w-40", delay: 2.4 },
];

export function HeroBanner() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const bgX = useTransform(smoothX, [-0.5, 0.5], ["-2%", "2%"]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], ["-1.5%", "1.5%"]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], ["-24px", "24px"]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], ["-16px", "16px"]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <div ref={sectionRef} className="absolute inset-0 overflow-hidden">
      {/* Ken Burns background */}
      <motion.div className="absolute inset-0" style={{ x: bgX, y: bgY }}>
        <div className="hero-ken-burns absolute inset-[-8%]">
          <SafeImage
            src={IMAGES.hero.main}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
      </motion.div>

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-dark/92 via-navy/78 to-navy-light/65" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/85 via-navy-dark/35 to-transparent" />
      <div className="hero-grid-overlay absolute inset-0 opacity-[0.07]" />

      {/* Animated gold orbs */}
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className={`hero-orb pointer-events-none absolute rounded-full bg-gold/20 blur-3xl ${orb.className}`}
          animate={{ y: [0, -18, 0], opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }}
          transition={{ duration: 7 + i, repeat: Infinity, ease: "easeInOut", delay: orb.delay }}
        />
      ))}

      {/* Cursor-follow glow */}
      <motion.div
        className="pointer-events-none absolute h-96 w-96 rounded-full bg-gold/10 blur-[100px]"
        style={{ x: glowX, y: glowY, left: "50%", top: "40%", translateX: "-50%", translateY: "-50%" }}
      />

      {/* Decorative lines */}
      <motion.div
        className="absolute right-[8%] top-[20%] hidden h-px w-32 bg-gradient-to-r from-transparent via-gold/60 to-transparent lg:block"
        animate={{ opacity: [0.3, 0.8, 0.3], scaleX: [0.8, 1, 0.8] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-[28%] left-[6%] hidden h-24 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent lg:block"
        animate={{ opacity: [0.2, 0.6, 0.2], scaleY: [0.7, 1, 0.7] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />

      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-navy-dark to-transparent" />
    </div>
  );
}
