'use client';

import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="relative min-h-screen min-h-[100svh] flex flex-col justify-between md:justify-center overflow-hidden pt-28 pb-10 md:py-24">
      {/* Dynamic Full-Screen Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          src="https://files.catbox.moe/fic1sa.mov"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full flex-1 flex flex-col justify-between md:justify-center items-center md:items-start text-center md:text-left">
        {/* Top/Middle Group (Headline + Sub-headline on Mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="flex flex-col items-center md:items-start my-auto md:my-0 md:mb-6"
        >
          <h1 className="font-display text-[2.75rem] sm:text-5xl md:text-7xl lg:text-[7rem] font-bold tracking-tight md:tracking-tighter leading-[1.08] md:leading-[0.95] text-balance mb-2 md:mb-0 capitalize md:uppercase text-white drop-shadow-lg">
            Create, Show, <br />
            <span>Sell</span>
          </h1>

          {/* Sub-headline beneath Create, Show, Sell on mobile */}
          <p className="text-xs sm:text-sm font-medium tracking-normal text-neutral-200 md:hidden mt-2 drop-shadow-md">
            PREVU: Experience the Unbuilt.
          </p>
        </motion.div>

        {/* Description Paragraph: Positioned at bottom over water on mobile, normal flow on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="w-full max-w-sm sm:max-w-md md:max-w-xl flex justify-center md:justify-start mt-4 md:mt-0"
        >
          <p className="text-[14px] sm:text-base md:text-lg lg:text-xl text-neutral-200 md:text-neutral-300 text-center md:text-left leading-relaxed drop-shadow-lg">
            PreVU crafts highly interactive, photorealistic 3D experiences that allow buyers to walk through properties long before ground is broken. No apps required.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
