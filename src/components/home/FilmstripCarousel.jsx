import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { Maximize2 } from 'lucide-react';
import { filmstripVideos } from '../../js/data/filmstrip';
import { reducedMotion } from '../../lib/motion';

/** Cells start as a film negative and "develop" to full colour near the centre of the viewport. */
function develop(cells) {
  const mid = window.innerWidth / 2;
  cells.forEach((cell) => {
    const r = cell.getBoundingClientRect();
    const d = Math.min(1, Math.abs(r.left + r.width / 2 - mid) / (window.innerWidth * 0.55));
    const neg = Math.max(0, d * 1.4 - 0.25); // 0 = developed, 1 = negative
    cell.style.setProperty('--neg', neg.toFixed(3));
  });
}

export default function FilmstripCarousel({ onOpenVideo }) {
  const section = useRef(null);
  const track = useRef(null);

  useLayoutEffect(() => {
    const cells = gsap.utils.toArray('.film-cell', section.current);
    const mm = gsap.matchMedia(section);
    mm.add('(min-width: 768px)', () => {
      if (reducedMotion()) return;
      const dist = () => track.current.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current, start: 'top top', end: () => `+=${dist()}`,
          pin: true, scrub: 0.8, invalidateOnRefresh: true,
          onUpdate: () => develop(cells),
        },
      });
      develop(cells);
    });
    return () => mm.revert();
  }, []);

  // Mobile: native swipe, develop on horizontal scroll
  useEffect(() => {
    const el = track.current;
    const cells = [...el.querySelectorAll('.film-cell')];
    const onScroll = () => develop(cells);
    el.addEventListener('scroll', onScroll, { passive: true });
    develop(cells);
    // Only decode videos that are on screen
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      const v = e.target; e.isIntersecting ? v.play().catch(() => {}) : v.pause();
    }), { threshold: 0.2 });
    el.querySelectorAll('video').forEach((v) => io.observe(v));
    return () => { el.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  return (
    <section ref={section} id="reel" className="relative bg-[#070707] text-white overflow-hidden md:h-screen flex flex-col justify-center py-16 md:py-0">
      <div className="max-w-[1600px] w-full mx-auto px-5 sm:px-10 mb-8 md:mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] tracking-[0.3em] text-[#FFDE00] mb-3">SCENE 03 — THE REEL</p>
          <h2 className="font-display font-black uppercase text-4xl sm:text-6xl tracking-tighter leading-none">
            Fresh off the <span className="font-serif italic font-normal normal-case text-[#FFDE00]">timeline</span>
          </h2>
        </div>
        <p className="hidden md:block font-mono text-[10px] tracking-widest text-white/40 text-right">
          {filmstripVideos.length} CELLS · SCROLL TO DEVELOP<br />CLICK A FRAME TO EXPAND ↗
        </p>
      </div>

      <div className="relative">
        <div className="sprockets" />
        <div
          ref={track}
          className="flex gap-3 sm:gap-4 px-5 sm:px-10 py-3 bg-[#0d0d0d] overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none will-change-transform"
        >
          {filmstripVideos.map((film) => (
            <button
              key={film.id}
              onClick={() => onOpenVideo?.({ title: film.title, src: film.fullSrc || film.src, category: 'Reel', description: film.frameCode })}
              data-cursor="open"
              className="film-cell group relative shrink-0 snap-center w-[78vw] sm:w-[52vw] md:w-[38vw] lg:w-[30vw] aspect-[4/3] overflow-hidden bg-black border border-white/10 text-left"
              style={{ '--neg': 1 }}
            >
              <video
                src={film.src} poster={film.poster} muted loop playsInline preload="none"
                className="absolute inset-0 w-full h-full object-cover transition-[filter] duration-300 group-hover:!filter-none"
                style={{ filter: 'invert(var(--neg)) sepia(calc(var(--neg) * .6)) hue-rotate(calc(var(--neg) * 160deg)) saturate(calc(1 - var(--neg) * .5))' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <span className="absolute top-3 left-3 font-mono text-[10px] font-bold px-2 py-0.5 bg-black/70 border border-[#FFDE00]/60 text-[#FFDE00]">{film.frameCode}</span>
              <span className="absolute top-3 right-3 w-8 h-8 grid place-items-center bg-[#FFDE00] text-black opacity-0 group-hover:opacity-100 transition-opacity"><Maximize2 className="w-4 h-4" /></span>
              <span className="absolute bottom-3 left-3 right-3 font-display font-bold uppercase text-xs sm:text-sm truncate">{film.title}</span>
            </button>
          ))}
          <div className="shrink-0 w-[10vw]" aria-hidden="true" />
        </div>
        <div className="sprockets" />
      </div>
    </section>
  );
}
