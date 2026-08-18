'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { 
  ArrowLeft, 
  ArrowRight, 
  Search, 
  ChevronDown, 
  HelpCircle, 
  Rocket, 
  Layers, 
  Users, 
  GitCompare, 
  DollarSign, 
  Sparkles,
  X
} from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQCategory {
  category: string;
  icon: typeof HelpCircle;
  description: string;
  items: FAQItem[];
}

const faqData: FAQCategory[] = [
  {
    category: 'Getting Started',
    icon: Rocket,
    description: 'First steps, initial project setup, and onboarding requirements.',
    items: [
      {
        id: 'order-project',
        question: 'How do I order a project?',
        answer: 'You can initiate a project by requesting a consultation through our contact form. We schedule a brief discovery call to understand your development scale, unit count, and sales launch schedule, after which we deliver a tailored proposal, production timeline, and technical scope.'
      },
      {
        id: 'what-we-need',
        question: 'What do we need to start a project?',
        answer: 'To begin production, we need your architectural CAD/BIM files (such as Revit, IFC, Rhino, or SketchUp models), 2D floor plans, site masterplans, material finish schedules, and any interior design mood boards or reference photographs of the surrounding environment.'
      },
      {
        id: 'what-is-interactive-3d',
        question: 'What is interactive 3D for real estate?',
        answer: 'Interactive 3D for real estate is a real-time, browser-based digital twin of an unbuilt or planned architectural project. Unlike static pictures or non-interactive videos, it allows prospective buyers to freely rotate masterplans, filter inventory by floor or price, tour floor plans, and simulate true solar daylight angles in real time.'
      }
    ]
  },
  {
    category: 'The Product & Features',
    icon: Layers,
    description: 'Capabilities, exploration tools, and buyer engagement features.',
    items: [
      {
        id: 'project-includes',
        question: 'What does a project include?',
        answer: 'Every project includes a complete interactive 3D spatial twin with building masterplans, individual unit floorplan viewers, interactive sun & shadow orientation simulation, unit availability status filtering (Available, Reserved, Sold), responsive mobile/tablet/desktop support, and automated CRM inquiry linking.'
      },
      {
        id: 'compare-units',
        question: 'Can buyers compare units side-by-side?',
        answer: 'Yes. Prospective buyers can pin and compare multiple units side-by-side, evaluating differences in floor surface area, balcony orientation, floor elevation, layout variations, and pricing directly in a unified view.'
      }
    ]
  },
  {
    category: 'Fit & Audience',
    icon: Users,
    description: 'Suitability across development types, property scales, and agency workflows.',
    items: [
      {
        id: 'who-is-it-for',
        question: 'Who is this platform for?',
        answer: 'PreVU is engineered for property developers, masterplanners, commercial real estate teams, and marketing agencies aiming to accelerate off-plan pre-sales, enhance buyer confidence, and shorten sales cycle times.'
      },
      {
        id: 'luxury-only',
        question: 'Is it only for luxury real estate?',
        answer: 'No. While high-end luxury developments benefit from deep photorealistic staging, the platform is widely deployed across mid-market residential projects, boutique 6-to-20-unit developments, student housing, and massive 500+ unit multi-building masterplans.'
      }
    ]
  },
  {
    category: 'Comparisons',
    icon: GitCompare,
    description: 'How interactive 3D compares with legacy 2D visual media and panorama tours.',
    items: [
      {
        id: 'diff-virtual-tour',
        question: 'What is the difference between interactive 3D and a standard virtual tour?',
        answer: 'Standard virtual tours typically stitch static 360-degree panorama photos with fixed jump points. Interactive 3D spatial models allow fluid, unconstrained navigation, real-time daylight movement, dynamic structural cross-sections, and live unit availability updates directly linked to sales inventory.'
      },
      {
        id: 'diff-static-renders',
        question: 'How is interactive 3D different from static renders or pre-set video animations?',
        answer: 'Static renders show only a few curated angles, and pre-rendered video clips follow fixed camera tracks. Interactive 3D hands complete agency to the buyer, allowing them to inspect their exact balcony view, natural daylight at 5:00 PM in winter, and specific layout proportions without guesswork.'
      }
    ]
  },
  {
    category: 'Commercial & Process',
    icon: DollarSign,
    description: 'Timelines, pre-construction selling strategies, and project scoping.',
    items: [
      {
        id: 'sell-before-construction',
        question: 'Can I sell units before construction finishes?',
        answer: 'Yes, this is the primary use case. Empirical portfolio data indicates that up to 7 in 10 homes are reserved prior to construction completion when developers deploy interactive spatial twins during early foundation and sales launch phases.'
      },
      {
        id: 'pricing-and-scoping',
        question: 'How does pricing and project scoping work?',
        answer: 'Pricing is structured based on total unit count, architectural complexity (facade geometry and site scale), and number of unique interior unit floorplan typologies. Every project is scoped with a clear, fixed-price agreement with no hidden compute or viewer fees.'
      }
    ]
  }
];

