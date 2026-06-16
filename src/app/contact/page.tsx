"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaBolt } from "react-icons/fa";
import {
  BUSINESS_NAME, BUSINESS_PHONE, BUSINESS_PHONE_HREF,
  BUSINESS_EMAIL, BUSINESS_ADDRESS, BUSINESS_CITY,
} from "@/lib/utils";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "", phone: "", email: "", service: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
    setSubmitting(false);
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-electric relative overflow-hidden">
        <div className="absolute inset-0 bg-yellow-electric/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-3 py-1 mb-6 text-xs font-bold uppercase tracking-[0.2em] text-yellow-electric border border-yellow-electric/30 rounded-full bg-yellow-electric/5">
              Contact Us
            </span>
            <h1 className="font-display text-6xl md:text-8xl text-white mb-4">
              Get Your<br /><span className="text-yellow-electric">Free Estimate</span>
            </h1>
            <p className="text-gray-400 text-xl">We typically respond within 30 minutes during business hours.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl text-white mb-8">Contact Information</h2>
            <div className="space-y-6">
              {[
                { icon: <FaPhone size={18} />, label: "Phone", value: BUSINESS_PHONE, href: BUSINESS_PHONE_HREF },
                { icon: <FaEnvelope size={18} />, label: "Email", value: BUSINESS_EMAIL, href: `mailto:${BUSINESS_EMAIL}` },
                { icon: <FaMapMarkerAlt size={18} />, label: "Address", value: BUSINESS_ADDRESS, href: null },
                { icon: <FaClock size={18} />, label: "Hours", value: "Mon–Fri 7am–7pm • Sat 8am–5pm • 24/7 Emergency", href: null },
              ].map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-yellow-electric/10 text-yellow-electric flex items-center justify-center shrink-0 mt-0.5">
                    {icon}
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-white font-medium hover:text-yellow-electric transition-colors">{value}</a>
                    ) : (
                      <p className="text-white font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-5 bg-red-900/20 border border-red-500/30 rounded-2xl">
              <p className="text-red-400 text-xs font-bold uppercase tracking-wider mb-1">24/7 Emergency Dispatch</p>
              <p className="text-gray-300 text-sm mb-3">For electrical emergencies, don&apos;t fill out a form — call us directly.</p>
              <a href={BUSINESS_PHONE_HREF} className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white font-bold rounded-lg hover:bg-red-500 transition-colors">
                <FaPhone /> Call Emergency Line Now
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center"
              >
                <div className="w-20 h-20 rounded-full bg-yellow-electric/10 flex items-center justify-center mb-6">
                  <FaBolt size={36} className="text-yellow-electric" />
                </div>
                <h3 className="text-white font-bold text-2xl mb-3">Message Received!</h3>
                <p className="text-gray-400 text-base">We&apos;ll contact you within 30 minutes to schedule your free estimate. If it&apos;s an emergency, please call us directly at <a href={BUSINESS_PHONE_HREF} className="text-yellow-electric font-semibold">{BUSINESS_PHONE}</a>.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
                <h2 className="font-display text-2xl text-white mb-2">Request a Free Estimate</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1.5" htmlFor="name">Full Name *</label>
                    <input
                      id="name" name="name" type="text" required
                      value={formState.name} onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-yellow-electric/50 transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1.5" htmlFor="phone">Phone Number *</label>
                    <input
                      id="phone" name="phone" type="tel" required
                      value={formState.phone} onChange={handleChange}
                      placeholder="(512) 555-0100"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-yellow-electric/50 transition-colors text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1.5" htmlFor="email">Email Address</label>
                  <input
                    id="email" name="email" type="email"
                    value={formState.email} onChange={handleChange}
                    placeholder="you@email.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-yellow-electric/50 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1.5" htmlFor="service">Service Needed *</label>
                  <select
                    id="service" name="service" required
                    value={formState.service} onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-yellow-electric/50 transition-colors text-sm"
                  >
                    <option value="">Select a service...</option>
                    <option>Main Panel Upgrade</option>
                    <option>EV Charger Installation</option>
                    <option>Whole-Home Rewiring</option>
                    <option>Lighting & Smart Home</option>
                    <option>Generator Installation</option>
                    <option>Commercial Electrical</option>
                    <option>Emergency Service</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1.5" htmlFor="message">Tell Us More</label>
                  <textarea
                    id="message" name="message" rows={4}
                    value={formState.message} onChange={handleChange}
                    placeholder="Describe your project or issue..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-yellow-electric/50 transition-colors text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-yellow-electric text-bg-dark font-bold rounded-xl shadow-electric hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,215,0,0.5)] transition-all disabled:opacity-60 disabled:cursor-not-allowed text-base"
                >
                  {submitting ? "Sending..." : "Get My Free Estimate →"}
                </button>
                <p className="text-center text-gray-600 text-xs">No spam. No obligations. We respond within 30 minutes.</p>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
