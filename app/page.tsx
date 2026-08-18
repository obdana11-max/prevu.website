'use client';

import { useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { CaseStudyPreview } from '@/components/CaseStudyPreview';
import { Showcase } from '@/components/Showcase';
import { AnswersPreview } from '@/components/AnswersPreview';
import { Footer } from '@/components/Footer';
import { IntroLoader } from '@/components/IntroLoader';

export default function Home() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        if ('scrollRestoration' in window.history) {
          window.history.scrollRestoration = 'manual';
        }
        if (window.location.hash) {
          window.history.replaceState(null, '', window.location.pathname);
        }
      } catch {}

      const resetScroll = () => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      };

      resetScroll();
      const timer1 = setTimeout(resetScroll, 50);
      const timer2 = setTimeout(resetScroll, 200);
      const timer3 = setTimeout(resetScroll, 600);
      const timer4 = setTimeout(resetScroll, 2300);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
      };
    }
  }, []);

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50 flex flex-col">
      <IntroLoader />
      <Navbar />
      <Hero />
      <Features />
      <Showcase />
      <CaseStudyPreview />
      <AnswersPreview />
      <Footer />
    </main>
  );
}
