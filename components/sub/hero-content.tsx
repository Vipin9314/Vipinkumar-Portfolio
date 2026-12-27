"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  BriefcaseIcon,
  CheckBadgeIcon,
  GlobeAmericasIcon,
  MapPinIcon,
} from "@heroicons/react/24/solid";

import { HERO_STATS, PROFILE } from "@/constants";
import {
  slideInFromLeft,
  slideInFromTop,
  wordRevealItem,
  wordStaggerContainer,
  zoomOutEase,
} from "@/lib/motion";

const StatisticItem = ({
  number,
  label,
  delay,
}: {
  number: string;
  label: string;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 1.1 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.55, delay, ease: zoomOutEase }}
    whileHover={{ y: -4, scale: 1.03 }}
    className="exec-card flex flex-col items-center p-3.5 rounded-xl border border-slate-700/70 hover:border-amber-400/70 transition-colors shadow-lg shadow-black/20"
  >
    <span className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-sky-300 via-blue-400 to-amber-300 bg-clip-text text-transparent">
      {number}
    </span>
    <span className="text-[11px] sm:text-xs font-medium text-slate-400 text-center mt-1 tracking-wide">
      {label}
    </span>
  </motion.div>
);

const GREETING_WORDS = [
  { text: "Hi,", highlight: false },
  { text: "I'm", highlight: false },
  { text: PROFILE.firstName, highlight: true },
  { text: PROFILE.lastName, highlight: true },
];

const TITLE_WORDS = PROFILE.title.split(" ");

