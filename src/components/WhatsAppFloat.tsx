"use client";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_HREF } from "@/lib/utils";

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="whatsapp-float"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.15, rotate: -8 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="relative w-14 h-14 rounded-full bg-[#25D366] shadow-[0_4px_24px_rgba(37,211,102,0.5)] flex items-center justify-center">
        <FaWhatsapp size={30} className="text-white" />
        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 border-2 border-bg-dark flex items-center justify-center">
          <span className="text-white text-[8px] font-bold">1</span>
        </span>
      </div>
    </motion.a>
  );
}
