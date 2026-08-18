'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { 
  ArrowLeft, 
  ArrowRight, 
  BarChart3, 
  Clock, 
  Zap, 
  TrendingUp, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  CheckCircle2,
  PieChart,
  HardDrive,
  Calendar,
  Home
} from 'lucide-react';

const primaryFindings = [
  {
    value: '+133%',
    baseline: '1.2%',
    post: '2.8%',
    label: 'Visitor-to-Lead Conversion Rate',
    description: 'The proportion of website visitors transitioning into verified sales contacts.',
    icon: <Zap className="w-5 h-5 text-indigo-400" />
  },
  {
    value: '+68%',
    baseline: '4.0%',
    post: '6.7%',
    label: 'Property Detail View-to-Lead Rate',
    description: 'Isolates the direct effect of the presentation platform on interested visitors.',
    icon: <TrendingUp className="w-5 h-5 text-indigo-400" />
  },
  {
    value: '+109%',
    baseline: '9.0%',
    post: '18.8%',
    label: 'Lead-to-Booked Viewing Rate',
    description: 'The rate at which leads proceed to confirm real meetings and consultations due to better pre-qualification.',
    icon: <BarChart3 className="w-5 h-5 text-indigo-400" />
  },
  {
    value: '-11%',
    baseline: 'Higher',
    post: '~11% Lower',
    label: 'Offer-to-Close Rate',
    description: 'A minor adjustment in close efficiency resulting from a significantly larger top-of-funnel browsing volume.',
    icon: <PieChart className="w-5 h-5 text-neutral-400" />
  },
  {
    value: '~5x',
    baseline: '~0.01%',
    post: '~0.06%',
    label: 'Overall Sales Volume Impact',
    description: 'Compounded visitor-to-closed-sale conversion increased from roughly 0.01% to ~0.06%.',
    icon: <TrendingUp className="w-5 h-5 text-emerald-400" />
  }
];

const contextBenchmarks = [
  {
    icon: <Calendar className="w-5 h-5 text-indigo-400" />,
    stat: '12.7 Months',
    label: 'Timeline to Fully Reserved',
    description: 'Average timeline from sales launch to fully reserved across residential developments of 20+ units.'
  },
  {
    icon: <Home className="w-5 h-5 text-indigo-400" />,
    stat: '7 in 10 Homes',
    label: 'Pre-Construction Reservations',
    description: 'Reserved prior to construction completion, with sales initiating during foundation stages.'
  },
  {
    icon: <Clock className="w-5 h-5 text-indigo-400" />,
    stat: '1.8 Seconds',
    label: 'Full Project Load Time',
    description: 'Time required to fully load a live project, including the interactive 3D hero experience.'
  },
  {
    icon: <HardDrive className="w-5 h-5 text-indigo-400" />,
    stat: 'Under 1.0 MB',
    label: 'Initial Scripts & Player Payload',
    description: 'Initial page scripts and player payload size before media streaming initiates.'
  },
  {
    icon: <Layers className="w-5 h-5 text-indigo-400" />,
    stat: '3.2 MB',
    label: 'Total Interactive Weight',
    description: 'Total weight of the full interactive experience—comparable to the average standard web page (2.6 MB).'
  }
];

const funnelProgression = [
  {
    step: '01',
    title: 'Top of Funnel — Discovery & Initial Load',
    description: 'Over 50% of mobile visits are abandoned when a page takes longer than 3 seconds to load. Delivering initial scripts and player assets in under 1 MB presents a functional, interactive 3D hero experience on screen in approximately 1.8 seconds.'
  },
  {
    step: '02',
    title: 'Mid Funnel — Interactive Spatial Exploration',
    description: 'Instead of forcing client hardware to compute heavy real-time geometry locally, pre-rendered assets stream as lightweight, edge-cached media. Prospective buyers explore available inventory and understand spatial layouts seamlessly before engaging sales teams.'
  },
  {
    step: '03',
    title: 'Conversion Point — Website Visitor to Lead',
    baseline: '1.2%',
    post: '2.8% (+133% Uplift)',
    description: 'Replacing static 2D assets with dynamic spatial exploration yields higher conversion directly from initial landing traffic into verified inquiries.'
  },
  {
    step: '04',
    title: 'Bottom of Funnel — Consultation & Viewing Confirmation',
    baseline: '9.0%',
    post: '18.8% (+109% Uplift)',
    description: 'Comprehensive spatial comprehension pre-qualifies buyers prior to outreach, significantly increasing the rate of confirmed consultation bookings.'
  }
];

