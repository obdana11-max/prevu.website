'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';

export function Footer() {
  const pathname = usePathname();
  
  return (
    <footer className={`bg-neutral-900 pt-16 lg:pt-24 pb-12 lg:pb-16 pb-[max(3rem,env(safe-area-inset-bottom))] border-t border-neutral-800 ${pathname !== '/contact' ? 'min-h-screen min-h-[100svh] flex flex-col justify-between' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full flex-1 flex flex-col justify-between">
        {pathname !== '/contact' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center my-auto py-12"
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-8">
              Ready to bring your <br /> vision to life?
            </h2>
            <Link href="/contact" className="inline-flex bg-neutral-50 text-neutral-950 hover:bg-neutral-200 hover:scale-105 active:scale-95 px-8 py-4 rounded-full font-bold transition-all duration-200 text-lg shadow-[0_0_40px_rgba(255,255,255,0.1)]">
              Start a Conversation
            </Link>
          </motion.div>
        )}

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-12 border-b border-neutral-800"
        >
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-neutral-50 text-neutral-950 flex items-center justify-center rounded-sm rotate-45">
                <span className="font-display font-bold -rotate-45">P</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-neutral-50">PreVU</span>
            </Link>
            <p className="text-neutral-400 max-w-md">
              The premier platform for interactive 3D architecture, helping top agencies and developers showcase unbuilt spaces.
            </p>
          </div>
        </motion.div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
          <p>© {new Date().getFullYear()} PreVU Design Firm. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
