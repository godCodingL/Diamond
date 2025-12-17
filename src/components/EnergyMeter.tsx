import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { COLORS } from '../constants';

const EnergyMeter = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-[60]">
      <div className="h-1 w-full bg-black/20">
        <motion.div
          className="h-full origin-left"
          style={{ 
            scaleX,
            background: `linear-gradient(to right, ${COLORS.red}, ${COLORS.yellow})`
          }}
        />
      </div>
      <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-white/10 hidden md:block" style={{ color: COLORS.yellow }}>
        Dance Energy
      </div>
    </div>
  );
};

export default EnergyMeter;
