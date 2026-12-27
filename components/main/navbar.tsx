"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { NAV_LINKS, PROFILE, SOCIALS } from "@/constants";
import { zoomOutEase } from "@/lib/motion";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  return (
    <motion.header
      initial={{ y: -24, scale: 1.05, opacity: 0 }}
      animate={{ y: 0, scale: 1, opacity: 1 }}
      transition={{ duration: 0.7, ease: zoomOutEase }}
      className="w-full h-[64px] md:h-[70px] fixed top-0 shadow-lg shadow-black/30 bg-[#060b16]/85 backdrop-blur-xl border-b border-slate-800/70 z-50 px-4 sm:px-6 md:px-10"
    >
      <div className="w-full max-w-[1440px] h-full flex items-center justify-between m-auto">
        {/* Monogram Logo + Name */}
        <Link href="#about-me" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-sky-400 to-amber-400 p-[2px] group-hover:scale-105 transition-transform duration-300 shadow-md shadow-blue-900/40">
            <div className="w-full h-full rounded-[10px] bg-[#081020] flex items-center justify-center">
              <span className="text-sm font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-amber-300">
                {PROFILE.initials}
              </span>
            </div>
          </div>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-bold text-sm lg:text-base text-white group-hover:text-sky-300 transition-colors">
              {PROFILE.name}
            </span>
            <span className="text-[11px] font-medium text-amber-300/90">
              {PROFILE.title}
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center justify-center h-full">
          <div className="flex items-center justify-between gap-6 border border-slate-700/70 bg-slate-900/60 px-6 py-2 rounded-full text-sm font-medium text-slate-200 shadow-inner">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-amber-300 transition-colors whitespace-nowrap"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </nav>

        {/* Social Icons (Desktop) */}
        <div className="hidden md:flex flex-row gap-3 items-center">
          {SOCIALS.map(({ link, name, icon: Icon }) => {
            const isExternal = link.startsWith("http");
            return (
              <Link
                href={link}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer noopener" : undefined}
                aria-label={name}
                title={name}
                key={name}
                className="p-2 rounded-lg bg-slate-900/70 border border-slate-700/70 text-slate-200 hover:text-amber-300 hover:border-amber-400/50 transition-all hover:-translate-y-0.5"
              >
                <Icon className="h-4 w-4" />
              </Link>
            );
          })}
        </div>

        {/* Hamburger Menu */}
        <button
          className="md:hidden text-white focus:outline-none text-3xl"
          aria-label="Toggle navigation menu"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[64px] left-0 w-full bg-[#060b16]/98 backdrop-blur-xl border-b border-slate-800 p-5 flex flex-col items-center text-slate-200 md:hidden shadow-2xl">
          <div className="flex flex-col items-center gap-4 w-full">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-amber-300 transition text-center w-full py-1 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
          </div>

          <div className="flex justify-center gap-4 mt-6">
            {SOCIALS.map(({ link, name, icon: Icon }) => {
              const isExternal = link.startsWith("http");
              return (
                <Link
                  href={link}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer noopener" : undefined}
                  aria-label={name}
                  key={name}
                  className="p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white hover:text-amber-300 transition-colors"
                >
                  <Icon className="h-5 w-5" />
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </motion.header>
  );
};
