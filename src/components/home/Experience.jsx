import React, { useRef } from 'react';
import { siteConfig } from '../../js/data/site';
import { useReveal } from '../../lib/motion';

/** Experience + education laid out as an end-credits roll. */
export default function Experience() {
  const root = useRef(null);
  useReveal(root, (gsap) => {
    gsap.utils.toArray('.credit-row').forEach((row) =>
      gsap.from(row, { y: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 90%' } })
    );
  });

  const Row = ({ left, title, sub, children }) => (
    <div className="credit-row grid md:grid-cols-[1fr_auto_1fr] gap-2 md:gap-10 items-baseline py-6 sm:py-8 border-b border-white/[0.06]">
      <div className="md:text-right font-mono text-[11px] tracking-[0.25em] uppercase text-white/40">{left}</div>
      <span className="hidden md:block w-1.5 h-1.5 bg-[#FFDE00] self-center" aria-hidden="true" />
      <div>
        <h3 className="font-display font-bold uppercase text-lg sm:text-2xl tracking-tight">{title}</h3>
        <p className="mt-1 text-sm text-[#FFDE00]">{sub}</p>
        {children}
      </div>
    </div>
  );

  return (
    <section ref={root} id="experience" className="relative bg-[#070707] text-white py-24 sm:py-36">
      <div className="max-w-5xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-14 sm:mb-20">
          <p data-reveal className="font-mono text-[11px] tracking-[0.3em] text-[#FFDE00] mb-4">SCENE 09 — CREDITS</p>
          <h2 className="font-display font-black uppercase tracking-tighter leading-[0.9] text-4xl sm:text-6xl">
            <span className="line-mask"><span data-reveal="line">Starring <span className="font-serif italic font-normal normal-case text-[#FFDE00]">in</span></span></span>
          </h2>
        </div>

        {siteConfig.experience.map((e) => (
          <Row key={e.role + e.company} left={e.period} title={e.role} sub={`${e.company} · ${e.location}`}>
            <ul className="mt-4 space-y-2 text-sm text-white/55 leading-relaxed">
              {e.highlights.map((h) => <li key={h} className="pl-4 relative before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-px before:bg-white/30">{h}</li>)}
            </ul>
          </Row>
        ))}

        <p data-reveal className="text-center font-mono text-[11px] tracking-[0.3em] text-white/40 mt-16 mb-4">— TRAINING —</p>
        {siteConfig.education.map((ed) => (
          <Row key={ed.degree} left={ed.year} title={ed.degree} sub={`${ed.institution} · ${ed.location}`} />
        ))}
      </div>
    </section>
  );
}
