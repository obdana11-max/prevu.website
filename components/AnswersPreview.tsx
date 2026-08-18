'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { ChevronDown, ArrowRight, HelpCircle } from 'lucide-react';

const previewFaqs = [
  {
    id: 'faq-1',
    question: 'What is interactive 3D for real estate?',
    answer: 'Interactive 3D for real estate is a real-time, browser-based digital twin of an unbuilt or planned development. Unlike static pictures or fixed videos, it allows prospective buyers to freely rotate masterplans, filter inventory by floor or price, tour floor plans, and simulate daylight in real time.'
  },
  {
    id: 'faq-4',
    question: 'Can buyers explore and compare units before construction is finished?',
    answer: 'Yes. Buyers can inspect exact balcony views, explore material finishes, check sunlight angles, and compare multiple units side-by-side long before construction finishes, driving higher off-plan reservations.'
  }
];

export function AnswersPreview() {
  const [openItem, setOpenItem] = useState<string | null>('faq-1');

  const toggleItem = (id: string) => {
    setOpenItem(prev => (prev === id ? null : id));
  };

  return (
    <section id="answers" className="py-20 lg:py-28 pb-24 md:pb-28 pb-[max(6rem,env(safe-area-inset-bottom))] bg-black relative flex flex-col justify-center border-t border-neutral-900">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-indigo-500" />
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-indigo-400">FAQ</span>
            <span className="w-8 h-px bg-indigo-500" />
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base md:text-lg leading-relaxed text-balance">
            Quick answers to common questions about our interactive 3D platform and workflow.
          </p>
        </motion.div>

        {/* Accordion Preview */}
        <div className="space-y-3 mb-10">
          {previewFaqs.map((faq, idx) => {
            const isOpen = openItem === faq.id;

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden active:scale-[0.99] ${
                  isOpen 
                    ? 'bg-[#141414] border-white/20 shadow-2xl shadow-indigo-500/5' 
                    : 'bg-[#141414]/60 border-white/5 hover:border-white/15'
                }`}
              >
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-base sm:text-lg text-neutral-100 leading-snug">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? 'bg-indigo-500/20 text-indigo-300 rotate-180' : 'bg-neutral-800 text-neutral-400'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-neutral-300 leading-relaxed border-t border-white/5">
                        <p className="pt-3">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* View All Answers Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Link
            href="/answers"
            className="inline-flex items-center gap-3 bg-white hover:bg-neutral-200 text-neutral-950 font-bold px-8 py-4 rounded-full transition-all duration-200 shadow-xl hover:scale-105 active:scale-95"
          >
            <span>Browse all answers</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
