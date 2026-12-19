/**
 * Social growth showcase (home page "Social Growth" section).
 *
 * Shows RESULTS of campaigns you ran — no outbound links.
 * - platform: "instagram" | "facebook"
 * - format:   "reel" | "post" | "carousel"
 * - thumbnail: imported image, external URL, or null (falls back to YouTube thumbnail or placeholder frame)
 * - video: optional mp4/webm URL that plays inside the device mockup
 * - youtubeDesktopId: optional YouTube video ID (16:9) shown inside the tablet/laptop mockup (>= 768px)
 * - youtubeMobileId:  optional YouTube video/Short ID (9:16) shown inside the phone mockup (< 768px)
 * - stats: raw numbers (they get formatted + counted up automatically)
 * - growth: follower count before → after the campaign (drives the growth line)
 * - featured: true to show on home (max HOME_SOCIAL_LIMIT)
 *
 * TODO: replace placeholder numbers with real campaign results.
 */
export const socials = [
  {
    id: "soc-01",
    platform: "instagram",
    format: "reel",
    account: "@brand.placeholder",
    caption: "AI-generated product reveal — 15s teaser edited in CapCut.",
    thumbnail: null,
    video: null,
    youtubeDesktopId: "bsRdDJxhX3Y",
    youtubeMobileId: "Is0vfYdd-0k",
    stats: { views: 128400, likes: 9200, comments: 412, shares: 1350 },
    growth: { before: 2100, after: 4800, period: "30 days" },
    featured: false,
  },
  {
    id: "soc-02",
    platform: "facebook",
    format: "post",
    account: "Placeholder Store",
    caption: "Festive offer campaign creative with Meta Ads targeting.",
    thumbnail: null,
    video: null,
    stats: { views: 56300, likes: 3100, comments: 188, shares: 640 },
    growth: { before: 5400, after: 7200, period: "3 weeks" },
    featured: false,
  },
  {
    id: "soc-03",
    platform: "instagram",
    format: "carousel",
    account: "@cafe.placeholder",
    caption: "AI concept art carousel for a café launch week.",
    thumbnail: null,
    video: null,
    stats: { views: 34800, likes: 2700, comments: 96, shares: 310 },
    growth: { before: 800, after: 2300, period: "2 weeks" },
    featured: false,
  },
];

export const HOME_SOCIAL_LIMIT = 4;
export const featuredSocials = socials.filter((s) => s.featured).slice(0, HOME_SOCIAL_LIMIT);
