"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { RxLinkedinLogo } from "react-icons/rx";
import { PROFILE } from "@/constants";
import { areaReveal } from "@/lib/motion";
import { ContactForm } from "./contact-form";

const Contact = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-12 md:py-20 w-full h-full relative z-[20]"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...areaReveal(0)} className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Get In{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-amber-300">
              Touch
            </span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-amber-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Reach out for US IT staffing requirements, bench consultant hotlists,
            vendor partnerships, or recruitment opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-5">
            <motion.div
              {...areaReveal(0.08)}
              whileHover={{ x: 4 }}
              className="exec-card flex items-start space-x-4 p-4 rounded-2xl border border-slate-700/70 hover:border-sky-400/60 transition-colors"
            >
              <div className="bg-sky-500/15 border border-sky-400/30 p-3 rounded-xl flex-shrink-0">
                <MdEmail className="text-2xl text-sky-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-0.5">Email</h3>
                <a
                  href={PROFILE.emailHref}
                  className="text-slate-300 hover:text-amber-300 transition-colors break-all text-sm sm:text-base"
                >
                  {PROFILE.email}
                </a>
              </div>
            </motion.div>

            <motion.div
              {...areaReveal(0.16)}
              whileHover={{ x: 4 }}
              className="exec-card flex items-start space-x-4 p-4 rounded-2xl border border-slate-700/70 hover:border-amber-400/60 transition-colors"
            >
              <div className="bg-amber-500/15 border border-amber-400/30 p-3 rounded-xl flex-shrink-0">
                <MdPhone className="text-2xl text-amber-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-0.5">Phone</h3>
                <a
                  href={PROFILE.phoneHref}
                  className="text-slate-300 hover:text-amber-300 transition-colors text-sm sm:text-base"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </motion.div>

            <motion.div
              {...areaReveal(0.24)}
              whileHover={{ x: 4 }}
              className="exec-card flex items-start space-x-4 p-4 rounded-2xl border border-slate-700/70 hover:border-sky-400/60 transition-colors"
            >
              <div className="bg-sky-500/15 border border-sky-400/30 p-3 rounded-xl flex-shrink-0">
                <RxLinkedinLogo className="text-2xl text-sky-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-0.5">
                  LinkedIn
                </h3>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-slate-300 hover:text-amber-300 transition-colors break-all text-sm sm:text-base"
                >
                  {PROFILE.linkedinDisplay}
                </a>
              </div>
            </motion.div>

            <motion.div
              {...areaReveal(0.32)}
              whileHover={{ x: 4 }}
              className="exec-card flex items-start space-x-4 p-4 rounded-2xl border border-slate-700/70 hover:border-emerald-400/60 transition-colors"
            >
              <div className="bg-emerald-500/15 border border-emerald-400/30 p-3 rounded-xl flex-shrink-0">
                <MdLocationOn className="text-2xl text-emerald-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-0.5">
                  Location
                </h3>
                <p className="text-slate-300 text-sm sm:text-base">
                  {PROFILE.location}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="lg:pl-4">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
