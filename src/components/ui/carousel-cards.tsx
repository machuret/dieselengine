'use client';

import { useEffect, useRef, useState } from 'react';
import { Building2, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

/**
 * Adapted from Carousel Cards by @dorianbaffier (Kokonut UI), MIT.
 */
export type BusinessCard = {
  href: string;
  name: string;
  location?: string;
  photo?: string;
  logo?: string;
  services?: string[];
  note?: string;
};

export default function CarouselCards({ items }: { items: BusinessCard[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ previous: false, next: false });
  const multiple = items.length > 1;

  useEffect(() => {
    const list = track.current;
    if (!list || !multiple) return;

    const update = () => {
      const previous = list.scrollLeft > 1;
      const next = list.scrollLeft + list.clientWidth < list.scrollWidth - 1;
      setEdges((current) => current.previous === previous && current.next === next ? current : { previous, next });
    };

    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      list.removeEventListener('scroll', update);
    };
  }, [multiple, items.length]);

  function move(direction: 'previous' | 'next') {
    const list = track.current;
    if (!list || !edges[direction]) return;

    const offsets = Array.from(list.children, (card) => (card as HTMLElement).offsetLeft);
    const position = list.scrollLeft;
    const target = direction === 'next'
      ? offsets.find((offset) => offset > position + 1)
      : offsets.findLast((offset) => offset < position - 1);

    list.scrollTo({
      left: target ?? (direction === 'next' ? list.scrollWidth : 0),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }

  return (
    <div className="business-carousel">
      {(edges.previous || edges.next) && (
        <div className="business-carousel__controls flex">
          <button type="button" aria-label="Previous businesses" aria-disabled={!edges.previous} onClick={() => move('previous')}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next businesses" aria-disabled={!edges.next} onClick={() => move('next')}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
      <ul className="business-carousel__track flex" ref={track} tabIndex={multiple ? 0 : undefined} aria-label="Business listings" role="list">
        {items.map((item) => (
          <li key={item.href} className="business-carousel__item">
            <a className="business-card" href={item.href}>
              <div className={item.photo ? 'business-card__media' : 'business-card__media business-card__media--logo'}>
                {item.photo || item.logo
                  ? <img src={item.photo || item.logo} alt="" width={640} height={360} loading="lazy" decoding="async" />
                  : <Building2 size={36} aria-hidden="true" />}
              </div>
              <div className="business-card__body">
                <h3>{item.name}</h3>
                {item.location && <p className="business-card__location"><MapPin size={16} aria-hidden="true" /> {item.location}</p>}
                {item.services?.length ? <p>{item.services.join(' · ')}</p> : null}
                {item.note && <p className="business-card__note">{item.note}</p>}
                <span className="business-card__action">View provider <span aria-hidden="true">→</span></span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
