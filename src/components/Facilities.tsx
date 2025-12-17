import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue } from 'framer-motion';
import { Move } from 'lucide-react';
import { COLORS, FACILITIES_DATA, Facility } from '../constants';

const FacilityCard: React.FC<{ fac: Facility, index: number }> = ({ fac, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="group perspective-1000 w-full h-[420px] cursor-pointer hover-trigger"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="w-full h-full relative transform-style-3d transition-all duration-700"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden shadow-2xl border border-white/5" style={{ backgroundColor: COLORS.black }}>
          <img src={fac.img} alt={fac.title} className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <div className="mb-4 p-3 rounded-full w-fit" style={{ backgroundColor: `${COLORS.white}10`, color: COLORS.yellow }}>
              {fac.icon}
            </div>
            <h4 className="text-3xl font-black text-white uppercase mb-2">{fac.title}</h4>
            <div className="w-12 h-1 rounded-full" style={{ backgroundColor: COLORS.yellow }}></div>
          </div>
        </div>

        {/* Back (Glassmorphism Reveal) */}
        <div 
          className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl overflow-hidden backdrop-blur-xl border p-8 flex flex-col justify-center items-center text-center"
          style={{ 
            backgroundColor: `${COLORS.red}F2`, // 95% opacity
            borderColor: `${COLORS.yellow}40`
          }}
        >
           <div className="p-4 rounded-full mb-6" style={{ backgroundColor: `${COLORS.yellow}20`, color: COLORS.yellow }}>
             {fac.icon}
           </div>
           <h4 className="text-2xl font-bold text-white uppercase mb-4">{fac.title}</h4>
           <p className="text-gray-300 leading-relaxed mb-8">{fac.desc}</p>
           <button 
             className="uppercase font-bold text-xs tracking-widest border-b pb-1 hover:text-white hover:border-white transition-colors"
             style={{ color: COLORS.yellow, borderColor: COLORS.yellow }}
           >
             Learn More
           </button>
        </div>
      </motion.div>
    </div>
  );
};

const VirtualTour = () => {
    const [panning, setPanning] = useState(false);
    const x = useMotionValue(0);

    return (
        <div className="mt-20 relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
             <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur px-4 py-2 rounded-full flex items-center gap-2">
                 <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                 <span className="text-xs font-bold uppercase text-white">360° View</span>
             </div>
             
             <motion.div 
                className="h-[500px] w-full cursor-move relative overflow-hidden flex items-center"
                onPan={(e, info) => x.set(x.get() + info.delta.x)}
                onPanStart={() => setPanning(true)}
                onPanEnd={() => setPanning(false)}
                style={{ touchAction: "none" }}
             >
                 <motion.img 
                    src="https://images.unsplash.com/photo-1596367407372-96cb2913ce72?q=80&w=3540&auto=format&fit=crop"
                    className="h-full max-w-none object-cover pointer-events-none"
                    style={{ x, width: '200%' }}
                    alt="Studio Panorama"
                 />
                 
                 <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-500 ${panning ? 'opacity-0' : 'opacity-100'}`}>
                    <div className="bg-black/50 backdrop-blur-sm p-4 rounded-full">
                        <Move className="text-white w-8 h-8 animate-pulse" />
                    </div>
                 </div>
             </motion.div>
             
             <div className="absolute bottom-0 w-full bg-gradient-to-t from-black to-transparent p-6 text-center">
                 <p className="text-sm text-gray-400">Drag to explore the Studio Floor</p>
             </div>
        </div>
    )
}

const Facilities = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const xLeft = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const xRight = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <section id="facilities" ref={containerRef} className="py-32 relative overflow-hidden" style={{ backgroundColor: COLORS.red }}>
      {/* Decorative Background Text */}
      <motion.div style={{ x: xRight }} className="absolute top-20 right-[-10%] text-[10rem] font-black text-white/5 whitespace-nowrap pointer-events-none select-none">
        WORLD CLASS
      </motion.div>
      <motion.div style={{ x: xLeft }} className="absolute bottom-20 left-[-10%] text-[10rem] font-black text-white/5 whitespace-nowrap pointer-events-none select-none">
        FACILITIES
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="font-bold uppercase tracking-widest text-sm mb-4" style={{ color: COLORS.yellow }}>The Environment</h2>
          <h3 className="text-5xl md:text-6xl font-black text-white uppercase">
            Designed for <span className="text-transparent bg-clip-text" style={{ backgroundImage: `linear-gradient(to right, ${COLORS.yellow}, ${COLORS.white})` }}>Impact</span>
          </h3>
        </motion.div>

        {/* Grid of 3D Flip Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FACILITIES_DATA.map((fac, i) => (
             <FacilityCard key={i} fac={fac} index={i} />
          ))}
        </div>
        
        {/* Virtual Tour */}
        <VirtualTour />
      </div>
    </section>
  );
};

export default Facilities;
