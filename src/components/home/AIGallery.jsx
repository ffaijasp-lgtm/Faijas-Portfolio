import React, { useRef } from 'react';
import { photos } from '../../js/data/photo';
import { useReveal } from '../../lib/motion';
import DomeGallery from '../ui/DomeGallery';

/** AI-generated stills on a draggable 3D dome (React Bits DomeGallery). Images come from photo.js. */
export default function AIGallery() {
  const root = useRef(null);
  useReveal(root, (gsap) => {
    gsap.from('.dome-wrap', { scale: 0.85, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.dome-wrap', start: 'top 80%' } });
  });

  if (!photos.length) return null;

  return (
    <section ref={root} id="gallery" className="relative bg-[#070707] text-white pt-24 sm:pt-36 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p data-reveal className="font-mono text-[11px] tracking-[0.3em] text-[#FFDE00] mb-4">SCENE 05 — AI GALLERY</p>
          <h2 className="font-display font-black uppercase tracking-tighter leading-[0.9] text-4xl sm:text-6xl">
            <span className="line-mask"><span data-reveal="line">Generated,</span></span>
            <span className="line-mask"><span data-reveal="line">not <span className="font-serif italic font-normal normal-case text-[#FFDE00]">stock</span>.</span></span>
          </h2>
        </div>
        <p data-reveal className="font-mono text-[10px] tracking-widest text-white/40 md:text-right">
          {photos.length} FRAMES · DRAG TO ORBIT<br />CLICK A FRAME TO ENLARGE
        </p>
      </div>

      {/* Shorter on phones so there is room above/below to scroll past the drag area */}
      <div className="dome-wrap relative h-[75svh] sm:h-[90svh] mt-6" data-cursor="drag">
        <DomeGallery
          images={photos}
          fit={0.6}
          minRadius={420}
          overlayBlurColor="#070707"
          imageBorderRadius="6px"
          openedImageBorderRadius="8px"
          openedImageWidth="min(420px, 80vw)"
          openedImageHeight="min(420px, 80vw)"
          grayscale={false}
        />
      </div>
    </section>
  );
}
