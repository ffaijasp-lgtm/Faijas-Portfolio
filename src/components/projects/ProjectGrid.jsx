import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ProjectCard from './ProjectCard';
import { reducedMotion } from '../../lib/motion';

export default function ProjectGrid({ projects, onOpenVideo }) {
  const grid = useRef(null);
  const [activePreviewId, setActivePreviewId] = useState(null);

  // Quick "cut" wipe whenever the filter changes
  useLayoutEffect(() => {
    if (reducedMotion() || !grid.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.project-item', { clipPath: 'inset(0 0 100% 0)', y: 30 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.8, stagger: 0.06, ease: 'expo.out' });
    }, grid);
    return () => ctx.revert();
  }, [projects]);

  if (projects.length === 0) {
    return <p className="py-24 text-center font-mono text-sm text-white/40">NO CLIPS IN THIS BIN YET.</p>;
  }

  return (
    <div ref={grid} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12 items-start">
      {projects.map((p, i) => (
        <ProjectCard
          key={p.id}
          project={p}
          index={i}
          onOpenVideo={onOpenVideo}
          enableYouTubePreview
          isPreviewActive={activePreviewId === p.id}
          onPreviewStart={() => setActivePreviewId(p.id)}
          onPreviewEnd={() => setActivePreviewId((cur) => (cur === p.id ? null : cur))}
          className={i % 3 === 1 ? 'xl:mt-16' : ''}
        />
      ))}
    </div>
  );
}
