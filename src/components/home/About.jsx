import React, { useRef } from 'react';
import { siteConfig } from '../../js/data/site';
import portraitImg from '../../assets/images/me.png';
import { useReveal } from '../../lib/motion';

export default function About() {
  const root = useRef(null);

  useReveal(root, (gsap) => {
    gsap.to('.about-img', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.about-gate', start: 'top bottom', end: 'bottom top', scrub: true } });
    // Word-by-word light-up of the statement
    gsap.fromTo('.about-word', { opacity: 0.15 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.about-statement', start: 'top 75%', end: 'bottom 45%', scrub: true } });
  });

  const statement = 'I blend generative AI with real marketing sense: ideas that look cinematic, cut fast, and actually move numbers for brands.';

  return (
    <section ref={root} id="about" className="relative bg-[#0a0a0a] text-white py-24 sm:py-36 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Film-gate portrait */}
        <div className="lg:col-span-5 about-gate">
          <div data-reveal="cut" className="relative bg-[#111] p-3 sm:p-4 border border-white/10">
            <div className="flex justify-between font-mono text-[10px] text-white/40 mb-2"><span>KODAK 5219</span><span className="text-[#FFDE00]">▶ 24</span></div>
            <div className="relative aspect-[4/5] overflow-hidden bg-black">
              <img src={portraitImg} alt={`Portrait of ${siteConfig.name}`} loading="lazy" className="about-img absolute inset-x-0 -top-[6%] w-full h-[118%] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="font-display font-black uppercase text-xl">{siteConfig.name}</div>
                <div className="font-mono text-[10px] text-[#FFDE00] tracking-widest mt-1">{siteConfig.location.toUpperCase()}</div>
              </div>
            </div>
            <div className="flex justify-between font-mono text-[10px] text-white/40 mt-2"><span>SAFETY FILM</span><span>FRM 0007</span></div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p data-reveal className="font-mono text-[11px] tracking-[0.3em] text-[#FFDE00] mb-6">SCENE 08 — BEHIND THE CAMERA</p>
          <h2 className="about-statement font-display font-bold text-2xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight">
            {statement.split(' ').map((w, i) => <span key={i} className="about-word">{w} </span>)}
          </h2>
          <p data-reveal className="mt-8 text-white/60 leading-relaxed max-w-2xl">{siteConfig.summary}</p>

          <dl data-reveal className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {[
              ['Based in', siteConfig.location],
              ['Status', 'Open to work'],
              ...siteConfig.languages.map((l) => [l.language, l.proficiency]),
              ['Specialty', 'AI Creator'],
              ['Focus', 'Digital Marketer'],
            ].map(([k, v]) => (
              <div key={k} className="bg-[#0a0a0a] p-4">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-white/40">{k}</dt>
                <dd className="mt-1 text-sm font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
