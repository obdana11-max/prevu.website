'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Box, Eye, Sun, Armchair, Compass, Layers } from 'lucide-react';

const features = [
  {
    icon: <Sun className="w-5 h-5 text-indigo-400" />,
    title: 'Dynamic Sunlight',
    className: 'border-neutral-800 bg-neutral-950',
    image: null,
    video: 'https://files.catbox.moe/g8tb6z.mp4'
  },
  {
    icon: <Eye className="w-5 h-5 text-neutral-300" />,
    title: 'Virtual Tours',
    className: 'border-neutral-800 bg-neutral-950',
    image: 'https://i.postimg.cc/FRk957JD/Edge.png',
    video: null
  },
  {
    icon: <Box className="w-5 h-5 text-neutral-300" />,
    title: 'Photorealistic 3D Models',
    className: 'border-neutral-800 bg-neutral-950',
    image: 'https://i.postimg.cc/Jm3c26h1/Bedroom.png',
    video: null
  },
  {
    icon: <Armchair className="w-5 h-5 text-indigo-400" />,
    title: 'Interactive Furniture',
    className: 'border-neutral-800 bg-neutral-950',
    image: null,
    video: 'https://files.catbox.moe/uy2xue.mp4'
  },
  {
    icon: <Compass className="w-5 h-5 text-indigo-400" />,
    title: 'Context & Environment',
    className: 'border-neutral-800 bg-neutral-950',
    image: null,
    video: 'https://files.catbox.moe/6n8o6p.mp4'
  },
  {
    icon: <Layers className="w-5 h-5 text-neutral-300" />,
    title: 'Interactive Walkthrough',
    className: 'border-neutral-800 bg-neutral-950',
    image: null,
    video: 'https://files.catbox.moe/bavtfu.mp4'
  }
];

export function Features() {
  return (
    <section id="about" className="min-h-screen min-h-[100svh] py-16 lg:py-24 bg-neutral-950 relative flex flex-col justify-center">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 md:mb-14"
        >
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <span className="w-8 h-px bg-indigo-500" />
            <span className="text-sm font-medium uppercase tracking-widest text-indigo-400">The Platform</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-4 md:mb-6">
            A complete ecosystem <br /> for spatial marketing.
          </h2>
          <p className="text-neutral-400 max-w-2xl text-base md:text-lg lg:text-xl text-balance">
            PreVU transforms blueprints into high-fidelity interactive worlds, providing agencies and developers with the tools to sell properties faster and smarter.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
              className={`h-[240px] sm:h-[280px] md:h-[320px] lg:h-[360px] rounded-3xl border flex flex-col justify-between group overflow-hidden relative shadow-2xl hover:-translate-y-1.5 hover:border-neutral-700/80 hover:shadow-[0_20px_40px_rgba(0,0,0,0.8),0_0_25px_rgba(99,102,241,0.08)] active:scale-[0.99] transition-all duration-500 ease-out cursor-default ${feature.className}`}
            >
              {feature.video ? (
                <>
                  <video 
                    src={feature.video} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    preload="auto"
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                </>
              ) : feature.image ? (
                <>
                  <Image 
                    src={feature.image} 
                    alt={feature.title} 
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={idx === 1}
                    className="object-cover object-center opacity-100 group-hover:scale-105 transition-transform duration-700 ease-out pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                </>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-neutral-800/50 to-transparent transition-opacity duration-500" />
              )}
              
              <div className="relative z-10 p-6 md:p-7 lg:p-8 flex flex-col h-full justify-between pointer-events-none">
                <div className="w-10 h-10 md:w-11 md:h-11 rounded-2xl bg-neutral-950/80 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-xl">
                  {feature.icon}
                </div>
                <div className="mt-auto">
                  <h3 className="font-display font-bold text-xl md:text-2xl text-neutral-50 drop-shadow-md">{feature.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
