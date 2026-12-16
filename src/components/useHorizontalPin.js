import { useEffect, useState } from 'react';

/**
 * Pins the Portfolio section and maps page scroll progress onto horizontal
 * movement of the project track, so vertical scrolling browses the projects
 * sideways while the section title and filters stay in place.
 */
export default function useHorizontalPin(sectionRef, viewportRef, trackRef) {
  const [stageCount, setStageCount] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    let frame = 0;
    let maxShift = 0;

    const update = () => {
      frame = 0;
      if (maxShift <= 0) {
        track.style.transform = '';
        return;
      }

      const distance = section.offsetHeight - window.innerHeight;
      if (distance <= 0) {
        track.style.transform = '';
        return;
      }

      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / distance));
      track.style.transform = `translate3d(${(-progress * maxShift).toFixed(2)}px, 0, 0)`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const measure = () => {
      maxShift = Math.max(0, track.offsetWidth - viewport.clientWidth);
      section.style.setProperty('--portfolio-extra', `${maxShift}px`);

      const step = Math.max(280, viewport.clientWidth * 0.75);
      const nextStageCount = maxShift > 0 ? Math.ceil(maxShift / step) : 0;
      setStageCount((prev) => (prev === nextStageCount ? prev : nextStageCount));
      update();
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);

    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      track.style.transform = '';
      section.style.removeProperty('--portfolio-extra');
    };
  }, [sectionRef, viewportRef, trackRef]);

  return stageCount;
}
