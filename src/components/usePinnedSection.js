import { useEffect, useState } from 'react';

/**
 * Pins a section like the Journey section: the section gets extra scroll
 * length equal to the content overflow, the viewport stays sticky, and the
 * content shifts with the page scroll so everything stays reachable.
 * Returns the number of snap stages to render inside the pinned section.
 */
export default function usePinnedSection(sectionRef, viewportRef, contentRef) {
  const [stageCount, setStageCount] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!section || !viewport || !content) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    let frame = 0;
    let extra = 0;

    const update = () => {
      frame = 0;
      if (extra <= 0) {
        content.style.transform = '';
        return;
      }

      const distance = section.offsetHeight - viewport.clientHeight;
      if (distance <= 0) {
        content.style.transform = '';
        return;
      }

      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / distance));
      content.style.transform = `translate3d(0, ${(-progress * extra).toFixed(2)}px, 0)`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const measure = () => {
      extra = Math.max(0, content.offsetHeight - viewport.clientHeight);
      section.style.setProperty('--pin-extra', `${extra}px`);

      const step = Math.max(280, viewport.clientHeight * 0.85);
      const nextStageCount = extra > 0 ? Math.ceil(extra / step) : 0;
      setStageCount((prev) => (prev === nextStageCount ? prev : nextStageCount));
      update();
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);

    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(content);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      content.style.transform = '';
      section.style.removeProperty('--pin-extra');
    };
  }, [sectionRef, viewportRef, contentRef]);

  return stageCount;
}
