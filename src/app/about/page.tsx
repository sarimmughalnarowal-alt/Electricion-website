"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaBolt, FaPhone, FaCheckCircle, FaShieldAlt, FaUsers, FaAward } from "react-icons/fa";
import { BUSINESS_NAME, BUSINESS_CITY, BUSINESS_PHONE, BUSINESS_PHONE_HREF, BUSINESS_LICENSE } from "@/lib/utils";
import AnimatedCounter from "@/components/AnimatedCounter";

const VALUES = [
  { icon: <FaShieldAlt size={24} />, title: "Safety First", desc: "Every job is completed to NEC standards. We never cut corners where your family's safety is at stake." },
  { icon: <FaCheckCircle size={24} />, title: "Honest Pricing", desc: "No hidden fees, no bait-and-switch. We provide written estimates before any work begins." },
  { icon: <FaUsers size={24} />, title: "Experienced Team", desc: "Our electricians average 12+ years in the field. Journeyman and master electricians on every job." },
  { icon: <FaAward size={24} />, title: "Guaranteed Work", desc: "We stand behind our craftsmanship. If something isn't right, we come back and fix it — no charge." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-electric relative overflow-hidden">
        <div className="absolute inset-0 bg-yellow-electric/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-3 py-1 mb-6 text-xs font-bold uppercase tracking-[0.2em] text-yellow-electric border border-yellow-electric/30 rounded-full bg-yellow-electric/5">
              About Us
            </span>
            <h1 className="font-display text-6xl md:text-8xl text-white mb-6">
              Austin&apos;s Most Trusted<br />
              <span className="text-yellow-electric">Electrical Team</span>
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">{BUSINESS_LICENSE} — Serving {BUSINESS_CITY} for 18+ years.</p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="inline-block px-3 py-1 mb-4 text-xs font-bold uppercase tracking-[0.2em] text-yellow-electric border border-yellow-electric/30 rounded-full bg-yellow-electric/5">
              Our Story
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-6">
              Built on Honesty,<br />Powered by Expertise
            </h2>
            <p className="text-gray-400 text-base leading-relaxed mb-4">
              {BUSINESS_NAME} was founded in 2006 by master electrician David Cole, who grew frustrated watching Austin homeowners get overcharged by companies that prioritized profit over quality. He built a team on the opposite principle: give every customer the same care you would give your own family.
            </p>
            <p className="text-gray-400 text-base leading-relaxed mb-4">
              Today, we employ 24 licensed electricians serving the Greater Austin area. We handle everything from single-outlet repairs to complete commercial buildouts — and we&apos;re available 24/7 for true electrical emergencies.
            </p>
            <p className="text-gray-400 text-base leading-relaxed mb-8">
              Every technician is background-checked, drug-tested, and holds current licensing under the Texas Department of Licensing and Regulation. We carry $2 million in general liability insurance and workers&apos; compensation on every job.
            </p>
            <a href={BUSINESS_PHONE_HREF} className="inline-flex items-center gap-2 px-8 py-4 bg-yellow-electric text-bg-dark font-bold rounded-xl shadow-electric hover:scale-105 transition-all">
              <FaPhone /> Call Us Today
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { value: 18, suffix: "+", label: "Years in Business" },
              { value: 24, suffix: "", label: "Licensed Electricians" },
              { value: 4200, suffix: "+", label: "Jobs Completed" },
              { value: 2, suffix: "M", prefix: "$", label: "Liability Coverage" },
            ].map(({ value, suffix, prefix, label }) => (
              <div key={label} className="glass rounded-2xl p-6 text-center">
                <div className="font-display text-4xl text-yellow-electric text-glow-yellow mb-1">
                  <AnimatedCounter target={value} suffix={suffix} prefix={prefix ?? ""} />
                </div>
                <p className="text-gray-400 text-sm">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#1A1A2E] border-y border-yellow-electric/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl text-white">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 text-center hover:border-yellow-electric/40 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-yellow-electric/10 text-yellow-electric flex items-center justify-center mx-auto mb-4">{v.icon}</div>
                <h3 className="text-white font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-bg-dark text-center">
        <div className="max-w-2xl mx-auto px-4">
          <FaBolt size={40} className="text-yellow-electric mx-auto mb-4" />
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Work With Austin&apos;s Best</h2>
          <p className="text-gray-400 text-lg mb-8">Call today for a no-pressure, no-obligation free estimate on any electrical project.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-yellow-electric text-bg-dark font-bold text-xl rounded-xl shadow-electric hover:scale-105 transition-all">
            Get Free Estimate
          </Link>
        </div>
      </section>
    </>
  );
}
