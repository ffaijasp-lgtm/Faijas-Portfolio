import React, { useRef } from 'react';
import { Play, ArrowDownRight } from 'lucide-react';
import { siteConfig } from '../../js/data/site';
import { useReveal } from '../../lib/motion';
import MagneticButton from '../ui/MagneticButton';

export default function Hero({ onOpenVideo }) {
  const root = useRef(null);
  const [first, ...rest] = siteConfig.name.split(' ');

  useReveal(root, (gsap) => {
    gsap.timeline({ delay: sessionStorage.getItem('slate-seen') ? 0.2 : 0 })
      .from('.hero-media', { scale: 1.25, filter: 'brightness(0)', duration: 2, ease: 'expo.out' })
      .from('.hero-char', { yPercent: 120, rotate: 6, stagger: 0.035, duration: 1.1, ease: 'expo.out' }, 0.3)
      .from('.hero-fade', { opacity: 0, y: 20, stagger: 0.1, duration: 0.8 }, 0.9);
    gsap.to('.hero-media', { yPercent: 18, scale: 1.08, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-title', { yPercent: -30, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
  });

  const chars = (word) => [...word].map((c, i) => <span key={i} className="hero-char inline-block">{c}</span>);
  const reel = siteConfig.heroVideo;

  return (
    <section ref={root} id="top" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black text-white">
      <div className="hero-media pointer-events-none absolute inset-0 overflow-hidden opacity-60 will-change-transform" aria-hidden="true">
        <img src={`https://i.ytimg.com/vi/${reel.youtubeId}/hqdefault.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <iframe
          title="Background showreel"
          tabIndex={-1}
          src={`https://www.youtube-nocookie.com/embed/${reel.youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${reel.youtubeId}&playsinline=1&disablekb=1&rel=0`}
          allow="autoplay; encrypted-media"
          className="absolute left-1/2 top-1/2 h-full w-full min-h-[56.25vw] min-w-[max(177.78svh,996px)] -translate-x-1/2 -translate-y-1/2 border-0"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-black/30 to-black/60" />

      {/* Viewfinder corners */}
      <div className="pointer-events-none absolute inset-4 sm:inset-8 top-20 sm:top-24" aria-hidden="true">
        {['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map((c) => (
          <span key={c} className={`absolute w-6 h-6 sm:w-10 sm:h-10 border-white/50 ${c}`} />
        ))}
        <div className="hero-fade absolute top-3 left-4 sm:left-6 flex items-center gap-2 font-mono text-[10px] tracking-widest">
          <span className="w-2 h-2 rounded-full bg-red-500 rec-dot" /> REC · 4K · 24FPS
        </div>
        <div className="hero-fade absolute top-3 right-4 sm:right-6 font-mono text-[10px] tracking-widest text-white/60">{siteConfig.location.toUpperCase()}</div>
      </div>

      <div className="relative z-10 h-full max-w-[1600px] mx-auto px-5 sm:px-10 flex flex-col justify-end pb-14 sm:pb-20">
        <p className="hero-fade font-mono text-[11px] sm:text-xs tracking-[0.3em] text-[#FFDE00] mb-4">{siteConfig.role.toUpperCase()}</p>
        <h1
          aria-label={`${siteConfig.name} — ${siteConfig.role}`}
          className="hero-title font-display font-black uppercase leading-[0.85] tracking-tighter text-[18vw] sm:text-[15vw] lg:text-[12.5vw]"
        >
          <span className="sr-only">{siteConfig.name} — {siteConfig.role}</span>
          <span className="block overflow-hidden" aria-hidden="true">{chars(first)}</span>
          <span className="block overflow-hidden" aria-hidden="true">
            {chars(rest.join(' '))}
            <span className="hero-char inline-block font-serif italic font-normal normal-case text-[#FFDE00] tracking-normal ml-[0.08em]">.</span>
          </span>
        </h1>
        <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <p className="hero-fade max-w-md text-sm sm:text-base text-white/70 leading-relaxed">
            I make <em className="font-serif text-lg sm:text-xl text-white">scroll-stopping</em> AI videos and campaign content that grow brands on Instagram &amp; Facebook.
          </p>
          <div className="hero-fade flex items-center gap-3">
            <MagneticButton as="div" strength={0.3}>
              <button onClick={() => onOpenVideo?.(reel)} data-cursor="play" className="group flex items-center gap-3 bg-[#FFDE00] text-black pl-2 pr-5 py-2 font-mono text-xs font-bold tracking-widest">
                <span className="w-9 h-9 bg-black text-[#FFDE00] grid place-items-center transition-transform group-hover:scale-90"><Play className="w-4 h-4 fill-current" /></span>
                PLAY SHOWREEL
              </button>
            </MagneticButton>
            <a href="#work" className="flex items-center gap-2 border border-white/30 hover:border-[#FFDE00] hover:text-[#FFDE00] px-4 py-[18px] font-mono text-xs tracking-widest transition-colors">
              WORK <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
