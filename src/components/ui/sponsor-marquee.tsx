'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { InfiniteSlider } from '@/components/ui/infinite-slider';
import { loadSupporters, supportersPage, type Supporter } from '@/lib/network-supporters';

function SponsorLink({ supporter, repeat = false }: { supporter: Supporter; repeat?: boolean }) {
  return (
    <a
      className="sponsor-logo flex"
      href={supporter.href}
      target={supporter.sponsorWebsite ? '_blank' : undefined}
      rel={supporter.sponsorWebsite ? 'sponsored nofollow noopener noreferrer' : undefined}
      aria-label={supporter.sponsorWebsite ? supporter.name + ' (opens in a new tab)' : 'Read our ' + supporter.name + ' feature'}
      tabIndex={repeat ? -1 : undefined}
    >
      <img src={supporter.logo} alt="" width={240} height={120} loading="lazy" decoding="async" />
      <span>{supporter.name}</span>
    </a>
  );
}

export function SponsorMarquee() {
  const [supporters, setSupporters] = useState<Supporter[] | null>(null);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const request = new AbortController();
    const timeout = window.setTimeout(() => request.abort(), 16_000);
    let active = true;
    loadSupporters(request.signal)
      .then((roster) => { if (active) setSupporters(roster); })
      .catch(() => { if (active) setSupporters([]); })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      active = false;
      request.abort();
      window.clearTimeout(timeout);
    };
  }, []);

  if (!supporters) return <div className="sponsor-island-anchor" aria-hidden="true" />;
  if (!supporters.length) return null;

  return (
    <section className="sponsor-marquee wrap" aria-labelledby="sponsor-heading">
      <div className="sponsor-marquee-header flex">
        <h2 id="sponsor-heading">Our supporters</h2>
        <div className="sponsor-marquee-actions flex">
          <a href={supportersPage}>Meet our supporters <span aria-hidden="true">→</span></a>
          {!reducedMotion && supporters.length > 1 && (
            <button type="button" onClick={() => setPaused((value) => !value)}>
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              {paused ? 'Resume scrolling' : 'Pause scrolling'}
            </button>
          )}
        </div>
      </div>
      <InfiniteSlider
        label="Sponsor logos"
        gap={20}
        duration={Math.max(20, supporters.length * 4)}
        paused={paused}
        onInteractionPause={() => setPaused(true)}
        repeatContent={supporters.map((supporter) => <SponsorLink key={supporter.id} supporter={supporter} repeat />)}
      >
        {supporters.map((supporter) => <SponsorLink key={supporter.id} supporter={supporter} />)}
      </InfiniteSlider>
    </section>
  );
}
