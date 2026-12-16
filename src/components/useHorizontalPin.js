import { useEffect, useState } from 'react';

/**
 * Pins the Portfolio section and maps page scroll progress onto horizontal
 * movement of the project track, so vertical scrolling browses the projects
 * sideways while the section title and filters stay in place. Horizontal
 * wheel, shift+wheel and touch swipes shift the track left and right too.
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
    let anchorP = 0;
    let anchorR = 0;

    // Two-segment linear map from page progress (0..1) to track progress
    // (0..1). With the default anchor (0, 0) it is the identity, so vertical
    // scrolling behaves exactly as before. A horizontal gesture moves the
    // anchor to the current page progress, preserving both ends of the track.
    const mapProgress = (progress) => {
      if (anchorP <= 0) return anchorR + progress * (1 - anchorR);
      if (anchorP >= 1) return anchorR * progress;
      if (progress <= anchorP) return (progress / anchorP) * anchorR;
      return anchorR + ((progress - anchorP) / (1 - anchorP)) * (1 - anchorR);
    };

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

      const rect = section.getBoundingClientRect();
      if (rect.top > 1 || rect.bottom < window.innerHeight - 1) {
        anchorP = 0;
        anchorR = 0;
      }

      const progress = Math.min(1, Math.max(0, -rect.top / distance));
      const trackProgress = Math.min(1, Math.max(0, mapProgress(progress)));
      track.style.transform = `translate3d(${(-trackProgress * maxShift).toFixed(2)}px, 0, 0)`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const measure = () => {
      const nextMaxShift = Math.max(0, track.offsetWidth - viewport.clientWidth);
      if (nextMaxShift !== maxShift) {
        maxShift = nextMaxShift;
        anchorP = 0;
        anchorR = 0;
      }
      section.style.setProperty('--portfolio-extra', `${maxShift}px`);

      const step = Math.max(280, viewport.clientWidth * 0.75);
      const nextStageCount = maxShift > 0 ? Math.ceil(maxShift / step) : 0;
      setStageCount((prev) => (prev === nextStageCount ? prev : nextStageCount));
      update();
    };

    const shiftHorizontally = (delta) => {
      if (!delta || maxShift <= 0) return false;
      const pinDistance = section.offsetHeight - window.innerHeight;
      if (pinDistance <= 0) return false;
      const rect = section.getBoundingClientRect();
      if (rect.top > 1 || rect.bottom < window.innerHeight - 1) return false;
      const progress = Math.min(1, Math.max(0, -rect.top / pinDistance));
      const current = Math.min(1, Math.max(0, mapProgress(progress)));
      anchorP = progress;
      anchorR = Math.min(1, Math.max(0, current + delta / maxShift));
      schedule();
      return true;
    };

    const onWheel = (event) => {
      if (event.ctrlKey || event.metaKey) return;
      let horizontal = event.deltaX;
      if (Math.abs(event.deltaX) < Math.abs(event.deltaY)) {
        if (!event.shiftKey) return;
        horizontal = event.deltaY;
      }
      if (!horizontal) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      if (shiftHorizontally(horizontal * unit)) event.preventDefault();
    };

    let touch = null;

    const onTouchStart = (event) => {
      if (event.touches.length !== 1) {
        touch = null;
        return;
      }
      const point = event.touches[0];
      touch = { x: point.clientX, y: point.clientY, axis: null };
    };

    const onTouchMove = (event) => {
      if (!touch || event.touches.length !== 1) return;
      const point = event.touches[0];
      const dx = point.clientX - touch.x;
      const dy = point.clientY - touch.y;
      if (!touch.axis) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        touch.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      }
      if (touch.axis !== 'x') return;
      const step = touch.x - point.clientX;
      touch.x = point.clientX;
      touch.y = point.clientY;
      if (shiftHorizontally(step)) event.preventDefault();
    };

    const onTouchEnd = () => {
      touch = null;
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('wheel', onWheel, { passive: false });
    viewport.addEventListener('touchstart', onTouchStart, { passive: true });
    viewport.addEventListener('touchmove', onTouchMove, { passive: false });
    viewport.addEventListener('touchend', onTouchEnd);
    viewport.addEventListener('touchcancel', onTouchEnd);

    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      window.removeEventListener('wheel', onWheel);
      viewport.removeEventListener('touchstart', onTouchStart);
      viewport.removeEventListener('touchmove', onTouchMove);
      viewport.removeEventListener('touchend', onTouchEnd);
      viewport.removeEventListener('touchcancel', onTouchEnd);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      track.style.transform = '';
      section.style.removeProperty('--portfolio-extra');
    };
  }, [sectionRef, viewportRef, trackRef]);

  return stageCount;
}
