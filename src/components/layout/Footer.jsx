import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../../js/data/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-[#070707] text-white border-t border-white/10">
      <div className="sprockets opacity-60" />
      <div className="max-w-[1600px] mx-auto px-5 sm:px-10 py-12 grid gap-10 md:grid-cols-3 items-start">
        <div>
          <Link to="/" className="font-display font-black uppercase text-2xl tracking-tighter">{siteConfig.name}<span className="text-[#FFDE00]">.</span></Link>
          <p className="mt-2 text-sm text-white/50">{siteConfig.role}</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs tracking-widest text-white/60" aria-label="Footer">
          <Link to="/#work" className="hover:text-[#FFDE00]">WORK</Link>
          <Link to="/#gallery" className="hover:text-[#FFDE00]">GALLERY</Link>
          <Link to="/#about" className="hover:text-[#FFDE00]">ABOUT</Link>
          <Link to="/projects" className="hover:text-[#FFDE00]">ALL PROJECTS</Link>
          <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#FFDE00]">LINKEDIN</a>
        </nav>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="md:justify-self-end inline-flex items-center gap-2 font-mono text-xs tracking-widest text-white/60 hover:text-[#FFDE00]">
          REWIND TO 00:00 <ArrowUp className="w-4 h-4" />
        </button>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-10 py-5 flex flex-col sm:flex-row gap-2 justify-between font-mono text-[11px] tracking-wider text-white/40">
          <span>© {year} {siteConfig.name}. All rights reserved.</span>
          <span>
            Designed &amp; built by{' '}
            <a href="https://github.com/lowdevco" target="_blank" rel="noopener noreferrer" className="text-[#FFDE00] hover:underline">lowdevco</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
