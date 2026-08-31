import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SketchBox } from '../ui/SketchBox';
import { galleryItems } from '../../data/galleryItems';
import { useCardDeck } from '../../hooks/useCardDeck';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function GalleryPlaceholder({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 320 200" className="gallery-placeholder-svg" aria-hidden="true">
      {/* Sky */}
      <rect x="0" y="0" width="320" height="200" fill="#f5f0e8" />
      {/* Sun */}
      <circle cx="260" cy="50" r="24" fill="none" stroke="#161616" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* Mountains */}
      <polyline points="20,180 80,80 140,150 200,60 280,180" fill="none" stroke="#161616" strokeWidth="2"
        strokeLinejoin="round" strokeLinecap="round" />
      {/* Ground */}
      <line x1="0" y1="180" x2="320" y2="180" stroke="#161616" strokeWidth="1.5" />
      {/* Label */}
      <text x="160" y="196" textAnchor="middle" fontSize="11" fontFamily="Caveat, cursive" fill="#666">
        {label}
      </text>
    </svg>
  );
}

const stackPositions = [
  { rotate: 0, y: 0, scale: 1, zIndex: 4 },
  { rotate: -4, y: 8, scale: 0.97, zIndex: 3 },
  { rotate: 5, y: 16, scale: 0.94, zIndex: 2 },
  { rotate: -2, y: 24, scale: 0.91, zIndex: 1 },
];

export function Gallery() {
  const { order, direction, next, prev } = useCardDeck(galleryItems.length);
  const visibleIndices = order.slice(0, 4);

  return (
    <section className="section section--alt" id="gallery">
      <div className="container">
        <SectionHeading
          eyebrow="// Gallery"
          heading="Some of what we've shipped."
          center
        />

        <div className="gallery-deck-wrapper">
          {/* Card deck */}
          <div className="gallery-deck" aria-live="polite" aria-label="Project gallery">
            <AnimatePresence mode="popLayout">
              {visibleIndices.map((itemIdx, stackPos) => {
                const item = galleryItems[itemIdx];
                const pos = stackPositions[stackPos];
                return (
                  <motion.div
                    key={item.id}
                    className="gallery-card"
                    style={{ zIndex: pos.zIndex }}
                    initial={
                      stackPos === 0
                        ? { x: direction === 'next' ? 300 : -300, rotate: 20, opacity: 0 }
                        : { rotate: pos.rotate, y: pos.y, scale: pos.scale }
                    }
                    animate={{ x: 0, rotate: pos.rotate, y: pos.y, scale: pos.scale, opacity: 1 }}
                    exit={{ x: -300, rotate: -18, opacity: 0, transition: { duration: 0.35 } }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    layout
                  >
                    <SketchBox variant="line" seed={50 + itemIdx} className="gallery-card-inner">
                      <div className="gallery-card-image">
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt={item.label} />
                        ) : (
                          <GalleryPlaceholder label={item.label} />
                        )}
                      </div>
                      <div className="gallery-card-info">
                        <span className="gallery-tag">{item.tag}</span>
                        <p className="gallery-label">{item.label}</p>
                      </div>
                    </SketchBox>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="gallery-controls">
            <button className="gallery-btn" onClick={prev} aria-label="Previous project">
              <ChevronLeft size={20} />
            </button>
            <span className="gallery-counter">
              {order[0] + 1} / {galleryItems.length}
            </span>
            <button className="gallery-btn" onClick={next} aria-label="Next project">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