export default function AnswersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    'order-project': true,
    'what-we-need': true
  });
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const toggleItem = (id: string) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const expandAll = () => {
    const all: Record<string, boolean> = {};
    faqData.forEach(cat => {
      cat.items.forEach(item => {
        all[item.id] = true;
      });
    });
    setOpenItems(all);
  };

  const collapseAll = () => {
    setOpenItems({});
  };

  const filteredCategories = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return faqData
      .filter(category => {
        if (activeCategory === 'All') return true;
        return category.category === activeCategory;
      })
      .map(category => {
        const filteredItems = category.items.filter(item => {
          if (!query) return true;
          return (
            item.question.toLowerCase().includes(query) ||
            item.answer.toLowerCase().includes(query) ||
            category.category.toLowerCase().includes(query)
          );
        });

        return {
          ...category,
          items: filteredItems
        };
      })
      .filter(category => category.items.length > 0);
  }, [searchQuery, activeCategory]);

  const totalResultsCount = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.items.length, 0);
  }, [filteredCategories]);

  return (
    <main className="min-h-screen bg-black text-neutral-50 flex flex-col selection:bg-indigo-500 selection:text-white">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-32 lg:pt-40 pb-16 lg:pb-20 border-b border-neutral-900 bg-gradient-to-b from-neutral-900/40 via-black to-black">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-neutral-200 transition-colors group"
              >
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                <span>Back to Home</span>
              </Link>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 text-balance">
              What to expect when you work with us
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed text-balance mb-10">
              How ordering works, what we need from you to start, and how a project runs once it&apos;s live.
            </p>

            {/* Search Input Bar */}
            <div className="relative max-w-2xl mx-auto">
              <div className="relative flex items-center">
                <Search className="absolute left-5 w-5 h-5 text-neutral-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search answers, features, timelines, or technical specs..."
                  className="w-full bg-[#141414] border border-white/10 hover:border-white/20 focus:border-indigo-500/50 rounded-full py-4 pl-14 pr-12 text-sm sm:text-base text-neutral-100 placeholder-neutral-500 outline-none transition-all shadow-2xl focus:ring-4 focus:ring-indigo-500/10"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 p-2 text-neutral-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {searchQuery && (
                <div className="text-xs text-neutral-400 font-mono mt-3 text-left pl-4">
                  Found {totalResultsCount} {totalResultsCount === 1 ? 'matching answer' : 'matching answers'}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-12 lg:py-16 bg-black flex-1">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          
          {/* Category Filter Pills & Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-neutral-900">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveCategory('All')}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all active:scale-95 duration-200 ${
                  activeCategory === 'All'
                    ? 'bg-white text-neutral-950 shadow-md'
                    : 'bg-neutral-900 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
                }`}
              >
                All Topics
              </button>
              {faqData.map(cat => (
                <button
                  key={cat.category}
                  onClick={() => setActiveCategory(cat.category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all active:scale-95 duration-200 ${
                    activeCategory === cat.category
                      ? 'bg-white text-neutral-950 shadow-md'
                      : 'bg-neutral-900 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
                  }`}
                >
                  {cat.category}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs font-mono text-neutral-400">
              <button
                onClick={expandAll}
                className="hover:text-white active:scale-95 transition-all duration-200 underline-offset-4 hover:underline"
              >
                Expand all
              </button>
              <span>•</span>
              <button
                onClick={collapseAll}
                className="hover:text-white active:scale-95 transition-all duration-200 underline-offset-4 hover:underline"
              >
                Collapse all
              </button>
            </div>
          </div>

          {/* FAQ Categories & Accordion List */}
          {filteredCategories.length === 0 ? (
            <div className="text-center py-20 bg-[#141414] rounded-3xl border border-white/5 p-8">
              <HelpCircle className="w-12 h-12 text-neutral-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-neutral-200 mb-2">No matching questions found</h3>
              <p className="text-neutral-400 text-sm max-w-md mx-auto mb-6">
                We couldn&apos;t find an answer matching &ldquo;{searchQuery}&rdquo;. Try a different keyword or contact our team directly.
              </p>
              <button
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                className="px-6 py-2.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-xs font-semibold uppercase tracking-wider text-white transition-colors"
              >
                Clear Search Filter
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {filteredCategories.map((categoryGroup) => {
                const IconComponent = categoryGroup.icon;

                return (
                  <div key={categoryGroup.category} className="space-y-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-xl bg-neutral-900 border border-white/10 flex items-center justify-center">
                        <IconComponent className="w-4 h-4 text-indigo-400" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-neutral-100 tracking-tight">
                          {categoryGroup.category}
                        </h2>
                        <p className="text-xs text-neutral-500">{categoryGroup.description}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {categoryGroup.items.map((item) => {
                        const isOpen = !!openItems[item.id];

                        return (
                          <div
                            key={item.id}
                            className={`rounded-2xl border transition-all duration-200 overflow-hidden active:scale-[0.99] ${
                              isOpen 
                                ? 'bg-[#141414] border-white/20 shadow-xl shadow-indigo-500/5' 
                                : 'bg-[#141414]/70 border-white/5 hover:border-white/15'
                            }`}
                          >
                            <button
                              onClick={() => toggleItem(item.id)}
                              className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer"
                              aria-expanded={isOpen}
                            >
                              <span className="font-semibold text-base sm:text-lg text-neutral-100 leading-snug">
                                {item.question}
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
                                    <p className="pt-3">{item.answer}</p>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA Block */}
      <section className="py-16 lg:py-20 pb-20 lg:pb-24 pb-[max(5rem,env(safe-area-inset-bottom))] bg-black border-t border-neutral-900">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-[28px] bg-[#141414] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                Have a project you&apos;d like to discuss?
              </h3>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                Send us your CAD or floor plans and our architectural team will prepare a demonstration and estimate within 24 hours.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-white text-neutral-950 hover:bg-neutral-200 hover:scale-105 active:scale-95 px-8 py-4 rounded-full font-bold transition-all duration-200 shrink-0 shadow-lg"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
