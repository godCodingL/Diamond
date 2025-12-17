import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { COLORS, MILESTONES } from "../constants";

const AboutRajveer = () => {
  // Secondary Background for contrast
  return (
    <section
      id="rajveer"
      className="py-24 relative overflow-hidden"
      style={{ backgroundColor: COLORS.black }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M0 0 L100 0 L100 100 Z" fill={COLORS.red} />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div
            className="absolute -inset-4 rounded-[2rem] blur-lg opacity-30 animate-pulse"
            style={{
              background: `linear-gradient(to top right, ${COLORS.red}, ${COLORS.yellow})`,
            }}
          ></div>
          <motion.img
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2670&auto=format&fit=crop"
            alt="Rajveer"
            className="relative rounded-[2rem] shadow-2xl z-10 w-full object-cover"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          {/* Floating Stats */}
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -right-6 bg-white z-20 p-6 rounded-xl shadow-xl max-w-xs"
          >
            <div className="flex mb-1" style={{ color: COLORS.red }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="text-slate-900 font-bold uppercase text-xs tracking-wider">
              Master Instructor
            </p>
          </motion.div>
        </motion.div>

        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-bold uppercase tracking-widest text-sm mb-2"
            style={{ color: COLORS.yellow }}
          >
            The Visionary
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-black text-white uppercase mb-8"
          >
            Diamond <span className="text-stroke">GYM</span>
          </motion.h3>

          <div className="space-y-8 border-l-2 border-white/10 pl-8 relative">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative"
              >
                <div
                  className="absolute -left-[41px] top-0 w-5 h-5 bg-black border-4 rounded-full"
                  style={{ borderColor: COLORS.yellow }}
                ></div>
                <span
                  className="font-bold text-xl"
                  style={{ color: COLORS.yellow }}
                >
                  {m.year}
                </span>
                <h4 className="text-white font-bold text-lg uppercase">
                  {m.title}
                </h4>
                <p className="text-gray-400 text-sm">{m.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, boxShadow: `0 0 0px ${COLORS.yellow}00` }}
            whileInView={{
              opacity: 1,
              boxShadow: [
                `0 0 0px ${COLORS.yellow}00`,
                `0 0 25px ${COLORS.yellow}30`,
                `0 0 0px ${COLORS.yellow}00`,
              ],
            }}
            viewport={{ once: true }}
            transition={{
              opacity: { delay: 1, duration: 0.5 },
              boxShadow: {
                delay: 1.5,
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="mt-10 p-6 bg-white/5 border border-white/5 rounded-2xl"
          >
            <p className="italic text-gray-300 text-lg">
              "We don't just dance to burn calories, we dance to burn doubts,
              fears, and limitations."
            </p>
            <p
              className="text-right font-signature mt-2 font-bold"
              style={{ color: COLORS.yellow }}
            >
              - Diamond
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutRajveer;
