'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function IntroLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lock scroll to top during intro
    window.scrollTo(0, 0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Hide loader after animation completes
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = prevOverflow;
      window.scrollTo(0, 0);
    }, 2200); 
    
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const letters = ['P', 'R', 'E', 'V', 'U'];

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="intro-loader"
          initial={{ y: 0 }}
          exit={{ y: '-100vh' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          style={{ willChange: 'transform' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-950 pointer-events-none"
        >
          <div className="flex">
            {letters.map((char, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 60, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.16, 1, 0.3, 1], 
                  delay: 0.08 * idx 
                }}
                style={{ willChange: 'transform, opacity, filter' }}
                className="font-display text-4xl md:text-6xl font-bold tracking-[0.2em] uppercase text-neutral-50 inline-block"
              >
                {char}
              </motion.span>
            ))}
          </div>

          {/* Transitional Gradient Layer */}
          <div className="absolute top-full left-0 w-full h-[40vh] bg-gradient-to-b from-neutral-950 to-transparent" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
