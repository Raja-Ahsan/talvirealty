"use client";

import Link from "next/link";
import { ArrowRight, Phone, MapPin, TrendingUp, Award, Home } from "lucide-react";
import { motion } from "framer-motion";
import { SITE, IMAGES, FEATURED_LISTINGS } from "@/lib/constants";
import { PropertySearchBar } from "@/components/search/PropertySearchBar";
import { SafeImage } from "@/components/ui/SafeImage";
import { HeroBanner } from "@/components/hero/HeroBanner";

const STATS = [
  { icon: Home, value: "500+", label: "Homes Sold" },
  { icon: TrendingUp, value: "$2.1B+", label: "Volume Closed" },
  { icon: Award, value: "15+", label: "Years Experience" },
];

const headlineWords = ["The", "Right", "Representation"];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const cardFloat = (delay: number) => ({
  initial: { opacity: 0, y: 40, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function HeroSection() {
  const featured = FEATURED_LISTINGS[0];

  return (
    <section className="relative min-h-[100vh] overflow-hidden">
      <HeroBanner />

      <div className="container-talvi relative z-10 flex min-h-[100vh] flex-col justify-center px-5 py-24 md:px-8 md:py-28 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">
          {/* Left — copy & CTAs */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="inline-flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Residential · Commercial · California
              </p>
            </motion.div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.02] tracking-tight text-white md:text-5xl lg:text-6xl xl:text-[4.25rem]">
              {headlineWords.map((word) => (
                <motion.span
                  key={word}
                  variants={item}
                  className="mr-[0.28em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
              <br />
              <motion.span
                variants={item}
                className="hero-shimmer-text inline-block text-gradient-gold"
              >
                Changes Everything.
              </motion.span>
            </h1>

            <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
              {SITE.description}
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/search-homes"
                className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gold px-8 text-sm font-semibold text-white shadow-lg transition-all hover:bg-gold-light hover:shadow-xl"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                Explore Properties
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/home-value"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-8 text-sm font-semibold text-white backdrop-blur transition-all hover:border-gold/40 hover:bg-white/15"
              >
                Get Home Value
              </Link>
              <a
                href={`tel:${SITE.phoneTel}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-8 text-sm font-semibold text-white transition-all hover:border-gold hover:text-gold"
              >
                <Phone className="h-4 w-4" />
                Call Us
              </a>
            </motion.div>

            {/* Stats strip */}
            <motion.div
              variants={item}
              className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-8 sm:gap-6"
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <stat.icon className="mx-auto mb-2 h-4 w-4 text-gold sm:mx-0" />
                  <p className="font-display text-xl font-bold text-white md:text-2xl">{stat.value}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-wider text-white/45 sm:text-xs">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.p variants={item} className="mt-8 text-xs uppercase tracking-[0.16em] text-white/35">
              California Real Estate Brokerage · DRE #{SITE.dre}
            </motion.p>
          </motion.div>

          {/* Right — bento property showcase */}
          <div className="relative hidden lg:block">
            <motion.div
              {...cardFloat(0.25)}
              className="relative z-10 overflow-hidden rounded-3xl border border-white/15 shadow-2xl"
            >
              <div className="relative aspect-[4/5]">
                <SafeImage
                  src={IMAGES.hero.main}
                  alt="Featured Orinda estate"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="40vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/20 to-transparent" />
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                  className="absolute left-4 top-4 rounded-full border border-gold/30 bg-gold/15 px-4 py-1.5 text-xs font-semibold text-gold backdrop-blur"
                >
                  New Listing
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-display text-2xl font-bold text-gold">{featured.price}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-white/80">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    {featured.address}
                  </p>
                  <div className="mt-3 flex gap-4 text-xs text-white/55">
                    <span>{featured.beds} Beds</span>
                    <span>{featured.baths} Baths</span>
                    <span>{featured.sqft} sqft</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating side cards */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: [0, -10, 0], scale: 1 }}
              transition={{
                opacity: { duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] as const },
                scale: { duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] as const },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.45 },
              }}
              className="absolute -left-8 top-8 z-20 w-44 overflow-hidden rounded-2xl border border-white/15 shadow-xl"
            >
              <div className="relative aspect-square">
                <SafeImage src={IMAGES.hero.property2} alt="Lafayette home" fill className="object-cover" sizes="180px" />
                <div className="absolute inset-0 bg-navy-dark/30" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: [0, 12, 0], scale: 1 }}
              transition={{
                opacity: { duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] as const },
                scale: { duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] as const },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.1 },
              }}
              className="absolute -right-6 bottom-16 z-20 w-52 overflow-hidden rounded-2xl border border-white/15 shadow-xl"
            >
              <div className="relative aspect-[4/3]">
                <SafeImage src={IMAGES.hero.property3} alt="Walnut Creek home" fill className="object-cover" sizes="208px" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 to-transparent" />
                <p className="absolute bottom-3 left-3 text-xs font-semibold text-white">Walnut Creek</p>
              </div>
            </motion.div>

            {/* Glass accent card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -bottom-4 right-8 z-30 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-md"
            >
              <p className="text-[10px] uppercase tracking-wider text-gold">East Bay Focus</p>
              <p className="mt-1 font-display text-lg font-bold text-white">4 Premium Markets</p>
            </motion.div>
          </div>
        </div>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 w-full lg:mt-14"
        >
          <PropertySearchBar variant="hero" />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 hidden justify-center lg:flex"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">Scroll</span>
            <div className="h-10 w-px bg-gradient-to-b from-gold/60 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
