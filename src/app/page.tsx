"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  FaBolt, FaPhone, FaStar, FaShieldAlt, FaCheckCircle,
  FaCertificate, FaFire, FaThumbsUp,
} from "react-icons/fa";
import AnimatedCounter from "@/components/AnimatedCounter";
import ServiceCard from "@/components/ServiceCard";
import ParticleCanvas from "@/components/ParticleCanvas";
import {
  BUSINESS_NAME, BUSINESS_CITY, BUSINESS_PHONE, BUSINESS_PHONE_HREF,
  BUSINESS_LICENSE, SERVICES, TESTIMONIALS, CERTIFICATIONS,
} from "@/lib/utils";

const CERT_ICONS: Record<string, React.ReactNode> = {
  FaCertificate: <FaCertificate size={28} />,
  FaShieldAlt: <FaShieldAlt size={28} />,
  FaFire: <FaFire size={28} />,
  FaCheckCircle: <FaCheckCircle size={28} />,
  FaStar: <FaStar size={28} />,
  FaThumbsUp: <FaThumbsUp size={28} />,
};

const LIGHTNING_SVG = (
  <svg viewBox="0 0 120 200" className="w-full h-full" fill="none">
    <defs>
      <linearGradient id="boltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFD700" />
        <stop offset="100%" stopColor="#00D4FF" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <path
      d="M70 10 L20 100 L55 100 L30 190 L100 80 L65 80 Z"
      fill="url(#boltGrad)"
      filter="url(#glow)"
      opacity="0.95"
    />
    <path
      d="M70 10 L20 100 L55 100 L30 190 L100 80 L65 80 Z"
      fill="none"
      stroke="#FFD700"
      strokeWidth="1"
      opacity="0.4"
    />
  </svg>
);

