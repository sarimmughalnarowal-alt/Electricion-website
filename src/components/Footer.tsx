import Link from "next/link";
import { FaBolt, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaYelp, FaGoogle } from "react-icons/fa";
import {
  BUSINESS_NAME, BUSINESS_PHONE, BUSINESS_PHONE_HREF,
  BUSINESS_EMAIL, BUSINESS_ADDRESS, BUSINESS_LICENSE,
  BUSINESS_CITY, SERVICE_AREAS,
} from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A14] border-t border-yellow-electric/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 bg-yellow-electric rounded-full flex items-center justify-center">
                <FaBolt className="text-bg-dark text-lg" />
              </div>
              <span className="font-display text-2xl text-white tracking-wider">{BUSINESS_NAME}</span>
            </Link>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Austin&apos;s premier licensed & insured electrical contractors. Serving residential and commercial clients with honesty, safety, and craftsmanship.
            </p>
            <div className="inline-block px-3 py-1 bg-yellow-electric/10 border border-yellow-electric/30 rounded text-yellow-electric text-xs font-mono font-bold">
              {BUSINESS_LICENSE}
            </div>
            <div className="flex gap-4 mt-6">
              {[
                { icon: FaFacebook, href: "#", label: "Facebook" },
                { icon: FaInstagram, href: "#", label: "Instagram" },
                { icon: FaYelp, href: "#", label: "Yelp" },
                { icon: FaGoogle, href: "#", label: "Google" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-yellow-electric hover:border-yellow-electric/40 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services column */}
          <div>
            <h3 className="text-yellow-electric font-bold text-sm uppercase tracking-widest mb-4">Services</h3>
            <ul className="space-y-2">
              {[
                ["Main Panel Upgrades", "/services"],
                ["EV Charger Installation", "/ev-charging"],
                ["Whole-Home Rewiring", "/services"],
                ["Lighting & Smart Home", "/services"],
                ["Generator Installation", "/services"],
                ["Commercial Electrical", "/services"],
                ["24/7 Emergency", "/emergency"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-gray-400 hover:text-yellow-electric text-sm transition-colors flex items-center gap-1.5">
                    <span className="text-yellow-electric/60">›</span> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service areas */}
          <div>
            <h3 className="text-yellow-electric font-bold text-sm uppercase tracking-widest mb-4">Service Areas</h3>
            <div className="grid grid-cols-2 gap-1">
              {SERVICE_AREAS.map((area) => (
                <span key={area} className="text-gray-400 text-sm flex items-center gap-1">
                  <span className="text-yellow-electric/60">›</span> {area}
                </span>
              ))}
            </div>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="text-yellow-electric font-bold text-sm uppercase tracking-widest mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a href={BUSINESS_PHONE_HREF} className="flex items-center gap-3 text-gray-300 hover:text-yellow-electric transition-colors text-sm group">
                  <div className="w-8 h-8 rounded-lg bg-yellow-electric/10 flex items-center justify-center group-hover:bg-yellow-electric/20">
                    <FaPhone className="text-yellow-electric" size={12} />
                  </div>
                  <span>{BUSINESS_PHONE}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS_EMAIL}`} className="flex items-center gap-3 text-gray-300 hover:text-yellow-electric transition-colors text-sm group">
                  <div className="w-8 h-8 rounded-lg bg-yellow-electric/10 flex items-center justify-center group-hover:bg-yellow-electric/20">
                    <FaEnvelope className="text-yellow-electric" size={12} />
                  </div>
                  <span className="break-all">{BUSINESS_EMAIL}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-300 text-sm">
                <div className="w-8 h-8 rounded-lg bg-yellow-electric/10 flex items-center justify-center shrink-0 mt-0.5">
                  <FaMapMarkerAlt className="text-yellow-electric" size={12} />
                </div>
                <span>{BUSINESS_ADDRESS}</span>
              </li>
            </ul>
            <div className="mt-6 p-3 bg-red-900/20 border border-red-500/30 rounded-lg">
              <p className="text-red-400 text-xs font-bold uppercase tracking-wider">24/7 Emergency Line</p>
              <a href={BUSINESS_PHONE_HREF} className="text-white font-bold text-lg">{BUSINESS_PHONE}</a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved. | {BUSINESS_CITY} | {BUSINESS_LICENSE}</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-gray-300 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
