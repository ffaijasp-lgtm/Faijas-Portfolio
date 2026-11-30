import React, { useRef } from 'react';
import { Play, ArrowUpRight } from 'lucide-react';

/** "Dailies" card — shared by the home grid and /projects. Hover plays previewVideo if set. */
export default function ProjectCard({ project, index = 0, onOpenVideo, className = '' }) {
  const vid = useRef(null);
  const playable = Boolean(project.youtubeId || project.previewVideo);
  const thumbSrc =
    project.thumbnail ||
    (project.youtubeId ? `https://i.ytimg.com/vi/${project.youtubeId}/maxresdefault.jpg` : null);
  const open = () => {
    if (playable) onOpenVideo?.({ ...project, src: project.previewVideo });
    else if (project.projectUrl) window.open(project.projectUrl, '_blank', 'noopener');
  };

  return (
    <article className={`project-item group relative ${className}`}>
      <button
        onClick={open}
        onMouseEnter={() => vid.current?.play().catch(() => {})}
        onMouseLeave={() => { if (vid.current) { vid.current.pause(); vid.current.currentTime = 0; } }}
        data-cursor={playable ? 'play' : 'view'}
        className="block w-full text-left"
        aria-label={`${playable ? 'Play' : 'View'} ${project.title}`}
      >
        <div data-reveal="cut" className="relative aspect-[4/5] sm:aspect-[16/11] overflow-hidden bg-black placeholder-frame">
          {thumbSrc && (
            <img
              src={thumbSrc}
              alt=""
              loading="lazy"
              onError={(e) => {
                const img = e.currentTarget;
                if (project.youtubeId && !img.dataset.fallback) {
                  img.dataset.fallback = '1';
                  img.src = `https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`;
                } else {
                  img.style.display = 'none';
                }
              }}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
            />
          )}
          {project.previewVideo && (
            <video ref={vid} src={project.previewVideo} muted loop playsInline preload="none"
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

          {/* Viewfinder HUD */}
          <div className="absolute top-3 left-3 right-3 flex justify-between font-mono text-[10px] tracking-widest">
            <span className="flex items-center gap-1.5 bg-black/60 px-2 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 opacity-0 group-hover:opacity-100 rec-dot" />
              CLIP {String(index + 1).padStart(3, '0')}
            </span>
            <span className="bg-black/60 px-2 py-1 text-white/70">{project.year}</span>
          </div>
          <span className="absolute inset-0 m-auto w-16 h-16 grid place-items-center bg-[#FFDE00] text-black scale-0 group-hover:scale-100 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]">
            {playable ? <Play className="w-6 h-6 fill-current" /> : <ArrowUpRight className="w-6 h-6" />}
          </span>
        </div>

        <div className="pt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display font-bold uppercase text-base sm:text-lg leading-tight tracking-tight group-hover:text-[#FFDE00] transition-colors">{project.title}</h3>
            <p className="mt-1 text-sm text-white/50 line-clamp-2">{project.description}</p>
          </div>
          <span className="shrink-0 font-mono text-[10px] tracking-widest border border-white/20 px-2 py-1 text-white/70">{project.category}</span>
        </div>
      </button>
    </article>
  );
}
