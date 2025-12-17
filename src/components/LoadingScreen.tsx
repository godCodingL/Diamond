import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { COLORS } from "../constants";

const LoadingScreen = ({
  setLoading,
}: {
  setLoading: (loading: boolean) => void;
}) => {
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, [setLoading]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ backgroundColor: COLORS.red }}
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 0, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "mirror" }}
      >
        <Activity size={80} color={COLORS.yellow} className="mb-4" />
      </motion.div>
      <motion.h1
        className="text-4xl font-black uppercase tracking-widest text-transparent bg-clip-text"
        style={{
          backgroundImage: `linear-gradient(to right, ${COLORS.yellow}, ${COLORS.white})`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Diamond<span className="text-[#F4F4F4]">.GYM</span>
      </motion.h1>
      <div className="mt-4 h-1 w-48 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full"
          style={{ backgroundColor: COLORS.yellow }}
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
