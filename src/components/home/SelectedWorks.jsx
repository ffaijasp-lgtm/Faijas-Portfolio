import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { featuredProjects, projects } from '../../js/data/project';
import { useReveal } from '../../lib/motion';
import ProjectCard from '../projects/ProjectCard';

/** Home "Selected Work": only featured projects (capped in project.js), rest live on /projects. */
export default function SelectedWorks({ onOpenVideo }) {
  const root = useRef(null);
  const [activePreviewId, setActivePreviewId] = useState(null);
  useReveal(root);

  return (
    <section ref={root} id="work" className="relative bg-[#070707] text-white py-24 sm:py-36">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-10">
        <header className="grid lg:grid-cols-12 gap-6 mb-14 sm:mb-20 items-end">
          <div className="lg:col-span-8">
            <p data-reveal className="font-mono text-[11px] tracking-[0.3em] text-[#FFDE00] mb-4">SCENE 04 — SELECTED WORK</p>
            <h2 className="font-display font-black uppercase tracking-tighter leading-[0.9] text-5xl sm:text-7xl lg:text-8xl">
              <span className="line-mask"><span data-reveal="line">The</span></span>
              <span className="line-mask"><span data-reveal="line"><span className="font-serif italic font-normal normal-case text-[#FFDE00]">dailies</span>.</span></span>
            </h2>
          </div>
          <p data-reveal className="lg:col-span-4 text-white/60 leading-relaxed">
            A few cuts I'm proud of — AI-generated visuals, paced and finished for the feed. Hover to preview, click to play.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-14 items-start">
          {featuredProjects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              onOpenVideo={onOpenVideo}
              enableYouTubePreview
              isPreviewActive={activePreviewId === p.id}
              onPreviewStart={() => setActivePreviewId(p.id)}
              onPreviewEnd={() => setActivePreviewId((cur) => (cur === p.id ? null : cur))}
              className={i % 2 === 1 ? 'sm:mt-24' : ''}
            />
          ))}
        </div>

        <div data-reveal className="mt-20 flex justify-center">
          <Link to="/projects" data-cursor="view" className="group relative inline-flex items-center gap-4 border border-white/20 hover:border-[#FFDE00] px-8 py-5 overflow-hidden">
            <span className="absolute inset-0 bg-[#FFDE00] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]" />
            <span className="relative font-mono text-xs tracking-widest group-hover:text-black transition-colors">VIEW ALL {projects.length} PROJECTS</span>
            <ArrowUpRight className="relative w-5 h-5 group-hover:text-black group-hover:rotate-45 transition-all" />
          </Link>
        </div>
      </div>
    </section>
  );
}
