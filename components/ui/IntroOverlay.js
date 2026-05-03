'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IntroOverlay() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // The scroll container is managed by ScrollControls, which uses a div.
      // We can check if any scroll container has scrolled.
      // Since @react-three/drei injects a scroll container, it's easier to just 
      // listen to wheel or touch events on the document.
      setScrolled(true);
    };

    window.addEventListener('wheel', handleScroll, { once: true });
    window.addEventListener('touchstart', handleScroll, { once: true });

    return () => {
      window.removeEventListener('wheel', handleScroll);
      window.removeEventListener('touchstart', handleScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {!scrolled && (
        <motion.div 
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center pointer-events-none text-white drop-shadow-lg"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-center">
            Knowledge Archipelago
          </h1>
          <p className="text-xl md:text-2xl font-light mb-12 text-slate-200">
            Scroll to explore the islands of knowledge
          </p>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-8 h-12 border-2 border-white rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-3 bg-white rounded-full" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
