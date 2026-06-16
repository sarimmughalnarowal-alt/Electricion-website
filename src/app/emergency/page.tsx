"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaPhone, FaExclamationTriangle, FaBolt, FaCheckCircle, FaClock } from "react-icons/fa";
import { BUSINESS_PHONE, BUSINESS_PHONE_HREF } from "@/lib/utils";

const EMERGENCY_SIGNS = [
  "Burning smell from outlets or your electrical panel",
  "Sparking or arcing from any outlet, switch, or fixture",
  "Complete or partial power outage in your home",
  "Flickering lights throughout multiple rooms",
  "Circuit breaker that won't reset or keeps tripping",
  "Hot outlets, switch covers, or panel door",
  "Buzzing or humming sounds from your walls or panel",
  "Water contact with any electrical component",
];

const STEPS = [
  { step: "01", title: "Call Us Now", desc: "Dial our 24/7 emergency line. A live dispatcher answers immediately — no hold music, no voicemail." },
  { step: "02", title: "Safety First", desc: "Our dispatcher will guide you through immediate safety steps while we dispatch a licensed electrician." },
  { step: "03", title: "Fast Arrival", desc: "Our closest licensed technician is dispatched and will arrive as quickly as possible." },
  { step: "04", title: "Problem Solved", desc: "We diagnose and repair your electrical emergency on the spot. Most issues resolved in a single visit." },
];

export default function EmergencyPage() {
  return (
    <>
      {/* Hero — Red theme */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-red-950 via-[#1A0000] to-bg-dark relative overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute inset-0 bg-red-500 pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="inline-flex items-center gap-2 px-5 py-2 mb-8 bg-red-600 rounded-full text-white font-bold text-sm uppercase tracking-wider"
            >
              <FaExclamationTriangle /> 24/7 Emergency Electrical Service
            </motion.div>
            <h1 className="font-display text-6xl md:text-8xl text-white mb-6 leading-[0.9]">
              Electrical<br />
              <span className="text-yellow-electric">Emergency?</span>
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto mb-10">
              Don&apos;t wait. Electrical emergencies can cause fires, injuries, or death. Our licensed emergency electricians are on standby right now.
            </p>
            <motion.a
              href={BUSINESS_PHONE_HREF}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              animate={{ boxShadow: ["0 0 20px rgba(255,215,0,0.4)", "0 0 50px rgba(255,215,0,0.7)", "0 0 20px rgba(255,215,0,0.4)"] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center gap-3 px-12 py-5 bg-yellow-electric text-bg-dark font-extrabold text-2xl rounded-2xl"
            >
              <FaPhone />
              CALL NOW — {BUSINESS_PHONE}
            </motion.a>
            <p className="mt-4 text-gray-400 text-sm">Live answer 24 hours a day, 7 days a week, 365 days a year</p>
          </motion.div>
        </div>
      </section>

      {/* Warning signs */}
      <section className="py-20 bg-bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <FaExclamationTriangle size={36} className="text-red-500 mx-auto mb-4" />
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Signs You Need Emergency Service NOW</h2>
            <p className="text-gray-400">If you notice any of the following, call us immediately and consider shutting off your main breaker.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {EMERGENCY_SIGNS.map((sign, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-start gap-3 p-4 bg-red-900/15 border border-red-500/20 rounded-xl"
              >
                <FaExclamationTriangle className="text-red-400 mt-0.5 shrink-0" size={14} />
                <span className="text-gray-300 text-sm">{sign}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-[#1A1A2E] border-y border-yellow-electric/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl text-white">How Our Emergency Response Works</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 text-center relative overflow-hidden"
              >
                <div className="absolute top-3 right-3 font-display text-5xl text-white/5">{s.step}</div>
                <div className="w-12 h-12 rounded-full bg-yellow-electric text-bg-dark font-display text-xl flex items-center justify-center mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="py-20 bg-bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl text-white mb-8">Our Emergency Service Guarantee</h2>
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {[
              { icon: <FaPhone size={20} />, label: "Live Answer 24/7", desc: "Real person, every call" },
              { icon: <FaClock size={20} />, label: "Fast Dispatch", desc: "We move immediately" },
              { icon: <FaCheckCircle size={20} />, label: "Licensed Tech", desc: "Master or journeyman" },
            ].map(({ icon, label, desc }) => (
              <div key={label} className="glass rounded-xl p-5 text-center">
                <div className="text-yellow-electric mb-2 flex justify-center">{icon}</div>
                <p className="text-white font-bold">{label}</p>
                <p className="text-gray-400 text-xs mt-1">{desc}</p>
              </div>
            ))}
          </div>
          <a
            href={BUSINESS_PHONE_HREF}
            className="inline-flex items-center gap-3 px-12 py-5 bg-yellow-electric text-bg-dark font-extrabold text-2xl rounded-2xl shadow-electric hover:scale-105 transition-all"
          >
            <FaBolt /> Call Emergency Line
          </a>
        </div>
      </section>
    </>
  );
}