const technicalArchitecture = [
  {
    icon: <Layers className="w-5 h-5 text-indigo-400" />,
    title: 'Pre-Rendered Media Streaming',
    description: 'Avoids heavy client-side computing bottlenecks by streaming pre-rendered 3D assets directly as edge-cached media files following the initial page render.'
  },
  {
    icon: <Cpu className="w-5 h-5 text-indigo-400" />,
    title: 'Lightweight Core Payload',
    description: 'Core delivery scripts load in under 1 MB, ensuring optimal mobile performance and stability during traffic spikes.'
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-indigo-400" />,
    title: 'Zero Client Installation',
    description: 'Operates natively across desktop and mobile browsers with standard touch/mouse inputs without requiring third-party plugins or standalone downloads.'
  }
];

export default function CaseStudyPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50 flex flex-col selection:bg-indigo-500 selection:text-white">
      <Navbar />

      {/* Header Section */}
      <section className="pt-32 lg:pt-40 pb-16 lg:pb-20 border-b border-neutral-900 bg-gradient-to-b from-neutral-900/40 to-neutral-950">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-200 transition-colors mb-8 group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to Overview</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-medium uppercase tracking-wider bg-indigo-950/80 border border-indigo-500/30 text-indigo-300">
                Empirical Evaluation
              </span>
              <span className="text-neutral-500 text-xs font-mono">•</span>
              <span className="text-neutral-400 text-xs font-mono">Q2 2025 Controlled Study</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-8 text-balance">
              Impact of Interactive 3D
            </h1>

            <p className="text-lg md:text-xl text-neutral-300 leading-relaxed max-w-3xl text-balance">
              An empirical analysis assessing user engagement and funnel conversion rates following a developer client’s transition from a legacy presentation platform to a browser-based interactive 3D architectural solution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Empirical Findings Section */}
      <section className="py-16 lg:py-20 border-b border-neutral-900 bg-neutral-950">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-indigo-500" />
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">Head-to-Head Comparison</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Key Empirical Findings</h2>
            <p className="text-neutral-400 text-base max-w-3xl text-balance">
              Performance metrics collected during a controlled head-to-head comparison in Q2 2025 assessing a client&apos;s project in the same region and price point before and after deploying the interactive 3D platform.
            </p>
          </div>

          {/* Primary Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {primaryFindings.slice(0, 3).map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-3xl border border-neutral-800 bg-neutral-900/30 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-neutral-500">Benchmark Shift</span>
                    <span className="text-xs font-mono font-medium text-indigo-400">{item.baseline} → {item.post}</span>
                  </div>
                  <div className="font-display text-5xl font-bold text-neutral-50 mb-3 tracking-tight">
                    {item.value}
                  </div>
                  <h3 className="font-semibold text-neutral-200 text-base mb-3">
                    {item.label}
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Secondary 2-Col Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {primaryFindings.slice(3).map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                className="p-8 rounded-3xl border border-neutral-800 bg-neutral-900/30 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-neutral-500">Benchmark Shift</span>
                    <span className="text-xs font-mono font-medium text-neutral-300">{item.baseline} → {item.post}</span>
                  </div>
                  <div className="font-display text-4xl lg:text-5xl font-bold text-neutral-50 mb-3 tracking-tight">
                    {item.value}
                  </div>
                  <h3 className="font-semibold text-neutral-200 text-base mb-3">
                    {item.label}
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Context & Portfolio Benchmarks */}
      <section className="py-16 lg:py-20 border-b border-neutral-900 bg-neutral-950">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-indigo-500" />
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">Baseline Data</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Context & Portfolio Benchmarks</h2>
            <p className="text-neutral-400 text-base max-w-2xl">
              Standard operational baselines and performance metrics measured across multi-unit residential projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contextBenchmarks.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`p-6 rounded-3xl border border-neutral-800 bg-neutral-900/20 flex flex-col justify-between ${idx === 3 || idx === 4 ? 'md:col-span-1 lg:col-span-1.5' : ''}`}
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-neutral-950 border border-white/10 flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <div className="font-display text-3xl font-bold text-neutral-100 mb-1">{item.stat}</div>
                  <div className="text-sm font-semibold text-neutral-200 mb-2">{item.label}</div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stage-by-Stage Funnel Progression */}
      <section className="py-16 lg:py-20 border-b border-neutral-900 bg-neutral-950">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-indigo-500" />
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">Funnel Progression</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Stage-by-Stage Funnel Progression</h2>
            <p className="text-neutral-400 text-base max-w-2xl">
              Detailed tracking of user interaction and conversion across key pipeline stages.
            </p>
          </div>

          <div className="space-y-6">
            {funnelProgression.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-3xl border border-neutral-800 bg-neutral-900/20 hover:border-neutral-700 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold px-3 py-1 rounded-lg bg-neutral-800 text-neutral-300">
                      STAGE {stage.step}
                    </span>
                    <h3 className="text-xl font-bold text-neutral-100">{stage.title}</h3>
                  </div>
                  {stage.baseline && (
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="text-neutral-500">Baseline: {stage.baseline}</span>
                      <span className="text-neutral-600">→</span>
                      <span className="text-indigo-400 font-semibold">{stage.post}</span>
                    </div>
                  )}
                </div>

                <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
                  {stage.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Architecture & Delivery */}
      <section className="py-16 lg:py-20 border-b border-neutral-900 bg-neutral-950">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-indigo-500" />
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">Systems & Infrastructure</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Technical Architecture & Delivery</h2>
            <p className="text-neutral-400 text-base max-w-2xl">
              Architectural design ensuring high fidelity without client computing bottlenecks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {technicalArchitecture.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-3xl border border-neutral-800 bg-neutral-900/30 hover:bg-neutral-900/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-neutral-950 border border-white/10 flex items-center justify-center mb-6">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-100 mb-3">{item.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparative Metric Matrix Table */}
      <section className="py-16 lg:py-20 border-b border-neutral-900 bg-neutral-950">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-indigo-500" />
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">Benchmark Matrix</span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">Comparative Metric Matrix</h2>
            <p className="text-neutral-400 text-sm">Direct benchmark comparison across the developer client&apos;s controlled test period:</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-neutral-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-neutral-900/80 text-neutral-400 font-mono text-xs uppercase border-b border-neutral-800">
                <tr>
                  <th className="p-4 md:p-5">Performance Indicator</th>
                  <th className="p-4 md:p-5">Pre-Deployment (Legacy)</th>
                  <th className="p-4 md:p-5">Post-Deployment (Interactive 3D)</th>
                  <th className="p-4 md:p-5 text-right">Net Variation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800 text-neutral-300">
                <tr className="hover:bg-neutral-900/30">
                  <td className="p-4 md:p-5 font-medium text-neutral-100">Website Visitor to Lead</td>
                  <td className="p-4 md:p-5 text-neutral-400">1.2%</td>
                  <td className="p-4 md:p-5 text-emerald-400 font-semibold">2.8%</td>
                  <td className="p-4 md:p-5 text-right font-mono text-emerald-400">+133.0%</td>
                </tr>
                <tr className="hover:bg-neutral-900/30">
                  <td className="p-4 md:p-5 font-medium text-neutral-100">Property Detail View to Lead</td>
                  <td className="p-4 md:p-5 text-neutral-400">4.0%</td>
                  <td className="p-4 md:p-5 text-emerald-400 font-semibold">6.7%</td>
                  <td className="p-4 md:p-5 text-right font-mono text-emerald-400">+67.5%</td>
                </tr>
                <tr className="hover:bg-neutral-900/30">
                  <td className="p-4 md:p-5 font-medium text-neutral-100">Lead to Booked Viewing</td>
                  <td className="p-4 md:p-5 text-neutral-400">9.0%</td>
                  <td className="p-4 md:p-5 text-emerald-400 font-semibold">18.8%</td>
                  <td className="p-4 md:p-5 text-right font-mono text-emerald-400">+108.9%</td>
                </tr>
                <tr className="hover:bg-neutral-900/30">
                  <td className="p-4 md:p-5 font-medium text-neutral-100">Offer to Close</td>
                  <td className="p-4 md:p-5 text-neutral-400">Higher</td>
                  <td className="p-4 md:p-5 text-neutral-300 font-medium">~11% Lower</td>
                  <td className="p-4 md:p-5 text-right font-mono text-neutral-400">-11.0%</td>
                </tr>
                <tr className="hover:bg-neutral-900/30">
                  <td className="p-4 md:p-5 font-medium text-neutral-100">Overall Visitor to Closed Sale</td>
                  <td className="p-4 md:p-5 text-neutral-400">~0.01%</td>
                  <td className="p-4 md:p-5 text-emerald-400 font-semibold">~0.06%</td>
                  <td className="p-4 md:p-5 text-right font-mono text-emerald-400">~5x Increase</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-16 lg:py-20 bg-neutral-950">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="p-8 md:p-12 rounded-3xl border border-neutral-800 bg-neutral-900/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Ready to evaluate interactive 3D spatial platforms for your development?
              </h3>
              <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
                Connect with our team to explore platform integration, asset streaming architectures, and tailored deployment strategies.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-neutral-50 text-neutral-950 hover:bg-neutral-200 hover:scale-105 active:scale-95 px-8 py-4 rounded-full font-bold transition-all duration-200 shrink-0 shadow-[0_0_30px_rgba(255,255,255,0.1)]"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
