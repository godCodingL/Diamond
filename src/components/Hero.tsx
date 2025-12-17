import React, { useState } from "react";
import { motion, useScroll, useTransform, useMotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { COLORS } from "../constants";

// --- Particles Component for CTA ---
const Particles = ({ active }: { active: boolean }) => {
  if (!active) return null;
  return (
    <>
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: COLORS.yellow,
            left: "50%",
            top: "50%",
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{
            x: (Math.random() - 0.5) * 200,
            y: (Math.random() - 0.5) * 200,
            opacity: 0,
            scale: 0,
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      ))}
    </>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  // Mouse Parallax Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set(clientX / innerWidth - 0.5);
    mouseY.set(clientY / innerHeight - 0.5);
  };

  const bgX = useTransform(mouseX, [-0.5, 0.5], ["-5%", "5%"]);
  const bgY = useTransform(mouseY, [-0.5, 0.5], ["-5%", "5%"]);
  const silX = useTransform(mouseX, [-0.5, 0.5], ["2%", "-2%"]);

  // Particle State
  const [showParticles, setShowParticles] = useState(false);

  const triggerParticles = () => {
    setShowParticles(true);
    setTimeout(() => setShowParticles(false), 1000);
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: COLORS.red }}
      onMouseMove={handleMouseMove}
    >
      {/* Dynamic Background with Parallax */}
      <motion.div
        style={{ y: y1, x: bgX, translateY: bgY }}
        className="absolute inset-[-5%] z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=2574&auto=format&fit=crop"
          className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          alt="Dance Background"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${COLORS.red}, ${COLORS.red}cc, transparent)`,
          }}
        ></div>
      </motion.div>

      {/* Animated Silhouette Elements */}
      <motion.div
        style={{ x: silX }}
        className="absolute bottom-0 right-10 md:right-32 w-64 md:w-96 h-auto z-0 opacity-20 pointer-events-none mix-blend-soft-light"
      >
        <img
          src="https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?q=80&w=2670&auto=format&fit=crop"
          className="mask-image-gradient"
          style={{ maskImage: "linear-gradient(to top, black, transparent)" }}
          alt="Dancer Silhouette"
        />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 2.8 }}
          className="inline-block mb-6"
        >
          <span
            className="px-6 py-2 border rounded-full backdrop-blur-sm font-bold uppercase tracking-[0.2em] text-xs md:text-sm animate-pulse"
            style={{
              borderColor: `${COLORS.yellow}80`,
              backgroundColor: `${COLORS.yellow}10`,
              color: COLORS.yellow,
              boxShadow: `0 0 20px ${COLORS.yellow}30`,
            }}
          >
            Feel The Reps
          </span>
        </motion.div>

        <motion.h1
          className="text-7xl md:text-9xl font-black text-white uppercase leading-none tracking-tighter mb-4 relative"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3 }}
        >
          <motion.span
            className="inline-block"
            animate={{
              textShadow: [
                `0 0 0px ${COLORS.yellow}`,
                `0 0 20px ${COLORS.yellow}40`,
                `0 0 0px ${COLORS.yellow}`,
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Diamond
          </motion.span>
          <br />
          <span
            className="text-transparent bg-clip-text relative z-10"
            style={{
              backgroundImage: `linear-gradient(to right, ${COLORS.yellow}, #FFFFFF, ${COLORS.yellow})`,
              filter: `drop-shadow(0 0 30px ${COLORS.yellow}20)`,
            }}
          >
            GYM
          </span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto font-light mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 3.2 }}
        >
          High-Energy Cardio • Artistic Expression •{" "}
          <span className="font-bold" style={{ color: COLORS.yellow }}>
            Limitless You
          </span>
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-6 items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.4 }}
        >
          <motion.div className="relative group">
            <motion.button
              onMouseEnter={triggerParticles}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hover-trigger relative z-10 text-[#121212] px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-2 overflow-hidden"
              style={{
                backgroundColor: COLORS.yellow,
                boxShadow: `0 0 30px ${COLORS.yellow}40`,
              }}
            >
              <span className="relative z-10">Book a Class</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform relative z-10" />
            </motion.button>
            <Particles active={showParticles} />
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: `${COLORS.yellow}10` }}
            whileTap={{ scale: 0.95 }}
            className="hover-trigger border px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm transition-shadow"
            style={{ borderColor: COLORS.yellow, color: COLORS.yellow }}
          >
            Explore Studio
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div
          className="w-[1px] h-16"
          style={{
            background: `linear-gradient(to bottom, transparent, ${COLORS.yellow}, transparent)`,
          }}
        ></div>
        <p
          className="text-[10px] uppercase tracking-widest mt-2 text-center"
          style={{ color: COLORS.yellow }}
        >
          Scroll
        </p>
      </motion.div>
    </section>
  );
};

export default Hero;
