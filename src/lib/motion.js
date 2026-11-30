import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Shared scroll reveals inside `scopeRef`. Mark elements with:
 *  data-reveal        → fade + rise
 *  data-reveal="line" → text slides up from a .line-mask parent
 *  data-reveal="cut"  → media wipes open like an edit cut
 * `extra(gsap)` runs in the same context for section-specific timelines.
 */
export function useReveal(scopeRef, extra, deps = []) {
  useLayoutEffect(() => {
    if (!scopeRef.current) return;
    const ctx = gsap.context(() => {
      if (reducedMotion()) return;
      const batch = (sel, from, to) =>
        gsap.utils.toArray(sel).forEach((el) =>
          gsap.fromTo(el, from, { ...to, scrollTrigger: { trigger: el, start: 'top 88%' } })
        );
      batch('[data-reveal=""],[data-reveal="up"]', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out' });
      batch('[data-reveal="line"]', { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: 'expo.out' });
      batch('[data-reveal="cut"]', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'expo.inOut' });
      extra?.(gsap);
    }, scopeRef);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Scroll-progress → SMPTE-style timecode (HH:MM:SS:FF at 24fps over a 3 min "runtime"). */
export function toTimecode(progress, runtimeSec = 180) {
  const total = Math.floor(progress * runtimeSec * 24);
  const f = total % 24, s = Math.floor(total / 24) % 60, m = Math.floor(total / 1440) % 60;
  const p = (n) => String(n).padStart(2, '0');
  return `00:${p(m)}:${p(s)}:${p(f)}`;
}
