import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { COLORS } from '@/src/constants';

// Components
import CustomCursor from '@/src/components/CustomCursor';
import LoadingScreen from '@/src/components/LoadingScreen';
import EnergyMeter from '@/src/components/EnergyMeter';
import Navbar from '@/src/components/Navbar';
import Hero from '@/src/components/Hero';
import Facilities from '@/src/components/Facilities';
import AboutRajveer from '@/src/components/AboutRajveer';
import Gallery from '@/src/components/Gallery';
import Reviews from '@/src/components/Reviews';
import Footer from '@/src/components/Footer';

// --- Main App ---
export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="text-white min-h-screen" style={{ backgroundColor: COLORS.red }}>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen setLoading={setLoading} />}
      </AnimatePresence>
      
      {!loading && (
        <>
          <CustomCursor />
          <EnergyMeter />
          <Navbar />
          <main>
            <Hero />
            <Facilities />
            <AboutRajveer />
            <Gallery />
            <Reviews />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}