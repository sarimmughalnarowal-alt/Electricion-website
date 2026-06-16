"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";

const GALLERY_ITEMS = [
  { id: 1, category: "Panel Upgrades", title: "200A Main Panel Upgrade", desc: "Old Federal Pacific replaced with Square D QO panel", w: 2, h: 2, color: "#1A1A2E" },
  { id: 2, category: "EV Charging", title: "Tesla Wall Connector", desc: "Hardwired 48A Level 2 EVSE installation", w: 1, h: 1, color: "#0D1A2E" },
  { id: 3, category: "Commercial", title: "Restaurant Buildout", desc: "3-phase 400A service for new restaurant", w: 1, h: 1, color: "#1A200D" },
  { id: 4, category: "Rewiring", title: "1960s Full Rewire", desc: "Complete knob-and-tube replacement", w: 1, h: 2, color: "#200D1A" },
  { id: 5, category: "Lighting", title: "Recessed LED Install", desc: "24-light recessed LED layout in open-plan living room", w: 2, h: 1, color: "#1A1A0D" },
  { id: 6, category: "Generators", title: "Whole-Home Standby", desc: "22kW Generac with automatic transfer switch", w: 1, h: 1, color: "#0D1A1A" },
  { id: 7, category: "Panel Upgrades", title: "Sub-Panel Addition", desc: "60A sub-panel for garage workshop", w: 1, h: 1, color: "#1A0D1A" },
  { id: 8, category: "EV Charging", title: "Multi-Car EV Station", desc: "Dual Level 2 EVSE for two-car garage", w: 2, h: 1, color: "#0D0D2E" },
  { id: 9, category: "Lighting", title: "Smart Home Wiring", desc: "Lutron Caseta dimmer system throughout 4,000 sq ft home", w: 1, h: 1, color: "#1A1A2E" },
];

const CATEGORIES = ["All", "Panel Upgrades", "EV Charging", "Commercial", "Rewiring", "Lighting", "Generators"];

export default function GalleryPage() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  const filtered = active === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === active);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-electric relative overflow-hidden">
        <div className="absolute inset-0 bg-yellow-electric/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-3 py-1 mb-6 text-xs font-bold uppercase tracking-[0.2em] text-yellow-electric border border-yellow-electric/30 rounded-full bg-yellow-electric/5">
              Our Work
            </span>
            <h1 className="font-display text-6xl md:text-8xl text-white mb-4">Project Gallery</h1>
            <p className="text-gray-400 text-xl">Real jobs. Real results. All completed by our licensed team in Austin, TX.</p>
          </motion.div>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="py-8 bg-[#1A1A2E] sticky top-16 z-30 border-b border-yellow-electric/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  active === cat
                    ? "bg-yellow-electric text-bg-dark shadow-electric"
                    : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry grid */}
      <section className="py-16 bg-bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[180px]">
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  onClick={() => setSelected(item)}
                  className={`relative rounded-2xl overflow-hidden cursor-pointer group border border-white/5 hover:border-yellow-electric/50 transition-colors ${
                    item.w === 2 ? "col-span-2" : ""
                  } ${item.h === 2 ? "row-span-2" : ""}`}
                  style={{ backgroundColor: item.color }}
                >
                  {/* Placeholder visual */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-yellow-electric/10 flex items-center justify-center">
                      <span className="text-yellow-electric/60 text-4xl font-display">{item.id}</span>
                    </div>
                  </div>

                  {/* Grid overlay pattern */}
                  <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-bg-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                    <span className="text-yellow-electric text-xs font-bold uppercase tracking-wider mb-1">{item.category}</span>
                    <h3 className="text-white font-bold text-sm leading-tight">{item.title}</h3>
                    <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl p-8 max-w-lg w-full relative"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <FaTimes />
              </button>
              <div className="w-full h-48 rounded-xl mb-6 flex items-center justify-center" style={{ backgroundColor: selected.color }}>
                <span className="text-yellow-electric/40 font-display text-8xl">{selected.id}</span>
              </div>
              <span className="text-yellow-electric text-xs font-bold uppercase tracking-wider">{selected.category}</span>
              <h2 className="text-white font-bold text-2xl mt-1 mb-2">{selected.title}</h2>
              <p className="text-gray-400">{selected.desc}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
