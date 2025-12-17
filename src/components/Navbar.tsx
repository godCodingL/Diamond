import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { COLORS, LINKS } from '../constants';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'backdrop-blur-lg border-b border-white/5 py-3' : 'bg-transparent py-6'}`}
      style={{ backgroundColor: isScrolled ? `${COLORS.black}E6` : 'transparent' }} // E6 is 90% alpha
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ delay: 2.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <a href="#home" className="text-2xl font-black italic tracking-tighter hover-trigger">
          <span className="text-white">Diamond</span>
          <span style={{ color: COLORS.yellow }}>.</span>
          <span style={{ color: COLORS.yellow }}>GYM</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {LINKS.map(link => (
            <a key={link.name} href={link.href} className="text-sm font-bold uppercase text-gray-300 hover:text-[#FFD028] transition-colors hover-trigger relative group">
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full" style={{ backgroundColor: COLORS.yellow }}></span>
            </a>
          ))}
          <button 
            className="text-[#121212] px-6 py-2 rounded-full font-bold uppercase text-xs tracking-widest shadow-lg transition-all transform hover:-translate-y-0.5 hover-trigger"
            style={{ 
              backgroundColor: COLORS.yellow,
              boxShadow: `0 0 15px ${COLORS.yellow}40`
            }}
          >
            Book Class
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2 hover-trigger">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-white/10 overflow-hidden"
            style={{ backgroundColor: COLORS.black }}
          >
            <div className="px-4 py-4 space-y-4 flex flex-col items-center">
              {LINKS.map(link => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-bold uppercase text-white hover:text-[#FFD028]"
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full py-3 rounded-lg font-bold uppercase text-[#121212]" style={{ backgroundColor: COLORS.yellow }}>
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
