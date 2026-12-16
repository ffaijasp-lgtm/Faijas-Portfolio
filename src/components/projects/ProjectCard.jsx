import React, { useEffect, useRef, useState } from 'react';
import { Play, ArrowUpRight } from 'lucide-react';

const canHoverPreview = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** "Dailies" card — shared by the home grid and /projects. */
export default function ProjectCard({
  project,
  index = 0,
  onOpenVideo,
  enableYouTubePreview = false,
  isPreviewActive = false,
  onPreviewStart,
  onPreviewEnd,
  className = '',
}) {
  const vid = useRef(null);
  const readyTimer = useRef(null);
  const [iframeReady, setIframeReady] = useState(false);

  const playable = Boolean(project.youtubeId || project.previewVideo);
  const isVertical = project.aspectRatio === '9:16';

  const thumbSrc =
    project.thumbnail ||
    (project.youtubeId ? `https://img.youtube.com/vi/${project.youtubeId}/maxresdefault.jpg` : null);

  const frameAspectClass = isVertical
    ? 'aspect-[9/16]'
    : project.aspectRatio === '16:9'
      ? 'aspect-video'
      : 'aspect-[4/5] sm:aspect-[16/11]';

  useEffect(() => {
    if (!isPreviewActive) {
      clearTimeout(readyTimer.current);
      setIframeReady(false);
    }
    return () => clearTimeout(readyTimer.current);
  }, [isPreviewActive]);

  const handleMouseEnter = () => {
    vid.current?.play().catch(() => {});
    if (enableYouTubePreview && project.youtubeId && canHoverPreview()) {
      onPreviewStart?.();
    }
  };

  const handleMouseLeave = () => {
    if (vid.current) {
      vid.current.pause();
      vid.current.currentTime = 0;
    }
    if (enableYouTubePreview) {
      clearTimeout(readyTimer.current);
      setIframeReady(false);
      onPreviewEnd?.();
    }
  };

  const open = () => {
    if (playable) onOpenVideo?.({ ...project, src: project.previewVideo });
    else if (project.projectUrl) window.open(project.projectUrl, '_blank', 'noopener');
  };

  return (
    <article className={`project-item group relative ${isVertical ? 'w-full max-w-[380px] mx-auto' : ''} ${className}`}>
      <button
        onClick={open}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        data-cursor={playable ? 'play' : 'view'}
        className="block w-full text-left"
        aria-label={`${playable ? 'Play' : 'View'} ${project.title}`}
      >
        <div
          data-reveal="cut"
          className={`relative ${frameAspectClass} overflow-hidden bg-black placeholder-frame border border-white/10 group-hover:border-[#FFDE00]/60 group-hover:shadow-[0_0_30px_rgba(255,222,0,0.12)] transition-[border-color,box-shadow] duration-500`}
        >
          {thumbSrc && (
            <img
              src={thumbSrc}
              alt={`${project.title} — ${project.category} video thumbnail`}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                const img = e.currentTarget;
                if (project.youtubeId && !img.dataset.fallback) {
                  img.dataset.fallback = '1';
                  img.src = `https://img.youtube.com/vi/${project.youtubeId}/hqdefault.jpg`;
                } else {
                  img.style.display = 'none';
                }
              }}
              className="absolute inset-0 z-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
            />
          )}

          {project.previewVideo && (
            <video
              ref={vid}
              src={project.previewVideo}
              muted
              loop
              playsInline
              preload="none"
              className="absolute inset-0 z-[1] w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
          )}

          {enableYouTubePreview && isPreviewActive && project.youtubeId && (
            <div
              className={`pointer-events-none absolute inset-0 z-[1] overflow-hidden transition-opacity duration-500 ${
                iframeReady ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${project.youtubeId}&playsinline=1&modestbranding=1&rel=0`}
                title={`${project.title} preview`}
                tabIndex={-1}
                aria-hidden="true"
                allow="autoplay; encrypted-media; picture-in-picture"
                onLoad={() => {
                  clearTimeout(readyTimer.current);
                  readyTimer.current = setTimeout(() => setIframeReady(true), 250);
                }}
                className="pointer-events-none absolute -inset-[12%] w-[124%] h-[124%] border-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
              />
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

          {/* Viewfinder HUD */}
          <div className="pointer-events-none absolute top-3 left-3 right-3 z-20 flex justify-between font-mono text-[10px] tracking-widest">
            <span className="flex items-center gap-1.5 bg-black/60 px-2 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 opacity-0 group-hover:opacity-100 rec-dot" />
              CLIP {String(index + 1).padStart(3, '0')}
            </span>
            <span className="bg-black/60 px-2 py-1 text-white/70">{project.year}</span>
          </div>
          <span className="pointer-events-none absolute inset-0 z-20 m-auto w-16 h-16 grid place-items-center bg-[#FFDE00] text-black scale-0 group-hover:scale-100 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]">
            {playable ? <Play className="w-6 h-6 fill-current" /> : <ArrowUpRight className="w-6 h-6" />}
          </span>
        </div>

        <div className="pt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display font-bold uppercase text-base sm:text-lg leading-tight tracking-tight group-hover:text-[#FFDE00] transition-colors">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-white/50 line-clamp-2">{project.description}</p>
          </div>
          <span className="shrink-0 font-mono text-[10px] tracking-widest border border-white/20 px-2 py-1 text-white/70">
            {project.category}
          </span>
        </div>
      </button>
    </article>
  );
}