const QUICK_WORKFLOW = [
  "Boolean Search",
  "Profile Branding",
  "Vendor Outreach",
  "Rate Negotiation",
  "Onboarding",
];

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-24 sm:pt-28 lg:pt-36 w-full max-w-[1440px] mx-auto z-[20]"
    >
      {/* Left Column: Intro, Word-by-Word Name, Summary, CTAs, Stats */}
      <div className="order-2 lg:order-1 w-full lg:w-[58%] flex flex-col gap-4 justify-center text-center lg:text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[14px] border border-sky-500/40 mx-auto lg:mx-0"
        >
          <span className="relative flex h-2.5 w-2.5 mr-2.5 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <h1 className="Welcome-text text-xs sm:text-[13px] font-semibold tracking-wide">
            {PROFILE.tagline}
          </h1>
        </motion.div>

        <div className="flex flex-col gap-2 mt-2">
          {/* Word-by-word zoom-out animated name */}
          <motion.h2
            variants={wordStaggerContainer(0.2, 0.35)}
            initial="hidden"
            animate="visible"
            aria-label={`Hi, I'm ${PROFILE.name}`}
            className="flex flex-wrap justify-center lg:justify-start gap-x-3 sm:gap-x-4 text-4xl sm:text-5xl md:text-6xl xl:text-[66px] font-extrabold tracking-tight text-white leading-tight"
          >
            {GREETING_WORDS.map((word) => (
              <motion.span
                key={word.text}
                variants={wordRevealItem}
                className={
                  word.highlight
                    ? "inline-block text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-400 to-amber-300"
                    : "inline-block"
                }
              >
                {word.text}
              </motion.span>
            ))}
          </motion.h2>

          {/* Word-by-word animated role title */}
          <motion.div
            variants={wordStaggerContainer(0.14, 1.15)}
            initial="hidden"
            animate="visible"
            aria-label={PROFILE.title}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 text-xl sm:text-2xl md:text-3xl font-semibold text-slate-300"
          >
            {TITLE_WORDS.map((word) => (
              <motion.span
                key={word}
                variants={wordRevealItem}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
            <motion.span
              variants={wordRevealItem}
              className="inline-flex items-center gap-1 ml-2 text-xs sm:text-sm font-semibold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/40"
            >
              <CheckBadgeIcon className="w-4 h-4 text-amber-400" />
              M9 Consulting Inc.
            </motion.span>
          </motion.div>
        </div>

        <motion.p
          variants={slideInFromLeft(1.45)}
          className="text-sm sm:text-base md:text-lg text-slate-300/90 my-2 max-w-[660px] mx-auto lg:mx-0 leading-relaxed"
        >
          {PROFILE.summary}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={slideInFromLeft(1.65)}
          className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start mt-2"
        >
          <a
            href="#experience"
            className="py-3 px-6 button-primary text-center text-white font-semibold cursor-pointer rounded-xl text-sm sm:text-base"
          >
            View Experience
          </a>
          <a
            href={PROFILE.resumePath}
            download="Vipin_Kumar_Resume.pdf"
            className="py-3 px-6 button-gold text-center font-bold cursor-pointer rounded-xl text-sm sm:text-base"
          >
            Download Resume
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="py-3 px-6 border border-slate-600/80 hover:border-sky-400 bg-slate-900/50 text-center text-slate-200 hover:text-white font-semibold cursor-pointer rounded-xl text-sm sm:text-base transition-all hover:-translate-y-0.5"
          >
            LinkedIn Profile
          </a>
        </motion.div>

        {/* Verified Factual Stats */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-6">
          {HERO_STATS.map((stat, index) => (
            <StatisticItem
              key={stat.label}
              number={stat.number}
              label={stat.label}
              delay={1.75 + index * 0.1}
            />
          ))}
        </div>
      </div>

      {/* Right Column: Executive Bench Sales Profile Showcase Card (shown first on mobile) */}
      <motion.div
        initial={{ opacity: 0, scale: 1.15, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.95, delay: 0.4, ease: zoomOutEase }}
        className="order-1 lg:order-2 w-full max-w-[430px] lg:w-[40%] flex justify-center items-center"
      >
        <div className="relative w-full">
          {/* Outer glowing gradient aura */}
          <div
            aria-hidden="true"
            className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-blue-500/45 via-cyan-400/20 to-amber-400/45 blur-xl opacity-75"
          />

          <div className="relative exec-card rounded-3xl border border-slate-700/80 p-6 sm:p-7 shadow-2xl">
            {/* Top card status bar */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Active Bench Sales Specialist
              </div>
              <GlobeAmericasIcon className="w-5 h-5 text-sky-400" />
            </div>

            {/* Portrait Photo with animated gradient ring */}
            <div className="flex flex-col items-center text-center">
              <motion.div
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full p-[3px] bg-gradient-to-br from-sky-400 via-blue-500 to-amber-400 shadow-xl shadow-blue-900/50 mb-4"
              >
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0a1222]">
                  <Image
                    src={PROFILE.photoPath}
                    alt={PROFILE.name}
                    fill
                    sizes="176px"
                    className="object-cover object-top"
                    draggable={false}
                    priority
                  />
                </div>
              </motion.div>

              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {PROFILE.name}
              </h3>
              <p className="text-sm font-medium text-sky-300 flex items-center gap-1.5 mt-1">
                <BriefcaseIcon className="w-4 h-4 text-amber-400" />
                {PROFILE.title} &bull; US IT Staffing
              </p>
              <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                <MapPinIcon className="w-3.5 h-3.5 text-slate-500" />
                {PROFILE.location}
              </p>
            </div>

            {/* Engagement Models */}
            <div className="grid grid-cols-3 gap-2 my-5">
              {["C2C", "W2", "1099"].map((model) => (
                <div
                  key={model}
                  className="text-center py-2 rounded-lg bg-slate-900/80 border border-slate-700/70 text-xs sm:text-sm font-bold text-amber-300 tracking-wide"
                >
                  {model}
                </div>
              ))}
            </div>

            {/* Mini Placement Flow Strip */}
            <div className="pt-4 border-t border-slate-800">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 mb-3 text-center">
                Full-Cycle Bench Marketing Flow
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {QUICK_WORKFLOW.map((step, i) => (
                  <motion.span
                    key={step}
                    initial={{ opacity: 0, scale: 1.15 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 1.2 + i * 0.1,
                      duration: 0.45,
                      ease: zoomOutEase,
                    }}
                    className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-sky-500/10 text-sky-200 border border-sky-500/30"
                  >
                    {step}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
