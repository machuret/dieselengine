'use client';

import { Children, type ReactNode, useEffect, useRef, useState } from 'react';
import { animate, useReducedMotion } from 'framer-motion';
import useMeasure from 'react-use-measure';
import { cn } from '@/lib/utils';

type InfiniteSliderProps = {
  children: ReactNode;
  repeatContent?: ReactNode;
  gap?: number;
  duration?: number;
  durationOnHover?: number;
  direction?: 'horizontal' | 'vertical';
  reverse?: boolean;
  paused?: boolean;
  onInteractionPause?: () => void;
  label?: string;
  className?: string;
};

export function InfiniteSlider({
  children, repeatContent, gap = 16, duration = 25, durationOnHover,
  direction = 'horizontal', reverse = false, paused = false, onInteractionPause, label, className,
}: InfiniteSliderProps) {
  const [viewportRef, viewport] = useMeasure();
  const [groupRef, group] = useMeasure();
  const track = useRef<HTMLDivElement>(null);
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [manual, setManual] = useState(false);
  const horizontal = direction === 'horizontal';
  const distance = horizontal ? group.width : group.height;
  const viewportSize = horizontal ? viewport.width : viewport.height;
  const moving = !reducedMotion && !paused && !focused && !manual &&
    viewportSize > 0 && distance > viewportSize && Children.count(children) > 1;
  const cycle = Number.isFinite(duration) && duration > 0 ? duration : 25;
  const pauseForTouch = () => {
    animation.current?.cancel();
    if (onInteractionPause) onInteractionPause();
    else setManual(true);
  };

  useEffect(() => {
    if (!moving || !track.current) return;
    const keyframes = reverse ? [-distance, 0] : [0, -distance];
    const controls = animate(track.current, horizontal ? { x: keyframes } : { y: keyframes }, {
      duration: cycle, ease: 'linear', repeat: Infinity,
    });
    animation.current = controls;
    return () => {
      controls.cancel();
      animation.current = null;
    };
  }, [cycle, distance, horizontal, moving, reverse]);

  useEffect(() => {
    const controls = animation.current;
    if (!controls) return;
    const slowDuration = durationOnHover && Number.isFinite(durationOnHover) && durationOnHover > 0
      ? durationOnHover : undefined;
    if (hovered && !slowDuration) {
      controls.pause();
    } else {
      controls.speed = hovered && slowDuration ? cycle / slowDuration : 1;
      controls.play();
    }
  }, [cycle, distance, durationOnHover, horizontal, hovered, moving, reverse]);

  return (
    <div
      ref={viewportRef}
      className={cn('infinite-slider', className)}
      data-direction={direction}
      data-moving={moving}
      role={label ? 'region' : undefined}
      aria-label={label}
      tabIndex={label ? 0 : undefined}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onPointerDown={(event) => {
        if (event.pointerType === 'touch' && !(event.target instanceof Element && event.target.closest('[aria-hidden="true"]'))) {
          pauseForTouch();
        }
      }}
      onPointerCancel={(event) => {
        if (event.pointerType === 'touch') pauseForTouch();
      }}
      onFocusCapture={() => {
        animation.current?.cancel();
        setFocused(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="infinite-slider-track flex" ref={track}>
        <div ref={groupRef} className="infinite-slider-group flex" data-gap={gap}>{children}</div>
        {moving && (
          <div
            className="infinite-slider-group flex"
            data-gap={gap}
            aria-hidden="true"
            inert={repeatContent === undefined}
            onMouseDown={(event) => event.preventDefault()}
          >
            {repeatContent ?? children}
          </div>
        )}
      </div>
    </div>
  );
}