export default function HomePage() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 180]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0D0D1A]">
        <ParticleCanvas />

        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-radial from-[#1A1A2E]/80 via-[#0D0D1A] to-[#0D0D1A]" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]" />

        {/* Animated bolt background */}
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute right-[-5%] top-[10%] w-[45vw] max-w-lg opacity-20 md:opacity-30 pointer-events-none select-none"
          animate={{ scale: [1, 1.05, 1], rotate: [0, 1, -1, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          {LIGHTNING_SVG}
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
          <div className="max-w-3xl">
            {/* License badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-yellow-electric/10 border border-yellow-electric/30 text-yellow-electric text-xs font-bold uppercase tracking-wider"
            >
              <FaShieldAlt size={12} /> Licensed & Insured • {BUSINESS_LICENSE}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white leading-[0.9] mb-6 text-glow-yellow"
            >
              Licensed Electricians
              <br />
              <span className="text-yellow-electric">in {BUSINESS_CITY}</span>
              <br />
              Available <span className="text-blue-electric">24/7</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-gray-300 text-xl mb-10 max-w-xl leading-relaxed"
            >
              Austin&apos;s most trusted electrical team — panel upgrades, EV chargers,
              rewiring &amp; more. We answer every call, day or night.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href={BUSINESS_PHONE_HREF}
                className="group flex items-center justify-center gap-3 px-8 py-4 bg-yellow-electric text-bg-dark font-bold text-lg rounded-xl shadow-electric hover:scale-105 hover:shadow-[0_0_40px_rgba(255,215,0,0.6)] transition-all"
              >
                <motion.div
                  animate={{ rotate: [0, -20, 20, -20, 0] }}
                  transition={{ repeat: Infinity, repeatDelay: 3, duration: 0.5 }}
                >
                  <FaPhone />
                </motion.div>
                Call Now — {BUSINESS_PHONE}
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-yellow-electric/50 text-white font-bold text-lg rounded-xl hover:border-yellow-electric hover:bg-yellow-electric/5 hover:scale-105 transition-all"
              >
                <FaBolt />
                Free Estimate
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-10 flex flex-wrap gap-4 text-sm text-gray-400"
            >
              {["Licensed & Insured", "No Hidden Fees", "Satisfaction Guaranteed", "Free Estimates"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <FaCheckCircle className="text-yellow-electric" size={12} /> {t}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-yellow-electric/40 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 rounded-full bg-yellow-electric opacity-70" />
          </div>
        </motion.div>
      </section>

      {/* ─── TRUST BAR ─────────────────────────────────────────── */}
      <section className="relative bg-[#1A1A2E] border-y border-yellow-electric/20 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 18, suffix: "+", label: "Years Experience" },
              { value: 4200, suffix: "+", label: "Jobs Completed" },
              { value: 620, suffix: "+", label: "5-Star Reviews" },
              { value: 100, suffix: "%", label: "Licensed & Insured" },
            ].map(({ value, suffix, label }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center"
              >
                <span className="font-display text-5xl md:text-6xl text-yellow-electric text-glow-yellow">
                  <AnimatedCounter target={value} suffix={suffix} />
                </span>
                <span className="mt-2 text-gray-400 text-sm font-medium uppercase tracking-wider">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES GRID ─────────────────────────────────────── */}
      <section className="py-24 bg-bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-block px-3 py-1 mb-4 text-xs font-bold uppercase tracking-[0.2em] text-yellow-electric border border-yellow-electric/30 rounded-full bg-yellow-electric/5">
              What We Do
            </span>
            <h2 className="font-display text-5xl md:text-6xl text-white mb-4">
              Electrical Services in {BUSINESS_CITY}
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From routine maintenance to emergency callouts — we handle every electrical need with speed, safety, and craftsmanship.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, i) => (
              <ServiceCard
                key={svc.id}
                icon={svc.icon}
                title={svc.title}
                shortDesc={svc.shortDesc}
                price={svc.price}
                href="/services"
                delay={i * 0.08}
              />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-yellow-electric text-yellow-electric font-bold rounded-xl hover:bg-yellow-electric hover:text-bg-dark transition-all"
            >
              View All Services <FaBolt />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── EMERGENCY BANNER ──────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 bg-gradient-to-r from-red-900 via-red-800 to-red-900 border-y border-red-500/50">
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/10 to-transparent pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 bg-red-500 rounded-full text-white font-bold text-sm uppercase tracking-wider"
          >
            🚨 24/7 Emergency Electrical Service
          </motion.div>
          <h2 className="font-display text-4xl md:text-6xl text-white mb-4">
            Electrical Emergency?
            <br />
            <span className="text-yellow-electric">We Respond in Minutes.</span>
          </h2>
          <p className="text-red-200 text-lg mb-8 max-w-xl mx-auto">
            Power outage, sparking outlets, burning smell, or blown panel — our emergency dispatch team is on standby 24 hours a day, 365 days a year.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={BUSINESS_PHONE_HREF}
              className="flex items-center justify-center gap-3 px-10 py-4 bg-yellow-electric text-bg-dark font-extrabold text-xl rounded-xl shadow-electric hover:scale-105 transition-all"
            >
              <FaPhone />
              {BUSINESS_PHONE} — CALL NOW
            </a>
            <Link
              href="/emergency"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white/10 border-2 border-white/30 text-white font-bold text-lg rounded-xl hover:bg-white/20 transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ──────────────────────────────────────── */}
      <section className="py-24 bg-[#0D0D1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-bold uppercase tracking-[0.2em] text-yellow-electric border border-yellow-electric/30 rounded-full bg-yellow-electric/5">
              What Customers Say
            </span>
            <h2 className="font-display text-5xl md:text-6xl text-white mb-4">
              620+ Five-Star Reviews
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-2xl p-6 flex flex-col gap-4 hover:border-yellow-electric/40 transition-colors"
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <FaStar key={j} className="text-yellow-electric" size={16} />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-auto flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-yellow-electric/20 flex items-center justify-center text-yellow-electric font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.location} • {t.service}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CERTIFICATIONS ────────────────────────────────────── */}
      <section className="py-20 bg-[#1A1A2E] border-y border-yellow-electric/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-bold uppercase tracking-[0.2em] text-yellow-electric border border-yellow-electric/30 rounded-full bg-yellow-electric/5">
              Credentials
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-white">Trusted & Certified</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.06, y: -4 }}
                className="glass rounded-xl p-4 text-center flex flex-col items-center gap-3 hover:border-yellow-electric/40 transition-all cursor-default"
              >
                <div className="text-yellow-electric">{CERT_ICONS[cert.icon]}</div>
                <div>
                  <p className="text-white font-bold text-xs leading-tight">{cert.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{cert.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─────────────────────────────────────────── */}
      <section className="py-28 bg-gradient-electric relative overflow-hidden">
        <div className="absolute inset-0 bg-yellow-electric/5" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-yellow-electric/10 border border-yellow-electric/30 rounded-full text-yellow-electric text-xs font-bold uppercase tracking-wider">
              <FaBolt size={10} /> Free — No Obligation
            </span>
            <h2 className="font-display text-5xl md:text-7xl text-white mb-6 leading-tight">
              Ready to Get Started?
              <br />
              <span className="text-yellow-electric">Get Your Free Estimate Today.</span>
            </h2>
            <p className="text-gray-400 text-xl mb-10">
              Serving {BUSINESS_CITY} and surrounding areas. Our team responds within minutes — not hours.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/contact"
                className="px-10 py-4 bg-yellow-electric text-bg-dark font-extrabold text-xl rounded-xl shadow-electric hover:scale-105 hover:shadow-[0_0_50px_rgba(255,215,0,0.7)] transition-all"
              >
                Get Free Estimate
              </Link>
              <a
                href={BUSINESS_PHONE_HREF}
                className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-yellow-electric/50 text-white font-bold text-lg rounded-xl hover:border-yellow-electric hover:bg-yellow-electric/5 transition-all"
              >
                <FaPhone /> Call {BUSINESS_PHONE}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
