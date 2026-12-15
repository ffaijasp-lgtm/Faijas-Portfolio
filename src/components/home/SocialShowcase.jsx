import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Instagram, Facebook, Heart, MessageCircle, Send, Eye, TrendingUp } from 'lucide-react';
import { featuredSocials } from '../../js/data/socials';
import { useReveal, reducedMotion } from '../../lib/motion';

const DESKTOP_QUERY = '(min-width: 768px)';
const YT_API_SRC = 'https://www.youtube.com/iframe_api';

let ytApiPromise = null;

/** Lazily loads the YouTube IFrame Player API once and resolves with window.YT. */
function loadYouTubeAPI() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      resolve(window.YT || null);
    };

    if (!document.querySelector(`script[src="${YT_API_SRC}"]`)) {
      const tag = document.createElement('script');
      tag.src = YT_API_SRC;
      tag.async = true;
      tag.onerror = () => resolve(null);
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

/** Builds the YouTube embed URL with muted autoplay, loop, minimal UI, and JS API enabled. */
function buildYoutubeEmbedUrl(videoId) {
  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    loop: '1',
    playlist: videoId,
    controls: '0',
    playsinline: '1',
    modestbranding: '1',
    rel: '0',
    iv_load_policy: '3',
    disablekb: '1',
    enablejsapi: '1',
  });
  if (typeof window !== 'undefined' && window.location?.origin) {
    params.set('origin', window.location.origin);
  }
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : true
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mql = window.matchMedia(query);
    const update = (e) => setMatches(e.matches);
    setMatches(mql.matches);
    if (mql.addEventListener) {
      mql.addEventListener('change', update);
      return () => mql.removeEventListener('change', update);
    }
    mql.addListener(update);
    return () => mql.removeListener(update);
  }, [query]);

  return matches;
}

const fmt = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : String(Math.round(n)));
const pct = (g) => Math.round(((g.after - g.before) / g.before) * 100);
const PLATFORM = {
  instagram: { Icon: Instagram, name: 'Instagram', tint: 'from-[#feda75] via-[#d62976] to-[#4f5bd5]' },
  facebook: { Icon: Facebook, name: 'Facebook', tint: 'from-[#1877F2] to-[#0b4fb3]' },
};

/** Counts every [data-count] inside `scope` from 0 up to its value. */
function countUp(scope) {
  if (!scope) return;
  scope.querySelectorAll('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    if (reducedMotion()) { el.textContent = fmt(end); return; }
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 1.6, ease: 'expo.out', onUpdate: () => (el.textContent = fmt(o.v)) });
  });
}

const isOnScreen = (el) => el && el.getBoundingClientRect().top < window.innerHeight * 0.85;

function Growth({ g }) {
  const path = 'M0,52 C40,50 60,44 90,36 S150,10 200,6';
  return (
    <div>
      <div className="flex items-end justify-between font-mono text-[10px] text-white/50 mb-1">
        <span>FOLLOWERS · {g.period.toUpperCase()}</span>
        <span className="text-[#FFDE00] text-xs font-bold">+{pct(g)}%</span>
      </div>
      <svg viewBox="0 0 200 60" className="w-full h-10 md:h-14 overflow-visible" aria-hidden="true">
        <defs><linearGradient id="gfill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#FFDE00" /><stop offset="1" stopColor="#FFDE00" stopOpacity="0" /></linearGradient></defs>
        <path d={`${path} L200,60 L0,60Z`} fill="url(#gfill)" opacity=".25" />
        <path className="growth-line" d={path} fill="none" stroke="#FFDE00" strokeWidth="2" pathLength="1" strokeDasharray="1" />
        <circle cx="200" cy="6" r="3.5" fill="#FFDE00" />
      </svg>
      <div className="flex justify-between font-mono text-[10px] text-white/50">
        <span data-count={g.before}>0</span>
        <span className="text-white" data-count={g.after}>0</span>
      </div>
    </div>
  );
}

