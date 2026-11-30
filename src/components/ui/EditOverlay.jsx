import React, { useEffect, useRef } from 'react';
import { toTimecode } from '../../lib/motion';

/** Fixed film grain + vignette + a scroll "playhead" with running timecode. */
export default function EditOverlay() {
  const barRef = useRef(null);
  const tcRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleY(${p})`;
      if (tcRef.current) {
        tcRef.current.textContent = toTimecode(p);
        // Fade the badge out once the footer is on screen so it never covers the copyright line
        const footer = document.querySelector('footer');
        tcRef.current.parentElement.style.opacity = footer && footer.getBoundingClientRect().top < window.innerHeight ? '0' : '1';
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <div className="fixed right-0 top-0 bottom-0 w-[3px] z-[55] bg-white/5 pointer-events-none" aria-hidden="true">
        <div ref={barRef} className="h-full w-full origin-top bg-[#FFDE00] shadow-[0_0_12px_#FFDE00]" style={{ transform: 'scaleY(0)' }} />
      </div>
      <div className="fixed left-4 bottom-4 z-[55] pointer-events-none hidden sm:flex items-center gap-2 transition-opacity duration-300 font-mono text-[10px] tracking-widest text-white/60 bg-black/50 backdrop-blur px-2.5 py-1.5 border border-white/10" aria-hidden="true">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 rec-dot" />
        <span>TC</span>
        <span ref={tcRef} className="text-[#FFDE00] tabular-nums">00:00:00:00</span>
      </div>
    </>
  );
}
