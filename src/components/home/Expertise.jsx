import React, { useRef } from 'react';
import { siteConfig } from '../../js/data/site';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReveal } from '../../lib/motion';

/** Skills drawn as an edit pipeline: the yellow line "renders" through each node as you scroll. */
export default function Expertise() {
  const root = useRef(null);

  useReveal(root, (gsap) => {
    gsap.fromTo('.pipe-fill', { scaleY: 0 }, {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '.pipe', start: 'top 60%', end: 'bottom 60%', scrub: true },
    });
    gsap.utils.toArray('.pipe-node').forEach((node) =>
      ScrollTrigger.create({ trigger: node, start: 'top 60%', toggleClass: 'is-on' })
    );
  });

  return (
    <section ref={root} id="expertise" className="relative bg-[#070707] text-white py-24 sm:py-36">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-10 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
          <p data-reveal className="font-mono text-[11px] tracking-[0.3em] text-[#FFDE00] mb-4">SCENE 07 — THE PIPELINE</p>
          <h2 className="font-display font-black uppercase tracking-tighter leading-[0.9] text-4xl sm:text-6xl">
            <span className="line-mask"><span data-reveal="line">From prompt</span></span>
            <span className="line-mask"><span data-reveal="line">to <span className="font-serif italic font-normal normal-case text-[#FFDE00]">publish</span>.</span></span>
          </h2>
          <p data-reveal className="mt-6 text-white/60 leading-relaxed max-w-md">{siteConfig.summary}</p>
        </div>

        <ol className="pipe relative lg:col-span-7 space-y-6 sm:space-y-10 pl-10 sm:pl-16">
          <span className="absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-px bg-white/10" aria-hidden="true" />
          <span className="pipe-fill absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-px bg-[#FFDE00] origin-top shadow-[0_0_10px_#FFDE00]" aria-hidden="true" />
          {siteConfig.skills.map((s, i) => (
            <li key={s.category} className="pipe-node group/node relative">
              <span
                className="absolute -left-10 sm:-left-16 top-1 w-6 h-6 sm:w-10 sm:h-10 grid place-items-center font-mono text-[10px] sm:text-xs border border-[#FFDE00]/30 bg-[#070707] transition-colors duration-300 group-[.is-on]/node:bg-[#FFDE00] group-[.is-on]/node:text-black group-[.is-on]/node:border-[#FFDE00]"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div data-reveal className="border border-white/10 bg-white/[0.02] hover:border-[#FFDE00]/50 transition-colors p-5 sm:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display font-bold uppercase text-lg sm:text-2xl tracking-tight">{s.category}</h3>
                  <span className="hidden sm:inline font-mono text-[10px] text-white/30">NODE {String(i + 1).padStart(2, '0')}</span>
                </div>
                <p className="mt-2 text-sm text-white/55 leading-relaxed">{s.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((t) => <li key={t} className="font-mono text-[10px] sm:text-[11px] tracking-wider px-2.5 py-1 bg-white/5 border border-white/10">{t}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
