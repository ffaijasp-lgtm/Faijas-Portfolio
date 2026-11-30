import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { siteConfig } from '../../js/data/site';
import { reducedMotion } from '../../lib/motion';

/** Clapperboard slate shown once per browser session. Click to skip. */
export default function Preloader() {
  const [show, setShow] = useState(() => typeof window !== 'undefined' && !sessionStorage.getItem('slate-seen') && !reducedMotion());
  const root = useRef(null);
  const tl = useRef(null);

  useLayoutEffect(() => {
    if (!show) return;
    sessionStorage.setItem('slate-seen', '1');
    document.body.style.overflow = 'hidden';
    const ctx = gsap.context(() => {
      tl.current = gsap.timeline({ onComplete: () => setShow(false) })
        .from('.slate-board', { y: 60, opacity: 0, duration: 0.6, ease: 'expo.out' })
        .from('.slate-row', { opacity: 0, x: -20, stagger: 0.08, duration: 0.4 }, '-=0.3')
        .fromTo('.slate-arm', { rotate: -28 }, { rotate: 0, duration: 0.22, ease: 'power4.in' }, '+=0.25')
        .to('.slate-flash', { opacity: 1, duration: 0.05 })
        .to('.slate-flash', { opacity: 0, duration: 0.25 })
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut' }, '+=0.1');
    }, root);
    return () => { ctx.revert(); document.body.style.overflow = ''; };
  }, [show]);

  if (!show) return null;
  const date = new Date().toLocaleDateString('en-GB').replaceAll('/', '.');

  return (
    <div ref={root} onClick={() => tl.current?.progress(1)} className="fixed inset-0 z-[100] bg-[#070707] flex items-center justify-center p-6 cursor-pointer" style={{ clipPath: 'inset(0 0 0% 0)' }}>
      <div className="slate-flash absolute inset-0 bg-[#FFDE00] opacity-0 pointer-events-none" />
      <div className="slate-board w-full max-w-md font-mono text-white">
        <div className="slate-arm origin-bottom-left h-10 mb-1 border-2 border-white bg-[repeating-linear-gradient(120deg,#fff_0_18px,#070707_18px_36px)]" />
        <div className="h-10 border-2 border-white bg-[repeating-linear-gradient(60deg,#FFDE00_0_18px,#070707_18px_36px)]" />
        <div className="border-2 border-t-0 border-white divide-y-2 divide-white">
          <div className="slate-row grid grid-cols-3 divide-x-2 divide-white text-center">
            {[['ROLL', 'A01'], ['SCENE', '001'], ['TAKE', '01']].map(([k, v]) => (
              <div key={k} className="py-3"><div className="text-[10px] text-white/50">{k}</div><div className="text-2xl font-bold">{v}</div></div>
            ))}
          </div>
          <div className="slate-row px-4 py-3"><div className="text-[10px] text-white/50">DIRECTOR</div><div className="font-display font-black text-xl uppercase text-[#FFDE00]">{siteConfig.name}</div></div>
          <div className="slate-row px-4 py-3 flex justify-between text-xs"><span>{siteConfig.role}</span><span className="text-white/50">{date}</span></div>
        </div>
        <p className="slate-row mt-4 text-center text-[10px] tracking-[0.3em] text-white/40">CLICK TO SKIP</p>
      </div>
    </div>
  );
}
