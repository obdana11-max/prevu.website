'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

function AutoplayVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const playVideo = () => {
      if (video.paused) {
        video.play().catch(() => {});
      }
    };

    // Try playing immediately
    playVideo();

    // Use IntersectionObserver to play whenever in view or re-entering view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            playVideo();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(video);

    // Fallback on first user scroll or interaction
    const handleUnlock = () => {
      playVideo();
    };

    window.addEventListener('scroll', handleUnlock, { passive: true, once: true });
    window.addEventListener('touchstart', handleUnlock, { passive: true, once: true });
    window.addEventListener('click', handleUnlock, { passive: true, once: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleUnlock);
      window.removeEventListener('touchstart', handleUnlock);
      window.removeEventListener('click', handleUnlock);
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      onLoadedMetadata={(e) => {
        const target = e.currentTarget;
        target.muted = true;
        target.play().catch(() => {});
      }}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
    />
  );
}

const platformFeatures = [
  {
    title: 'Interactive 3D models',
    body: 'Put a 3D model of your development on your interactive screen and let visitors explore it: pan around the buildings, zoom in, and click straight through to any unit.',
    bullets: [
      '3D plans',
      'Virtual walk',
      'Unit-specific visualization',
      'Real-time pricing & data',
    ],
    video: 'https://files.catbox.moe/7axgvr.mp4',
  },
  {
    title: 'Context & Environment',
    body: "Showcase your project within its true context. Let buyers understand their surroundings, the lighting, and the lifestyle your property offers before it's even built.",
    bullets: [
      'See where the sun hits your apartment',
      'Show your amenities',
      'Show the broader scale of your properties location',
    ],
    video: 'https://files.catbox.moe/6n8o6p.mp4',
  },
  {
    title: 'Interactive Interior',
    body: 'Give buyers total control over their future living spaces. Let them explore room layouts, swap furniture arrangements, and experience lighting in real-time.',
    bullets: [
      'Interactive walk-throughs',
      'Dynamic interior lighting',
      'Real-time furniture configuration',
    ],
    video: 'https://files.catbox.moe/bavtfu.mp4',
  },
];

export function Showcase() {
  return (
    <section id="projects" className="min-h-screen min-h-[100svh] py-20 lg:py-28 bg-black flex flex-col justify-center relative border-t border-neutral-900/80">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        {/* Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 lg:mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
            PreVU platform
          </h2>
          <p className="text-neutral-400 text-base md:text-lg leading-relaxed text-balance">
            PreVU is a complete service that allows you to create most stunning marketing content
          </p>
        </motion.div>

        {/* 3-Column Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {platformFeatures.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#141414] border border-white/5 rounded-[28px] p-7 md:p-8 lg:p-9 flex flex-col justify-between hover:border-white/15 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(255,255,255,0.03)] active:scale-[0.99] transition-all duration-500 ease-out shadow-2xl group"
            >
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight">
                  {card.title}
                </h3>
                <p className="text-neutral-400 text-sm md:text-[15px] leading-relaxed mb-6 font-normal">
                  {card.body}
                </p>

                {/* Feature checklist */}
                <ul className="space-y-3 mb-8">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-3 text-neutral-200 text-sm md:text-[15px]">
                      <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-neutral-300 stroke-[2.5]" />
                      </div>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Media Box */}
              <div className="w-full h-48 md:h-56 lg:h-64 bg-black rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center relative mt-auto shadow-inner">
                {card.video ? (
                  <AutoplayVideo src={card.video} />
                ) : null}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

