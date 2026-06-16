"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaBolt, FaPhone, FaNetworkWired, FaLightbulb,
  FaServer, FaBuilding, FaCheckCircle,
} from "react-icons/fa";
import { MdEvStation } from "react-icons/md";
import { BUSINESS_PHONE, BUSINESS_PHONE_HREF, SERVICES } from "@/lib/utils";

const ICON_MAP: Record<string, React.ReactNode> = {
  FaBolt: <FaBolt size={36} />,
  FaChargingStation: <MdEvStation size={36} />,
  FaNetworkWired: <FaNetworkWired size={36} />,
  FaLightbulb: <FaLightbulb size={36} />,
  FaServer: <FaServer size={36} />,
  FaBuilding: <FaBuilding size={36} />,
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-electric relative overflow-hidden">
        <div className="absolute inset-0 bg-yellow-electric/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block px-3 py-1 mb-6 text-xs font-bold uppercase tracking-[0.2em] text-yellow-electric border border-yellow-electric/30 rounded-full bg-yellow-electric/5">
              Our Services
            </span>
            <h1 className="font-display text-6xl md:text-8xl text-white mb-6">
              Electrical Services<br />
              <span className="text-yellow-electric">Done Right</span>
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-10">
              Licensed, bonded, and insured — covering every residential and commercial electrical need in Austin, TX.
            </p>
            <a
              href={BUSINESS_PHONE_HREF}
              className="inline-flex items-center gap-2 px-8 py-4 bg-yellow-electric text-bg-dark font-bold rounded-xl shadow-electric hover:scale-105 transition-all"
            >
              <FaPhone /> Call for Free Estimate
            </a>
          </motion.div>
        </div>
      </section>

      {/* Services detail */}
      <section className="py-24 bg-bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className="glass rounded-2xl p-8 flex flex-col lg:flex-row gap-8 items-start hover:border-yellow-electric/40 transition-colors"
              >
                <div className="w-20 h-20 shrink-0 rounded-2xl bg-yellow-electric/10 flex items-center justify-center text-yellow-electric shadow-electric">
                  {ICON_MAP[svc.icon]}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-4 mb-3">
                    <h2 className="text-white font-bold text-2xl">{svc.title}</h2>
                    <span className="px-3 py-1 bg-yellow-electric/10 border border-yellow-electric/30 rounded-full text-yellow-electric text-sm font-semibold">
                      {svc.price}
                    </span>
                  </div>
                  <p className="text-gray-400 text-base leading-relaxed mb-4">{svc.fullDesc}</p>
                  <div className="flex flex-wrap gap-2">
                    {["Licensed Techs", "Same-Day Availability", "Written Estimate", "Workmanship Guarantee"].map((tag) => (
                      <span key={tag} className="flex items-center gap-1.5 text-xs text-gray-400 bg-white/5 px-2.5 py-1 rounded-full">
                        <FaCheckCircle className="text-yellow-electric" size={10} /> {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="shrink-0">
                  <Link
                    href="/contact"
                    className="px-6 py-3 bg-yellow-electric text-bg-dark font-bold rounded-xl hover:scale-105 hover:shadow-electric transition-all text-sm whitespace-nowrap"
                  >
                    Get Free Estimate
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1A1A2E] border-t border-yellow-electric/20 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Don&apos;t See Your Service?</h2>
          <p className="text-gray-400 text-lg mb-8">Call us — we handle nearly every electrical situation and will give you an honest assessment.</p>
          <a href={BUSINESS_PHONE_HREF} className="inline-flex items-center gap-2 px-10 py-4 bg-yellow-electric text-bg-dark font-bold text-xl rounded-xl shadow-electric hover:scale-105 transition-all">
            <FaPhone /> {BUSINESS_PHONE}
          </a>
        </div>
      </section>
    </>
  );
}
