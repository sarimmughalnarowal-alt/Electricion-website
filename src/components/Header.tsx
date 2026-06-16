"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaBolt, FaPhone, FaBars, FaTimes } from "react-icons/fa";
import { BUSINESS_PHONE, BUSINESS_PHONE_HREF, BUSINESS_NAME } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "EV Charging", href: "/ev-charging" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#1A1A2E]/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-yellow-electric/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.5 }}
                className="w-9 h-9 bg-yellow-electric rounded-full flex items-center justify-center shadow-electric"
              >
                <FaBolt className="text-bg-dark text-lg" />
              </motion.div>
              <span className="font-display text-2xl text-white tracking-wider group-hover:text-yellow-electric transition-colors">
                {BUSINESS_NAME}
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-300 hover:text-yellow-electric transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-electric group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </nav>

            {/* CTA + Emergency */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/emergency"
                className="px-3 py-1.5 text-xs font-bold bg-red-600 text-white rounded-full emergency-pulse hover:scale-105 transition-transform"
              >
                🚨 24/7 EMERGENCY
              </Link>
              <a
                href={BUSINESS_PHONE_HREF}
                className="flex items-center gap-2 px-4 py-2 bg-yellow-electric text-bg-dark font-bold rounded-lg hover:scale-105 hover:shadow-electric transition-all text-sm"
              >
                <FaPhone className="text-xs" />
                {BUSINESS_PHONE}
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-40 w-72 bg-[#1A1A2E] border-l border-yellow-electric/20 flex flex-col pt-24 px-6 gap-4"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-lg font-semibold text-gray-200 hover:text-yellow-electric border-b border-white/10 transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <a
              href={BUSINESS_PHONE_HREF}
              className="mt-4 flex items-center justify-center gap-2 py-3 bg-yellow-electric text-bg-dark font-bold rounded-xl text-base"
            >
              <FaPhone />
              {BUSINESS_PHONE}
            </a>
            <Link
              href="/emergency"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center py-3 bg-red-600 text-white font-bold rounded-xl"
            >
              🚨 Emergency Service
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
