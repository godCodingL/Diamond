import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { COLORS, VIDEOS } from '../constants';

const Gallery = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24" style={{ backgroundColor: COLORS.red }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
            <div>
                <h2 className="font-bold uppercase tracking-widest text-sm mb-2" style={{ color: COLORS.yellow }}>Watch Us Move</h2>
                <h3 className="text-4xl font-black text-white uppercase">Gallery</h3>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-white text-sm font-bold uppercase tracking-widest">Live Now</span>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
            {VIDEOS.map((vid, i) => (
                <motion.div
                    key={i}
                    layoutId={`video-${vid.id}`}
                    onClick={() => setSelectedVideo(vid.id)}
                    whileHover={{ y: -5 }}
                    className="aspect-video relative rounded-xl overflow-hidden cursor-pointer group hover-trigger shadow-lg"
                >
                    <img src={vid.thumb} alt={vid.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform">
                            <Play className="fill-white text-white ml-1" />
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                        <h4 className="text-white font-bold uppercase text-sm">{vid.title}</h4>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedVideo && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
                onClick={() => setSelectedVideo(null)}
            >
                <motion.div 
                    layoutId={`video-${selectedVideo}`}
                    className="w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden relative shadow-2xl border border-white/10"
                    onClick={(e) => e.stopPropagation()}
                >
                     <button onClick={() => setSelectedVideo(null)} className="absolute top-4 right-4 text-white hover:text-red-500 z-10 p-2 bg-black/50 rounded-full">
                        <X size={24} />
                    </button>
                    <div className="w-full h-full flex items-center justify-center bg-slate-800">
                        <p className="text-gray-400">Video Player Placeholder</p>
                    </div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
