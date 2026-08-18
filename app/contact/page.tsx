import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Mail, MessageCircle } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | PreVU',
  description: 'Choose how you would like to connect with our studio.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50 flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex flex-col items-center justify-center px-6 pt-32 pb-24">
        <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight mb-4 text-center">
          Contact Us
        </h1>
        <p className="text-neutral-400 text-lg md:text-xl mb-12 text-center text-balance max-w-xl">
          Choose how you would like to connect with our studio.
        </p>
        
        <div className="w-full max-w-3xl flex flex-col gap-4">
          {/* Email Card */}
          <a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=prevustudios@gmail.com&su=Website%20Inquiry&body=Hello%20PreVU%20team" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-6 p-6 rounded-2xl border border-neutral-800/80 bg-neutral-900/20 hover:bg-neutral-900/50 hover:border-neutral-600/80 hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.6)] active:scale-[0.98] transition-all duration-300 ease-out group"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#1e293b] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(96,165,250,0.3)] transition-all duration-300">
              <Mail className="w-6 h-6 text-[#60a5fa]" />
            </div>
            <div>
              <h3 className="text-xl font-display font-bold text-neutral-50 mb-1">Direct Email (Gmail)</h3>
              <p className="text-neutral-400 text-sm md:text-base">prevustudios@gmail.com</p>
            </div>
          </a>

          {/* WhatsApp Card */}
          <a 
            href="https://wa.me/9647508657514" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-6 p-6 rounded-2xl border border-neutral-800/80 bg-neutral-900/20 hover:bg-neutral-900/50 hover:border-neutral-600/80 hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.6)] active:scale-[0.98] transition-all duration-300 ease-out group"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#064e3b] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.3)] transition-all duration-300">
              <MessageCircle className="w-6 h-6 text-[#34d399]" />
            </div>
            <div>
              <h3 className="text-xl font-display font-bold text-neutral-50 mb-1">WhatsApp</h3>
              <p className="text-neutral-400 text-sm md:text-base">Chat with our team instantly</p>
            </div>
          </a>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
