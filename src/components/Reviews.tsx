import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { COLORS, REVIEWS_DATA } from '../constants';

const Reviews = () => {
    return (
        <section id="reviews" className="py-24 relative overflow-hidden" style={{ backgroundColor: COLORS.red }}>
             {/* Abstract Shapes */}
            <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="absolute -top-1/2 -left-1/4 w-[800px] h-[800px] border border-white/5 rounded-full border-dashed"
            />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <h2 className="font-bold uppercase tracking-widest text-sm mb-12" style={{ color: COLORS.yellow }}>Community Love</h2>
                
                <div className="grid md:grid-cols-3 gap-8">
                    {REVIEWS_DATA.map((r, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            whileHover={{ y: -10 }}
                            className="backdrop-blur-lg p-8 rounded-2xl border border-white/5 text-left relative"
                            style={{ backgroundColor: COLORS.black }}
                        >
                             <div className="absolute -top-4 left-8 text-6xl font-serif opacity-50" style={{ color: COLORS.yellow }}>"</div>
                             <p className="text-gray-300 italic mb-6 relative z-10">{r.text}</p>
                             <div className="flex items-center gap-4">
                                 <div 
                                   className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-[#121212]"
                                   style={{ backgroundColor: COLORS.yellow }}
                                 >
                                     {r.name.charAt(0)}
                                 </div>
                                 <div>
                                     <h5 className="font-bold text-white uppercase text-sm">{r.name}</h5>
                                     <div className="flex" style={{ color: COLORS.yellow }}>
                                         {[...Array(5)].map((_, j) => <Star key={j} size={12} fill="currentColor" />)}
                                     </div>
                                 </div>
                             </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Reviews;
