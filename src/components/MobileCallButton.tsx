"use client";
import { motion } from "framer-motion";
import { FaPhone } from "react-icons/fa";
import { BUSINESS_PHONE, BUSINESS_PHONE_HREF } from "@/lib/utils";

export default function MobileCallButton() {
  return (
    <motion.a
      href={BUSINESS_PHONE_HREF}
      aria-label="Call us now"
      className="mobile-call-btn md:hidden"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 180 }}
    >
      <div className="flex items-center gap-2.5 px-6 py-3.5 bg-yellow-electric text-bg-dark font-bold rounded-full shadow-electric text-sm">
        <motion.div
          animate={{ rotate: [0, -15, 15, -15, 0] }}
          transition={{ repeat: Infinity, repeatDelay: 3, duration: 0.5 }}
        >
          <FaPhone size={16} />
        </motion.div>
        <span>Call Now — {BUSINESS_PHONE}</span>
      </div>
    </motion.a>
  );
}
