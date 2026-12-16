import { useRef } from 'react';
import usePinnedSection from './usePinnedSection';

export default function PinnedSection({ id, className = '', contentClassName = '', children }) {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const contentRef = useRef(null);
  const stageCount = usePinnedSection(sectionRef, viewportRef, contentRef);

  return (
    <section id={id} ref={sectionRef} className={`pinned-section relative ${className}`}>
      <div ref={viewportRef} className="pinned-viewport">
        <div ref={contentRef} className={`pinned-content ${contentClassName}`}>
          {children}
        </div>
      </div>

      {stageCount > 0 && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {Array.from({ length: stageCount }).map((_, index) => (
            <span
              key={index}
              className="snap-stage absolute left-0 h-px w-px"
              style={{ top: `calc(var(--pin-extra, 0px) * ${(index + 1) / stageCount})` }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
