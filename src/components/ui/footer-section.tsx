'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, useInView, useReducedMotion } from 'motion/react';
import { supportersPage } from '@/lib/network-supporters';

const footerLinks = [
  {
    label: 'Engines and repairs',
    links: [
      ['Marine engines', '/marine-diesel-engines/'],
      ['Compare engine types', '/marine-diesel-engine-types/'],
      ['Engine vs engine', '/marine-diesel-engine-comparisons/'],
      ['Engine brands', '/engine-brands/'],
      ['Engines by boat brand', '/marine-diesel-engine-for/'],
      ['Buy an engine', '/buy-marine-diesel-engine/'],
      ['Engine suppliers', '/marine-engine-suppliers/'],
      ['Distributors', '/distributors/'],
      ['Services', '/services/'],
      ['Costs', '/costs/'],
    ],
  },
  {
    label: 'Owner guides',
    links: [
      ['Emergency shutdown', '/guides/emergency-engine-shutdown/'],
      ['Problems', '/marine-engine-problems/'],
      ['Troubleshooting flowchart', '/guides/marine-diesel-troubleshooting-flowchart/'],
      ['How-to procedures', '/how/'],
      ['Maintenance checklist', '/guides/marine-diesel-maintenance-checklist/'],
      ['Engine-room checklist', '/guides/marine-engine-room-inspection-checklist/'],
      ['Marine diesel by region', '/marine-diesel/'],
      ['Owner tools', '/tools/'],
      ['Questions', '/questions/'],
      ['Authority resources', '/resources/'],
    ],
  },
  {
    label: 'Explore the site',
    links: [
      ['Search the site', '/search/'],
      ['Find a mechanic', '/find-a-marine-mechanic/'],
      ['About us', '/about/'],
      ['Supporters', supportersPage],
      ['Our Network', '/network/'],
      ['Gabriel Machuret', '/about/gabriel-machuret/'],
      ['Contact', '/contact/'],
      ['Site index', '/sitemap/'],
    ],
  },
  {
    label: 'Policies',
    links: [
      ['Editorial policy', '/editorial-policy/'],
      ['Corrections policy', '/corrections/'],
      ['Disclaimer', '/disclaimer/'],
      ['Privacy policy', '/privacy/'],
      ['Terms and conditions', '/terms/'],
    ],
  },
];

type FooterProps = {
  publisherUrl: string;
  siteName: string;
  tagline: string;
  abn: string;
};

export function Footer({ publisherUrl, siteName, tagline, abn }: FooterProps) {
  const footer = useRef<HTMLElement>(null);
  const inView = useInView(footer, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView || reduceMotion || !footer.current) return;
    const groups = footer.current.querySelectorAll<HTMLElement>('[data-footer-reveal]');
    const transition = animate(groups, { opacity: [0.68, 1], y: [6, 0] }, {
      delay: stagger(0.055), duration: 0.35, ease: 'easeOut',
    });
    return () => transition.cancel();
  }, [inView, reduceMotion]);

  return (
    <footer className="site component-footer" ref={footer}>
      <div className="footer-inner">
        <div data-footer-reveal>
          <div className="footer-powered">
            <a href={publisherUrl} rel="noopener noreferrer" aria-label="YouSail publishing brand">
              <img src="/brand/yousail-logo.png" width={64} height={64} alt="" loading="lazy" />
              <span>Published by <strong>YouSail</strong></span>
            </a>
          </div>
          <p><strong>YouSail</strong> publishes the {siteName} — {tagline}.</p>
          <p className="muted">YouSail · ABN {abn}</p>
          <p>We are an independent information site. We do not work on boats, sell parts, or perform any of the work described here. Where a listing is a paid referral, we say so on the listing.</p>
          <p className="muted">Information is general in nature. Always have engine faults diagnosed by a qualified marine mechanic.</p>
        </div>
        <div className="footer-navs">
          {footerLinks.map(({ label, links }) => (
            <nav key={label} aria-label={label} data-footer-reveal>
              <h2 className="footer-head">{label}</h2>
              <ul>
                {links.map(([title, href]) => (
                  <li key={href}><a href={href}>{title}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
