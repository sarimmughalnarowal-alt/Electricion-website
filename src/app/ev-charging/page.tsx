"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaPhone, FaCheckCircle, FaBolt } from "react-icons/fa";
import { MdEvStation } from "react-icons/md";
import { BUSINESS_PHONE, BUSINESS_PHONE_HREF, BUSINESS_CITY } from "@/lib/utils";

const EV_BRANDS = ["Tesla", "Ford", "Rivian", "Chevrolet", "BMW", "Hyundai", "Kia", "Volkswagen", "Audi", "Nissan", "Toyota", "Mercedes-Benz"];

const CHARGER_TYPES = [
  {
    type: "Level 1 (120V)",
    speed: "3–5 miles/hr",
    desc: "Uses a standard outlet — no installation needed. Best for plug-in hybrids or infrequent top-offs.",
    price: "$0 installation",
    ideal: "PHEVs, short daily drives",
    color: "from-gray-800 to-gray-700",
  },
  {
    type: "Level 2 (240V)",
    speed: "15–35 miles/hr",
    desc: "The gold standard for home EV charging. We install a dedicated 240V circuit and EVSE in your garage or carport.",
    price: "Starting at $450",
    ideal: "All EVs, daily drivers",
    color: "from-yellow-electric/20 to-blue-electric/10",
    featured: true,
  },
  {
    type: "NEMA 14-50 Outlet",
    speed: "15–25 miles/hr",
    desc: "A flexible 50-amp outlet that works with most EV travel adapters. More affordable than hardwired EVSE.",
    price: "Starting at $300",
    ideal: "Flexibility, multiple EVs",
    color: "from-gray-800 to-gray-700",
  },
];

const PROCESS = [
  { num: "01", title: "Free Home Assessment", desc: "We evaluate your electrical panel capacity, garage wiring, and ideal charger placement at no charge." },
  { num: "02", title: "Permit & Planning", desc: "We handle all permitting with the City of Austin and design the optimal circuit for your EV's charging needs." },
  { num: "03", title: "Professional Installation", desc: "Our licensed electricians install your circuit and EVSE, routing wiring cleanly through your garage or exterior." },
  { num: "04", title: "Final Inspection", desc: "We schedule and pass the city inspection, then walk you through your new charging setup." },
];

export default function EVChargingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden bg-[#0D0D1A]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-electric/5 via-transparent to-yellow-electric/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <MdEvStation size={64} className="text-yellow-electric mx-auto" />
            </motion.div>
            <span className="inline-block px-3 py-1 mb-6 text-xs font-bold uppercase tracking-[0.2em] text-blue-electric border border-blue-electric/30 rounded-full bg-blue-electric/5">
              EV Charger Installation
            </span>
            <h1 className="font-display text-6xl md:text-8xl text-white mb-6 leading-[0.9]">
              Charge at Home.<br />
              <span className="text-yellow-electric">Charge Fast.</span><br />
              <span className="text-blue-electric">Charge Smart.</span>
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-10">
              Austin&apos;s leading EV charger installer. Level 2 home charging stations for every electric vehicle. Licensed, permitted, inspected.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/contact" className="px-10 py-4 bg-yellow-electric text-bg-dark font-bold text-lg rounded-xl shadow-electric hover:scale-105 transition-all">
                Get Free Estimate
              </Link>
              <a href={BUSINESS_PHONE_HREF} className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-yellow-electric/40 text-white font-bold text-lg rounded-xl hover:border-yellow-electric transition-all">
                <FaPhone /> {BUSINESS_PHONE}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Compatible brands */}
      <section className="py-12 bg-[#1A1A2E] border-y border-yellow-electric/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-xs uppercase tracking-widest font-bold mb-6">Compatible With All Major EV Brands</p>
          <div className="flex flex-wrap justify-center gap-3">
            {EV_BRANDS.map((brand) => (
              <span key={brand} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-gray-300 text-sm hover:border-yellow-electric/40 hover:text-yellow-electric transition-colors">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Charger types */}
      <section className="py-24 bg-bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display text-5xl md:text-6xl text-white mb-4">Choose Your Charging Level</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">Not sure which is right for you? We&apos;ll recommend the best option during your free assessment.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {CHARGER_TYPES.map((c, i) => (
              <motion.div
                key={c.type}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-2xl p-7 border ${c.featured ? "border-yellow-electric/50 shadow-electric" : "border-white/10"} bg-gradient-to-b ${c.color}`}
              >
                {c.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-electric text-bg-dark text-xs font-bold rounded-full whitespace-nowrap">
                    Most Popular
                  </div>
                )}
                <h3 className="text-white font-bold text-xl mb-1">{c.type}</h3>
                <p className="text-yellow-electric font-bold text-lg mb-4">{c.speed}</p>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{c.desc}</p>
                <div className="space-y-1 mb-5">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <FaCheckCircle className="text-yellow-electric shrink-0" size={12} /> {c.price}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <FaCheckCircle className="text-yellow-electric shrink-0" size={12} /> Ideal for: {c.ideal}
                  </div>
                </div>
                <Link href="/contact" className={`block text-center py-2.5 rounded-xl font-bold text-sm transition-all ${c.featured ? "bg-yellow-electric text-bg-dark hover:shadow-electric" : "border border-white/20 text-white hover:border-yellow-electric/50"}`}>
                  Get Estimate
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Installation process */}
      <section className="py-20 bg-[#1A1A2E] border-y border-yellow-electric/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl text-white">Our Installation Process</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((p, i) => (
              <motion.div
                key={p.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <div className="w-12 h-12 rounded-full bg-yellow-electric text-bg-dark font-display text-xl flex items-center justify-center mb-4">
                  {p.num}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-bg-dark text-center">
        <div className="max-w-3xl mx-auto px-4">
          <FaBolt size={48} className="text-yellow-electric mx-auto mb-6" />
          <h2 className="font-display text-5xl text-white mb-4">Ready to Charge at Home?</h2>
          <p className="text-gray-400 text-lg mb-10">Get a free, no-obligation estimate from {BUSINESS_CITY}&apos;s most trusted EV charger installers.</p>
          <Link href="/contact" className="inline-block px-12 py-4 bg-yellow-electric text-bg-dark font-extrabold text-xl rounded-2xl shadow-electric hover:scale-105 hover:shadow-[0_0_50px_rgba(255,215,0,0.6)] transition-all">
            Get My Free EV Charger Estimate
          </Link>
        </div>
      </section>
    </>
  );
}
