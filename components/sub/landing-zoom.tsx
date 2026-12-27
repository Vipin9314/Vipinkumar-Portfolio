"use client";

import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";
import { zoomOutEase } from "@/lib/motion";

export const LandingZoom = ({ children }: PropsWithChildren) => {
  return (
    <motion.div
      initial={{ scale: 1.14, opacity: 0.25 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.05, ease: zoomOutEase }}
      style={{ transformOrigin: "top center" }}
      className="w-full will-change-transform"
    >
      {children}
    </motion.div>
  );
};
