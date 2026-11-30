import React, { useRef, useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { siteConfig } from '../../js/data/site';
import { useReveal } from '../../lib/motion';
import MagneticButton from '../ui/MagneticButton';

export default function ContactSection() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);

  useReveal(root);

  const copy = () => {
    navigator.clipboard?.writeText(siteConfig.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); });
  };

  return (
    <section ref={root} id="contact" className="relative bg-[#FFDE00] text-black py-24 sm:py-36 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-10">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.3em] mb-10">
          <span data-reveal>SCENE 10 — FINAL CUT</span>
          <span data-reveal className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-600 rec-dot" />AVAILABLE</span>
        </div>

        <h2 className="font-display font-black uppercase tracking-tighter leading-[0.9] text-[clamp(2.1rem,8vw,8rem)]">
          <span className="line-mask"><span data-reveal="line">Let&apos;s make</span></span>
          <span className="line-mask"><span data-reveal="line"><span className="font-serif italic font-normal normal-case">the next one</span>.</span></span>
        </h2>

        <div className="mt-14 grid md:grid-cols-2 gap-10 items-end">
          <p data-reveal className="max-w-md text-black/70 leading-relaxed">{siteConfig.status}. Tell me about your brand and I&apos;ll send back a concept.</p>
          <div data-reveal className="flex flex-wrap gap-3 md:justify-end">
            <MagneticButton as="div" strength={0.3}>
              <a href={siteConfig.links.email} className="group inline-flex items-center gap-3 bg-black text-[#FFDE00] px-6 py-4 font-mono text-xs tracking-widest">
                {siteConfig.email.toUpperCase()} <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </a>
            </MagneticButton>
            <button onClick={copy} aria-label="Copy email address" className="inline-flex items-center gap-2 border border-black px-4 py-4 font-mono text-xs tracking-widest hover:bg-black hover:text-[#FFDE00] transition-colors">
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? 'COPIED' : 'COPY'}
            </button>
            <a href={siteConfig.links.phone} className="inline-flex items-center gap-2 border border-black px-4 py-4 font-mono text-xs tracking-widest hover:bg-black hover:text-[#FFDE00] transition-colors">CALL</a>
            <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-black px-4 py-4 font-mono text-xs tracking-widest hover:bg-black hover:text-[#FFDE00] transition-colors">LINKEDIN</a>
          </div>
        </div>
      </div>
    </section>
  );
}
