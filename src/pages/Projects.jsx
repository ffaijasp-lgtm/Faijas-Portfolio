import React, { useState, useMemo, useEffect } from 'react';
import { projects, projectCategories } from '../js/data/project';
import { siteConfig } from '../js/data/site';
import ProjectFilters from '../components/projects/ProjectFilters';
import ProjectGrid from '../components/projects/ProjectGrid';
import VideoModal from '../components/ui/VideoModal';
import DecryptedText from '../components/ui/DecryptedText';
import MagneticButton from '../components/ui/MagneticButton';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    document.title = `Projects & Campaigns — ${siteConfig.name}`;
    
    let desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', `Browse selected digital marketing campaigns, AI video concepts, generative brand art, and SEO architecture by ${siteConfig.name}.`);
    }

    window.scrollTo(0, 0);

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": `Projects & Portfolio — ${siteConfig.name}`,
      "description": `Collection of digital marketing, AI video, and creative campaigns by ${siteConfig.name}.`,
      "url": `${siteConfig.seo.siteUrl}/projects`,
      "creator": {
        "@type": "Person",
        "name": siteConfig.name
      }
    };

    let script = document.getElementById('json-ld-collection');
    if (!script) {
      script = document.createElement('script');
      script.id = 'json-ld-collection';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(structuredData);

    return () => {
      const el = document.getElementById('json-ld-collection');
      if (el) el.remove();
    };
  }, []);

  const projectCounts = useMemo(() => {
    const counts = { All: projects.length };
    projects.forEach(p => {
      const cats = p.categories || [p.category];
      cats.forEach(c => {
        counts[c] = (counts[c] || 0) + 1;
      });
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter(p => (p.categories || [p.category]).includes(activeCategory));
  }, [activeCategory]);

  return (
    <main id="main-content" className="pt-28 pb-36 min-h-screen bg-[#070707] text-white">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-10">
        
        {/* Back Link */}
        <div className="mb-8">
          <MagneticButton as="div" strength={0.3}>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-[#FFDE00] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>&larr; BACK TO OVERVIEW</span>
            </Link>
          </MagneticButton>
        </div>

        {/* Archive header */}
        <header className="mb-14 pb-10 border-b border-white/10 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.3em] text-[#FFDE00] mb-4">
              <DecryptedText text="THE ARCHIVE — ALL CLIPS" speed={30} />
            </p>
            <h1 className="font-display font-black uppercase tracking-tighter leading-[0.88] text-5xl sm:text-7xl lg:text-8xl">
              Every <span className="font-serif italic font-normal normal-case text-[#FFDE00]">cut</span>,<br />in one bin.
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-3">
            <p className="text-white/60 leading-relaxed">AI video, commercial teasers and campaign creatives. Filter by type, hover to preview, click to play.</p>
            <p className="font-mono text-[11px] tracking-widest text-white/40">{projects.length} CLIPS · {siteConfig.location.toUpperCase()}</p>
          </div>
        </header>

        {/* Filter Navigation */}
        <div className="mb-12 pb-6 border-b border-white/[0.08]">
          <ProjectFilters
            categories={projectCategories}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            projectCounts={projectCounts}
          />
        </div>

        {/* Interactive Grid */}
        <ProjectGrid projects={filteredProjects} onOpenVideo={setActiveVideo} />

      </div>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </main>
  );
}
