"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/constants";
import { areaRevealViewport, slideInFromRight } from "@/lib/motion";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${formData.name}`
      );
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: "success",
        message: `Opening your email client to message ${PROFILE.email}.`,
      });
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
      return;
    }

    const formDataObj = new FormData();
    formDataObj.append("access_key", accessKey);
    formDataObj.append("name", formData.name);
    formDataObj.append("email", formData.email);
    formDataObj.append("message", formData.message);
    formDataObj.append("from_name", `${PROFILE.name} Portfolio Contact Form`);
    formDataObj.append("subject", "New Contact Form Submission");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataObj,
      });

      const data = await response.json();

      if (data.success) {
        setStatus({
          type: "success",
          message: "Message sent successfully! I'll get back to you soon.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error(data.message || "Failed to send message");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus({
        type: "error",
        message: `Failed to send message. Please email directly at ${PROFILE.email}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      variants={slideInFromRight(0.2)}
      initial="hidden"
      whileInView="visible"
      viewport={areaRevealViewport}
      className="exec-card w-full max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl shadow-2xl shadow-black/30 border border-slate-700/80"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
        Send me a message
      </h2>

      {status.message && (
        <div
          className={`p-4 mb-6 rounded-xl text-sm ${
            status.type === "success"
              ? "bg-emerald-900/30 border border-emerald-500/50 text-emerald-300"
              : "bg-red-900/30 border border-red-500/50 text-red-300"
          }`}
        >
          {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-slate-300 mb-1.5"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-[#070d1a] border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60 focus:border-sky-400 transition-all"
            placeholder="Your name"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-300 mb-1.5"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-[#070d1a] border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60 focus:border-sky-400 transition-all"
            placeholder="your.email@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-slate-300 mb-1.5"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-[#070d1a] border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60 focus:border-sky-400 transition-all resize-none"
            placeholder="Share your requirement, hotlist inquiry, or opportunity..."
          />
        </div>

        <div className="flex justify-center pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`px-8 py-3 button-gold font-bold rounded-xl ${
              isSubmitting ? "opacity-70 cursor-not-allowed" : "cursor-pointer"
            }`}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </div>
      </form>
    </motion.div>
  );
};
