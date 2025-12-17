import React from "react";
import {
  Instagram,
  Facebook,
  Youtube,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { COLORS } from "../constants";

const Footer = () => {
  return (
    <footer
      className="pt-20 pb-10 border-t border-white/10 relative overflow-hidden"
      style={{ backgroundColor: COLORS.black }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <h2 className="text-3xl font-black italic tracking-tighter text-white mb-6">
              Diamond<span style={{ color: COLORS.yellow }}>.</span>GYM
            </h2>
            <p className="text-gray-400 max-w-sm mb-6">
              Join the movement. Transform your body, elevate your mind, and
              find your rhythm.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all hover-trigger"
                  style={{ color: COLORS.white }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = COLORS.yellow;
                    e.currentTarget.style.color = COLORS.black;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      "rgba(255,255,255,0.1)";
                    e.currentTarget.style.color = COLORS.white;
                  }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">
              Explore
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              {["Classes", "Schedule", "Instructors", "Pricing"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-[#FFD028] transition-colors hover-trigger"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">
              Contact
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex gap-3">
                <MapPin size={16} style={{ color: COLORS.yellow }} /> 123 Rhythm
                Blvd, Dance City
              </li>
              <li className="flex gap-3">
                <Phone size={16} style={{ color: COLORS.yellow }} /> +91
                8092313311
              </li>
              <li className="flex gap-3">
                <Mail size={16} style={{ color: COLORS.yellow }} />{" "}
                giriakg1714@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 uppercase tracking-widest">
          <p>&copy; 2025 Diamond GYM developed by Aayush Giri.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
