'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Case Studies', href: '/case-study' },
  { label: 'Answers', href: '/answers' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-4 left-0 w-full z-50 flex justify-center px-4 md:px-8 pointer-events-none">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full max-w-6xl rounded-full flex items-center justify-between transition-all duration-500 pointer-events-auto border ${
            scrolled 
              ? 'bg-neutral-400/10 backdrop-blur-xl border-white/10 py-2 px-5 shadow-2xl'
              : 'bg-neutral-400/20 backdrop-blur-md border-white/10 py-2.5 px-6 shadow-lg'
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center active:scale-95 transition-transform duration-200">
            <span className="font-display font-bold text-xl tracking-[0.2em] uppercase text-neutral-50 hover:opacity-80 transition-opacity">PreVU</span>
          </Link>

          {/* Right Group: Desktop Nav + CTA */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <nav className="flex items-center gap-6 lg:gap-8">
              {navLinks.map((item) => (
                <Link 
                  key={item.label} 
                  href={item.href}
                  className="text-xs font-bold tracking-[0.15em] uppercase text-neutral-200 hover:text-white hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-200 drop-shadow-sm inline-block"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link href="/contact" className="bg-white text-neutral-950 hover:bg-neutral-200 hover:scale-105 active:scale-95 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] transition-all duration-200 shadow-lg">
              Contact Us
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-neutral-50 p-2 -mr-2 bg-white/10 hover:bg-white/20 active:scale-90 transition-all rounded-full"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </motion.div>
      </header>

      {/* Mobile Dropdown Menu (Floating Card) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Transparent backdrop to catch clicks outside the card */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 md:hidden bg-black/40 backdrop-blur-sm"
            />

            {/* Floating Dropdown Card */}
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-20 left-4 right-4 z-50 md:hidden max-w-sm sm:max-w-md mx-auto bg-neutral-900/95 backdrop-blur-2xl border border-white/15 rounded-[28px] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
            >
              <div className="flex flex-col gap-4 items-start text-left">
                {navLinks.map((item) => (
                  <Link 
                    key={item.label} 
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-bold text-base tracking-wider uppercase text-white hover:text-neutral-300 active:bg-white/10 active:scale-[0.98] py-2 px-3 rounded-xl transition-all w-full"
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="pt-2 w-full">
                  <Link 
                    href="/contact" 
                    onClick={() => setMobileMenuOpen(false)} 
                    className="inline-flex justify-center items-center bg-white hover:bg-neutral-200 active:scale-95 text-neutral-950 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest w-full text-center shadow-lg transition-all duration-200"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
