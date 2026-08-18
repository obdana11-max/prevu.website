'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, BarChart3, Clock, Zap, CheckCircle2, TrendingUp } from 'lucide-react';

const metrics = [
  {
    value: '+133%',
    label: 'Visitor-to-Lead Conversion Rate',
    change: '1.2% → 2.8%',
    description: 'The proportion of website visitors transitioning into verified sales contacts.',
    source: 'Controlled Head-to-Head Comparison (Q2 2025)',
    icon: <Zap className="w-5 h-5 text-indigo-400" />
  },
  {
    value: '+68%',
    label: 'Property Detail View-to-Lead Rate',
    change: '4.0% → 6.7%',
    description: 'Isolates the direct effect of the presentation platform on interested visitors.',
    source: 'Platform Interaction Telemetry',
    icon: <TrendingUp className="w-5 h-5 text-indigo-400" />
  },
  {
    value: '+109%',
    label: 'Lead-to-Booked Viewing Rate',
    change: '9.0% → 18.8%',
    description: 'The rate at which leads proceed to confirm real meetings and consultations due to better pre-qualification.',
    source: 'Verified CRM Appointment Records',
    icon: <BarChart3 className="w-5 h-5 text-indigo-400" />
  }
];

export function CaseStudyPreview() {
  return (
    <section id="case-study-preview" className="min-h-screen min-h-[100svh] py-16 lg:py-20 bg-neutral-950 relative flex flex-col justify-center border-t border-neutral-900">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12 md:mb-16"
        >
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <span className="w-8 h-px bg-indigo-500" />
            <span className="text-sm font-medium uppercase tracking-widest text-indigo-400">Key Empirical Findings</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-4 md:mb-6">
            Impact of Interactive 3D
          </h2>
          <p className="text-neutral-400 text-base md:text-lg lg:text-xl text-balance">
            An empirical analysis assessing user engagement and funnel conversion rates following a developer client’s transition from a legacy presentation platform to a browser-based interactive 3D architectural solution.
          </p>
        </motion.div>

        {/* 3-Column Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl border border-neutral-800/90 bg-neutral-900/30 p-8 flex flex-col justify-between hover:border-neutral-700 hover:bg-neutral-900/60 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.8),0_0_25px_rgba(99,102,241,0.08)] active:scale-[0.99] transition-all duration-500 ease-out group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-neutral-950 border border-white/10 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                    {metric.icon}
                  </div>
                  <span className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-indigo-950/60 border border-indigo-500/20 text-indigo-300">
                    {metric.change}
                  </span>
                </div>

                <div className="font-display text-5xl lg:text-6xl font-bold tracking-tight text-neutral-50 mb-3 group-hover:text-indigo-200 transition-colors">
                  {metric.value}
                </div>

                <h3 className="text-lg font-semibold text-neutral-200 mb-3">
                  {metric.label}
                </h3>

                <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                  {metric.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-800/80 flex items-center gap-2 text-xs text-neutral-500 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="truncate">{metric.source}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button routing to /case-study */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 md:p-8 rounded-3xl border border-neutral-800 bg-neutral-900/20 backdrop-blur-sm"
        >
          <div className="text-left">
            <h4 className="text-lg font-semibold text-neutral-100 mb-1">Explore the Full Technical & Funnel Analysis</h4>
            <p className="text-neutral-400 text-sm">Performance metrics collected during a controlled head-to-head comparison in Q2 2025.</p>
          </div>
          <Link
            href="/case-study"
            className="inline-flex items-center gap-3 bg-neutral-50 text-neutral-950 hover:bg-neutral-200 hover:scale-105 active:scale-95 px-8 py-4 rounded-full font-bold transition-all duration-200 shrink-0 hover:gap-4 shadow-[0_0_30px_rgba(255,255,255,0.1)] group"
          >
            <span>Read the case study</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