/** Responsive YouTube embed that fills its container without black bars and pauses offscreen. */
function YouTubeEmbed({ videoId, aspect, poster, title, sectionRef }) {
  const iframeRef = useRef(null);
  const playerRef = useRef(null);
  const playerReadyRef = useRef(false);
  const isInViewRef = useRef(false);
  const hasPlayedRef = useRef(false);
  const fallbackTimerRef = useRef(null);
  const iframeId = useId().replace(/:/g, '');
  const [isReady, setIsReady] = useState(false);
  const [posterHidden, setPosterHidden] = useState(false);
  const [posterFallback, setPosterFallback] = useState(false);

  const embedUrl = buildYoutubeEmbedUrl(videoId);
  const posterSrc = posterHidden
    ? null
    : !posterFallback && poster
      ? poster
      : `https://img.youtube.com/vi/${videoId}/${posterFallback ? 'hqdefault' : 'maxresdefault'}.jpg`;

  useEffect(() => {
    setIsReady(false);
    setPosterHidden(false);
    setPosterFallback(false);
    hasPlayedRef.current = false;
  }, [videoId, poster]);

  useEffect(() => {
    let cancelled = false;
    playerReadyRef.current = false;

    const el = sectionRef?.current || iframeRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      isInViewRef.current = rect.height > 0 && visibleHeight / rect.height >= 0.15;
    }

    const scheduleFallbackReveal = () => {
      if (hasPlayedRef.current || !isInViewRef.current) return;
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = setTimeout(() => {
        if (!cancelled) setIsReady(true);
      }, 1800);
    };

    const syncPlayback = () => {
      const player = playerRef.current;
      if (!player || !playerReadyRef.current) {
        if (isInViewRef.current) scheduleFallbackReveal();
        return;
      }
      try {
        if (isInViewRef.current) {
          player.mute?.();
          player.playVideo?.();
          scheduleFallbackReveal();
        } else {
          clearTimeout(fallbackTimerRef.current);
          player.pauseVideo?.();
        }
      } catch {
        // Ignore transient YouTube API errors during teardown
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.15 }
    );
    if (el) io.observe(el);

    loadYouTubeAPI().then((YT) => {
      if (cancelled || !YT?.Player || !iframeRef.current) return;
      playerRef.current = new YT.Player(iframeRef.current, {
        events: {
          onReady: (event) => {
            if (cancelled) return;
            playerRef.current = event.target;
            playerReadyRef.current = true;
            event.target.mute?.();
            syncPlayback();
          },
          onStateChange: (event) => {
            if (cancelled) return;
            if (event.data === YT.PlayerState?.PLAYING) {
              hasPlayedRef.current = true;
              clearTimeout(fallbackTimerRef.current);
              fallbackTimerRef.current = setTimeout(() => {
                if (!cancelled) setIsReady(true);
              }, 120);
            } else if (event.data === YT.PlayerState?.ENDED && isInViewRef.current) {
              event.target.seekTo?.(0, true);
              event.target.playVideo?.();
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      clearTimeout(fallbackTimerRef.current);
      io.disconnect();
      playerReadyRef.current = false;
      try {
        playerRef.current?.destroy?.();
      } catch {
        // Ignore errors if iframe already unmounted
      }
      playerRef.current = null;
    };
  }, [videoId, sectionRef]);

  const coverStyle =
    aspect === '16:9'
      ? {
          width: 'max(100cqw, calc(100cqh * 16 / 9))',
          height: 'max(100cqh, calc(100cqw * 9 / 16))',
          transform: 'translate(-50%, -50%) scale(1.12)',
        }
      : {
          width: 'max(100cqw, calc(100cqh * 9 / 16))',
          height: 'max(100cqh, calc(100cqw * 16 / 9))',
          transform: 'translate(-50%, -50%) scale(1.12)',
        };

  return (
    <div className="absolute inset-0 overflow-hidden bg-black placeholder-frame" style={{ containerType: 'size' }}>
      {posterSrc && (
        <img
          src={posterSrc}
          alt=""
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth <= 120 && !posterFallback) {
              setPosterFallback(true);
            }
          }}
          onError={() => {
            if (!posterFallback) {
              setPosterFallback(true);
            } else {
              setPosterHidden(true);
            }
          }}
          className={`absolute inset-0 z-0 w-full h-full object-cover object-center ${
            posterFallback ? 'scale-[1.35]' : ''
          }`}
        />
      )}

      <div
        className={`pointer-events-none absolute inset-0 z-[1] overflow-hidden transition-opacity duration-500 ease-out ${
          isReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <iframe
          ref={iframeRef}
          id={iframeId}
          src={embedUrl}
          title={title}
          tabIndex={-1}
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => {
            if (!hasPlayedRef.current && isInViewRef.current && !playerReadyRef.current) {
              clearTimeout(fallbackTimerRef.current);
              fallbackTimerRef.current = setTimeout(() => setIsReady(true), 1800);
            }
          }}
          className="pointer-events-none absolute left-1/2 top-1/2 border-0"
          style={coverStyle}
        />
      </div>

      {/* Transparent click-shield overlay so interactions never trigger YouTube UI */}
      <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden="true" />
    </div>
  );
}

/** The "app screen": full-bleed reel on mobile, split post + insights on tablet/laptop. */
function Screen({ item, sectionRef, isDesktop }) {
  const { Icon, name, tint } = PLATFORM[item.platform] || PLATFORM.instagram;
  const stats = [[Eye, 'views'], [Heart, 'likes'], [MessageCircle, 'comments'], [Send, 'shares']];
  const videoRef = useRef(null);
  const isInViewRef = useRef(false);

  const activeYoutubeId = isDesktop ? item.youtubeDesktopId : item.youtubeMobileId;
  const hasYoutube = Boolean(activeYoutubeId);
  const hideMobileInsights = !isDesktop && hasYoutube;

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    const target = sectionRef?.current || v;
    const io = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(target);
    return () => io.disconnect();
  }, [item.video, sectionRef]);

  return (
    <div className="screen-inner h-full w-full bg-[#0b0b0b] text-white flex flex-col md:grid md:grid-cols-[1.15fr_1fr] overflow-hidden">
      <div className={`relative flex-1 md:h-full min-h-0 overflow-hidden ${hasYoutube || item.video || item.thumbnail ? 'bg-black' : 'placeholder-frame'}`}>
        {hasYoutube ? (
          <YouTubeEmbed
            key={`${item.id}-${activeYoutubeId}`}
            videoId={activeYoutubeId}
            aspect={isDesktop ? '16:9' : '9:16'}
            poster={item.thumbnail}
            title={`${item.account} ${isDesktop ? 'desktop' : 'mobile'} showcase video`}
            sectionRef={sectionRef}
          />
        ) : item.video ? (
          <video
            ref={videoRef}
            src={item.video}
            poster={item.thumbnail || undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onCanPlay={() => {
              if (isInViewRef.current) videoRef.current?.play().catch(() => {});
            }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )
          : item.thumbnail ? <img src={item.thumbnail} alt="" className="absolute inset-0 w-full h-full object-cover" />
          : <div className="absolute inset-0 grid place-items-center font-mono text-[10px] tracking-widest text-white/30">YOUR {item.format.toUpperCase()} HERE</div>}

        {!hasYoutube && (
          <>
            <div className="absolute top-0 inset-x-0 z-10 p-3 pt-8 md:pt-3 flex items-center gap-2 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
              <span className={`w-7 h-7 shrink-0 rounded-full p-[2px] bg-gradient-to-tr ${tint}`}><span className="w-full h-full rounded-full bg-black grid place-items-center"><Icon className="w-3.5 h-3.5" /></span></span>
              <span className="text-xs font-semibold truncate">{item.account}</span>
              <span className="ml-auto font-mono text-[9px] uppercase bg-white/10 px-1.5 py-0.5">{item.format}</span>
            </div>
            {/* Phone only: reel-style action column */}
            <div className="md:hidden absolute right-2 bottom-3 z-10 flex flex-col gap-3 text-center">
              {stats.map(([I, k]) => (
                <div key={k} className="flex flex-col items-center"><I className="w-5 h-5" /><span data-count={item.stats[k]} className="text-[10px] font-bold">0</span></div>
              ))}
            </div>
            <p className="md:hidden absolute left-3 right-12 bottom-3 z-10 text-[11px] leading-snug text-white/90 line-clamp-2">{item.caption}</p>
          </>
        )}
      </div>

      <div className={`${hideMobileInsights ? 'hidden md:flex' : 'flex'} p-3 md:p-5 lg:p-6 flex-col justify-center gap-3 md:gap-5 border-t md:border-t-0 md:border-l border-white/10`}>
        <div className="hidden md:flex items-center gap-2 text-xs text-white/60"><Icon className="w-4 h-4" /> {name} Insights</div>
        <p className="hidden md:block text-sm text-white/80 leading-relaxed line-clamp-3">{item.caption}</p>
        <div className="hidden md:grid grid-cols-2 gap-2">
          {stats.map(([I, k]) => (
            <div key={k} className="bg-white/[0.04] border border-white/10 p-2.5 lg:p-3">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-white/50"><I className="w-3 h-3" />{k}</div>
              <div data-count={item.stats[k]} className="font-display font-black text-lg lg:text-2xl mt-1 tabular-nums">0</div>
            </div>
          ))}
        </div>
        <Growth g={item.growth} />
      </div>
    </div>
  );
}

/** Device chrome follows the viewport: phone (< md), tablet (md), laptop (lg+). */
function Device({ children }) {
  return (
    <div className="device mx-auto w-full flex flex-col items-center">
      <div className="relative bg-[#1a1a1a] border border-white/15 shadow-[0_40px_120px_-30px_rgba(255,222,0,.25)]
        w-[min(78vw,320px)] aspect-[9/19] rounded-[2.6rem] p-2.5
        md:w-full md:max-w-[640px] md:aspect-[4/3] md:rounded-[1.8rem] md:p-4
        lg:max-w-none lg:w-[89%] lg:aspect-[16/10] lg:rounded-t-[1.2rem] lg:rounded-b-none lg:p-3">
        <span className="absolute left-1/2 -translate-x-1/2 top-4 w-20 h-5 rounded-full bg-black z-10 md:hidden" />
        <span className="hidden md:block absolute left-1/2 -translate-x-1/2 top-1.5 lg:top-1 w-1.5 h-1.5 rounded-full bg-white/20" />
        <div
          className="relative isolate h-full w-full overflow-hidden rounded-[2rem] md:rounded-[0.9rem] lg:rounded-[0.4rem] bg-black"
          style={{ WebkitMaskImage: '-webkit-radial-gradient(white, black)' }}
        >
          {children}
        </div>
      </div>
      <div className="hidden lg:block relative w-full h-4 bg-gradient-to-b from-[#2a2a2a] to-[#111] rounded-b-[1.2rem] border border-t-0 border-white/10">
        <span className="absolute left-1/2 -translate-x-1/2 top-0 w-24 h-1.5 rounded-b-md bg-black/60" />
      </div>
    </div>
  );
}

export default function SocialShowcase() {
  const root = useRef(null);
  const screen = useRef(null);
  const [active, setActive] = useState(0);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const item = featuredSocials[active];

  useReveal(root, (g) => {
    g.from('.device', {
      y: 80, rotateX: 18, opacity: 0, transformPerspective: 1200, duration: 1.4, ease: 'expo.out',
      scrollTrigger: { trigger: '.device', start: 'top 85%', onEnter: () => countUp(screen.current) },
    });
  });

  // Swap wipe + recount when the selected campaign changes
  useLayoutEffect(() => {
    if (!screen.current) return;
    const ctx = gsap.context(() => {
      if (reducedMotion()) return;
      gsap.fromTo('.screen-inner', { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 0.7, ease: 'expo.inOut' });
      gsap.fromTo('.growth-line', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'expo.out', delay: 0.3 });
    }, screen);
    if (isOnScreen(root.current)) countUp(screen.current);
    return () => ctx.revert();
  }, [active]);

  // Recount when resizing from mobile to desktop reveals the Insights panel
  useEffect(() => {
    if (isDesktop && screen.current && isOnScreen(root.current)) {
      countUp(screen.current);
    }
  }, [isDesktop]);

  if (!item) return null;

  return (
    <section ref={root} id="social" className="relative bg-[#0a0a0a] text-white py-24 sm:py-36 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFDE00]/40 to-transparent" />
      <div className="max-w-[1600px] mx-auto px-5 sm:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-4 min-w-0">
          <p data-reveal className="font-mono text-[11px] tracking-[0.3em] text-[#FFDE00] mb-4">SCENE 06 — SOCIAL GROWTH</p>
          <h2 className="font-display font-black uppercase tracking-tighter leading-[0.9] text-4xl sm:text-6xl">
            <span className="line-mask"><span data-reveal="line">Made for</span></span>
            <span className="line-mask"><span data-reveal="line">the <span className="font-serif italic font-normal normal-case text-[#FFDE00]">feed</span>.</span></span>
          </h2>
          <p data-reveal className="mt-6 text-white/60 leading-relaxed max-w-md">Campaigns I created and ran on Instagram &amp; Facebook: the reach they got and the followers they brought in.</p>

          <div data-reveal className="mt-10 flex lg:flex-col gap-2 overflow-x-auto -mx-5 px-5 lg:mx-0 lg:px-0 snap-x" role="tablist" aria-label="Social campaigns">
            {featuredSocials.map((s, i) => {
              const { Icon } = PLATFORM[s.platform] || PLATFORM.instagram;
              const on = i === active;
              return (
                <button key={s.id} role="tab" aria-selected={on} onClick={() => setActive(i)}
                  className={`snap-start shrink-0 flex items-center gap-3 px-4 py-3 border text-left transition-colors ${on ? 'border-[#FFDE00] bg-[#FFDE00] text-black' : 'border-white/10 hover:border-white/30'}`}>
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="text-sm font-semibold truncate">{s.account}</span>
                  <span className={`ml-auto pl-3 flex items-center gap-1 font-mono text-[11px] ${on ? '' : 'text-[#FFDE00]'}`}><TrendingUp className="w-3.5 h-3.5" />+{pct(s.growth)}%</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-8" ref={screen}>
          <Device><Screen key={item.id} item={item} sectionRef={root} isDesktop={isDesktop} /></Device>
        </div>
      </div>
    </section>
  );
}
