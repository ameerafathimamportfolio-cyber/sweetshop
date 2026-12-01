import { useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import type { Product } from '../../shared/products';
import ProductCard from './ProductCard';

interface ProductCarouselProps {
  trackId: string;
  prevId: string;
  nextId: string;
  items: Product[];
  variant: 'celebration' | 'traditions';
  headerContent?: ReactNode;
  dotsId?: string | null;
}

function getVisibleCount(): number {
  if (window.innerWidth <= 600) return 1;
  if (window.innerWidth <= 960) return 2;
  if (window.innerWidth <= 1200) return 3;
  return 4;
}

function ProductCarousel({
  trackId,
  prevId,
  nextId,
  items,
  variant,
  headerContent,
  dotsId,
}: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(getVisibleCount);

  const maxIndex = Math.max(0, items.length - visibleCount);

  useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount());

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>('.product-card');
    const cardWidth = firstCard?.getBoundingClientRect().width ?? 0;

    gsap.to(track, {
      x: -(currentIndex * (cardWidth + 30)),
      duration: 0.55,
      ease: 'power3.out',
    });
  }, [currentIndex, visibleCount, items.length]);

  const activeDot = maxIndex === 0 ? 0 : Math.min(2, Math.round((currentIndex / maxIndex) * 2));

  const renderArrow = (direction: 'prev' | 'next') => (
    <button
      className={`carousel-arrow carousel-${direction}${variant === 'traditions' ? ` traditions-${direction}` : ''}`}
      id={direction === 'prev' ? prevId : nextId}
      type="button"
      aria-label={
        variant === 'traditions'
          ? direction === 'prev'
            ? 'Previous best sellers'
            : 'Next best sellers'
          : direction === 'prev'
            ? 'Previous sweets'
            : 'Next sweets'
      }
      onClick={() =>
        setCurrentIndex((current) => {
          if (direction === 'prev') return current <= 0 ? maxIndex : current - 1;
          return current >= maxIndex ? 0 : current + 1;
        })
      }
    >
      <img
        src={direction === 'prev' ? '/assets/icon_arrow_left.svg' : '/assets/icon_arrow_right.svg'}
        alt=""
        width="18"
        height="18"
      />
    </button>
  );

  const track = (
    <div className="carousel-viewport">
      <div className="product-track" id={trackId} ref={trackRef}>
        {items.map((item) => (
          <ProductCard product={item} key={`${trackId}-${item.name}`} />
        ))}
      </div>
    </div>
  );

  const dots = dotsId && (
    <div className="carousel-dots" id={dotsId} role="tablist" aria-label="Celebration carousel pagination">
      {[0, 1, 2].map((index) => (
        <button
          className={`c-dot${index === activeDot ? ' active' : ''}`}
          type="button"
          key={index}
          aria-label={`Page ${index + 1}`}
          aria-selected={index === activeDot}
          onClick={() => setCurrentIndex(Math.round((index / 2) * maxIndex))}
        ></button>
      ))}
    </div>
  );

  if (variant === 'traditions') {
    return (
      <div className="traditions-controls-wrap">
        {renderArrow('prev')}
        {track}
        {renderArrow('next')}
      </div>
    );
  }

  return (
    <>
      <div className="section-header-wrap">
        {renderArrow('prev')}
        <div className="section-header-copy">{headerContent}</div>
        {renderArrow('next')}
      </div>
      {track}
      {dots}
    </>
  );
}

export default ProductCarousel;
