import React from 'react';

const DEFAULT_ITEMS = ['AI VIDEO', 'SHORT FORM', 'SOCIAL CAMPAIGNS', 'META ADS', 'PROMPT DIRECTION', 'MOTION EDITING'];

/** Film-edge ticker: sprocket holes top & bottom, frame codes between items. */
export default function MarqueeTicker({ items = DEFAULT_ITEMS, speed = 30, reverse = false }) {
  const row = (
    <div className={`flex shrink-0 items-center gap-8 pr-8 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`} style={{ animationDuration: `${speed}s` }}>
      {items.map((item, i) => (
        <React.Fragment key={i}>
          <span className="font-display font-black uppercase text-2xl sm:text-4xl tracking-tight whitespace-nowrap">{item}</span>
          <span className="font-mono text-[10px] text-black/50 whitespace-nowrap">◆ FRM {String(i + 1).padStart(4, '0')}</span>
        </React.Fragment>
      ))}
    </div>
  );
  return (
    <div className="relative bg-[#FFDE00] text-black py-1 overflow-hidden select-none" aria-hidden="true">
      <div className="sprockets opacity-60 [filter:invert(1)]" />
      <div className="flex py-3">{row}{row}</div>
      <div className="sprockets opacity-60 [filter:invert(1)]" />
    </div>
  );
}
