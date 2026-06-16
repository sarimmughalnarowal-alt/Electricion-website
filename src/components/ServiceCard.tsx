"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaBolt, FaNetworkWired, FaLightbulb, FaServer, FaBuilding } from "react-icons/fa";
import { MdEvStation } from "react-icons/md";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ReactNode> = {
  FaBolt: <FaBolt size={28} />,
  FaChargingStation: <MdEvStation size={28} />,
  FaNetworkWired: <FaNetworkWired size={28} />,
  FaLightbulb: <FaLightbulb size={28} />,
  FaServer: <FaServer size={28} />,
  FaBuilding: <FaBuilding size={28} />,
};

interface ServiceCardProps {
  icon: string;
  title: string;
  shortDesc: string;
  price: string;
  href?: string;
  delay?: number;
  className?: string;
}

export default function ServiceCard({ icon, title, shortDesc, price, href = "/services", delay = 0, className }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6, scale: 1.02 }}
      className={cn(
        "glass rounded-2xl p-6 flex flex-col gap-4 group cursor-pointer transition-all duration-300 hover:border-yellow-electric/50 hover:shadow-electric",
        className
      )}
    >
      <div className="w-14 h-14 rounded-xl bg-yellow-electric/10 flex items-center justify-center text-yellow-electric group-hover:bg-yellow-electric group-hover:text-bg-dark transition-all duration-300 shadow-sm group-hover:shadow-electric">
        {ICON_MAP[icon]}
      </div>
      <div>
        <h3 className="text-white font-bold text-xl mb-2 group-hover:text-yellow-electric transition-colors">
          {title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed">{shortDesc}</p>
      </div>
      <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
        <span className="text-yellow-electric text-sm font-semibold">{price}</span>
        <Link
          href={href}
          className="text-xs font-bold text-blue-electric hover:text-yellow-electric transition-colors flex items-center gap-1"
        >
          Learn More <span>→</span>
        </Link>
      </div>
    </motion.div>
  );
}
