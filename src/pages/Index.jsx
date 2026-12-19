import React, { useState, useEffect } from 'react';
import Hero from '../components/home/Hero';
import MarqueeTicker from '../components/ui/MarqueeTicker';
import SelectedWorks from '../components/home/SelectedWorks';
import FilmstripCarousel from '../components/home/FilmstripCarousel';
import { featuredSocials } from '../js/data/socials';
import SocialShowcase from '../components/home/SocialShowcase';
import AIGallery from '../components/home/AIGallery';
import Expertise from '../components/home/Expertise';
import About from '../components/home/About';
import Experience from '../components/home/Experience';
import ContactSection from '../components/home/ContactSection';
import VideoModal from '../components/ui/VideoModal';
import { siteConfig } from '../js/data/site';
import { applyPageSeo } from '../lib/seo';
import { buildHomeSchema } from '../lib/schema';

export default function Index() {
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    applyPageSeo({
      title: siteConfig.seo.defaultTitle,
      description: siteConfig.seo.defaultDescription,
      path: '/',
      keywords:
        'Faijas P, Digital Marketer, AI Content Creator, AI Video Production, AI Influencer Reels, Social Media Marketing, SEO, Meta Ads, Google Ads, Wayanad, Kerala',
      ogType: 'profile',
      schema: buildHomeSchema(),
    });
  }, []);

  return (
    <main id="main-content" className="relative bg-[#070707]">
      <Hero onOpenVideo={setActiveVideo} />
      <MarqueeTicker speed={30} />
      <FilmstripCarousel onOpenVideo={setActiveVideo} />
      <SelectedWorks onOpenVideo={setActiveVideo} />
      <AIGallery />
      {featuredSocials.length > 0 && <SocialShowcase />}
      <Expertise />
      <MarqueeTicker
        speed={35}
        reverse
        items={["CINEMATIC SHORT FORM", "KEYWORD TARGETING", "PROMPT ENGINEERING", "BRAND DIRECTION", "AUDIENCE TARGETING", "CREATIVE PROTOTYPING"]}
      />
      <About />
      <Experience />
      <ContactSection />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </main>
  );
}
