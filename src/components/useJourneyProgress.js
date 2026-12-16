import { useEffect, useState } from 'react';

/**
 * Pins the Journey section and maps page scroll progress onto the Experience
 * list, so the page scrolls the inner list while Education stays fixed.
 * Returns the number of snap stages to render inside the pinned section.
 */
export default function useJourneyProgress(sectionRef, viewportRef, listRef) {
  const [stageCount, setStageCount] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const list = listRef.current;
    if (!section || !viewport || !list) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    let frame = 0;
    let maxShift = 0;

    const update = () => {
      frame = 0;
      const pinDistance = section.offsetHeight - window.innerHeight;
      if (pinDistance <= 0) {
        list.style.transform = 'translate3d(0, 0, 0)';
        return;
      }
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / pinDistance));
      list.style.transform = `translate3d(0, ${(-progress * maxShift).toFixed(2)}px, 0)`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const measure = () => {
      maxShift = Math.max(0, list.scrollHeight - viewport.clientHeight);
      section.style.setProperty('--journey-extra', `${maxShift}px`);
      const step = Math.max(200, viewport.clientHeight * 0.8);
      const nextStageCount = maxShift > 0 ? Math.ceil(maxShift / step) : 0;
      setStageCount((prev) => (prev === nextStageCount ? prev : nextStageCount));
      update();
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);

    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(list);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      list.style.transform = '';
      section.style.removeProperty('--journey-extra');
    };
  }, [sectionRef, viewportRef, listRef]);

  return stageCount;
}
