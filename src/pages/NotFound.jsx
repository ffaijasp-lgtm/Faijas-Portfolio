import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../js/data/site';
import { applyPageSeo } from '../lib/seo';

export default function NotFound() {
  useEffect(() => {
    applyPageSeo({
      title: `Page Not Found (404) — ${siteConfig.name}`,
      description: `The requested page could not be found on ${siteConfig.name}'s portfolio.`,
      path: '/404',
      robots: 'noindex, nofollow',
      schema: null,
    });
  }, []);

  return (
    <main id="main-content" className="min-h-[80vh] bg-[#070707] text-white flex items-center justify-center px-5 sm:px-10 py-32">
      <div className="max-w-2xl text-center space-y-6">
        <p className="font-mono text-xs tracking-[0.3em] text-[#FFDE00] uppercase">SCENE MISSING — ERROR 404</p>
        <h1 className="font-display font-black uppercase tracking-tighter text-5xl sm:text-7xl leading-none">
          Cut not <span className="font-serif italic font-normal normal-case text-[#FFDE00]">found</span>.
        </h1>
        <p className="text-white/60 max-w-md mx-auto leading-relaxed">
          This URL doesn&apos;t exist in the archive. Head back to the overview or browse all campaign cuts.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#FFDE00] text-black px-6 py-3.5 font-mono text-xs font-bold tracking-widest uppercase hover:bg-[#FFE838] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO HOME</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 font-mono text-xs tracking-widest uppercase hover:border-[#FFDE00] hover:text-[#FFDE00] transition-colors"
          >
            <span>ALL PROJECTS</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
