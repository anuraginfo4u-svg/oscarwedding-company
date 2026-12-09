import { useCallback, useEffect, useRef, useState, type CSSProperties, type TouchEvent } from 'react';
import { INSTAGRAM_FEED_PHOTOS, type PhotoItem } from '../utils/gallery';
import { SOCIAL_LINKS } from '../utils/contact';
import { Reveal } from './Reveal';
import { ResponsiveImage } from './ResponsiveImage';

interface InstagramSectionProps {
  onSelectPhoto: (photo: PhotoItem) => void;
}

const TOTAL_PHOTOS = INSTAGRAM_FEED_PHOTOS.length;
const EXTENDED_PHOTOS = [...INSTAGRAM_FEED_PHOTOS, ...INSTAGRAM_FEED_PHOTOS.slice(0, 5)];

export function InstagramSection({ onSelectPhoto }: InstagramSectionProps) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const activePhotoIndex = ((trackIndex % TOTAL_PHOTOS) + TOTAL_PHOTOS) % TOTAL_PHOTOS;

  const handleNext = useCallback(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setAnimate(!reduceMotion);
    setTrackIndex((prev) =>
      reduceMotion ? (prev + 1) % TOTAL_PHOTOS : prev >= TOTAL_PHOTOS ? TOTAL_PHOTOS : prev + 1,
    );
  }, []);

  const handlePrev = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAnimate(false);
      setTrackIndex((prev) => (prev - 1 + TOTAL_PHOTOS) % TOTAL_PHOTOS);
      return;
    }
    if (trackIndex <= 0) {
      setAnimate(false);
      setTrackIndex(TOTAL_PHOTOS);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true);
          setTrackIndex(TOTAL_PHOTOS - 1);
        });
      });
      return;
    }
    setAnimate(true);
    setTrackIndex((prev) => prev - 1);
  }, [trackIndex]);

  const handleSelectDot = (index: number) => {
    setAnimate(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    setTrackIndex(index);
  };

  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current) return;
    if (trackIndex >= TOTAL_PHOTOS) {
      setAnimate(false);
      setTrackIndex(0);
    }
  };

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      handleNext();
    }, 5500);
    return () => window.clearInterval(timer);
  }, [handleNext, isPaused]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current !== null) {
      const endX = e.changedTouches[0]?.clientX;
      if (typeof endX === 'number') {
        const deltaX = endX - touchStartX.current;
        if (deltaX <= -40) handleNext();
        else if (deltaX >= 40) handlePrev();
      }
      touchStartX.current = null;
    }
    setIsPaused(false);
  };

  return (
    <section
      id="instagram"
      aria-labelledby="instagram-heading"
      className="bg-[#FFFFFF] text-[#2B2A28] py-10 sm:py-12 md:py-14"
    >
      {/* Minimal Editorial Heading Above Strip */}
      <Reveal className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 text-center mb-8 sm:mb-10 md:mb-12">
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="w-8 h-px bg-[#E8E2DA]" aria-hidden="true" />
          <p className="text-[10px] md:text-[11px] font-subheading font-medium uppercase tracking-[0.26em] text-[#77736D]">
            STAY CONNECTED
          </p>
          <span className="w-8 h-px bg-[#E8E2DA]" aria-hidden="true" />
        </div>

        <h2
          id="instagram-heading"
          className="font-silk font-extralight not-italic text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.1] tracking-[-0.01em] text-[#2B2A28]"
        >
          Follow Our Journey on Instagram
        </h2>

        <p className="mt-3 text-[13px] md:text-[13.5px] font-sans font-normal text-[#77736D]">
          Real weddings, behind the scenes, and stories from Oscar.
        </p>
      </Reveal>

      {/* Edge-to-Edge Full-Width Photo Strip */}
      <Reveal>
        <div
          className="relative w-full overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            ref={trackRef}
            data-testid="instagram-track"
            data-active-index={activePhotoIndex}
            onTransitionEnd={handleTransitionEnd}
            style={{ '--slide-idx': trackIndex } as CSSProperties}
            className={`flex flex-nowrap ${
              animate ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none' : ''
            } [transform:translateX(calc(var(--slide-idx)*-100%/3))] lg:[transform:translateX(calc(var(--slide-idx)*-20%))]`}
          >
            {EXTENDED_PHOTOS.map((photo, idx) => (
              <div
                key={`${photo.id}-${idx}`}
                className="w-1/3 lg:w-1/5 shrink-0"
              >
                <button
                  type="button"
                  onClick={() => onSelectPhoto(photo)}
                  aria-label={`View Instagram moment: ${photo.title}`}
                  className="group relative block w-full overflow-hidden bg-[#F1ECE7] aspect-[4/5] md:aspect-[5/4] lg:aspect-[4/5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8927B]"
                >
                  <ResponsiveImage
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 1023px) 33vw, 20vw"
                    style={{ objectPosition: photo.objectPosition ?? 'center 25%' }}
                    className="w-full h-full object-cover transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-90"
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Carousel controls below the photo strip */}
      <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mt-3 sm:mt-4">
        <div className="mx-auto flex w-full max-w-[420px] items-center justify-between gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Instagram photograph"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-[#A8927B] transition-colors hover:text-[#2B2A28] focus-visible:outline-2 focus-visible:outline-[#A8927B]"
          >
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
              <path
                d="M7 2L2 7L7 12M2.5 7H19"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div
            className="flex flex-1 items-center justify-center"
            role="tablist"
            aria-label="Instagram carousel position"
          >
            {INSTAGRAM_FEED_PHOTOS.map((photo, idx) => {
              const isActive = idx === activePhotoIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show from ${photo.title}`}
                  onClick={() => handleSelectDot(idx)}
                  className="flex items-center justify-center p-1 focus-visible:outline-2 focus-visible:outline-[#A8927B]"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      isActive ? 'w-3 bg-[#A8927B]' : 'w-1.5 bg-[#E8E2DA] hover:bg-[#A8927B]/70'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Instagram photograph"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-[#A8927B] transition-colors hover:text-[#2B2A28] focus-visible:outline-2 focus-visible:outline-[#A8927B]"
          >
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
              <path
                d="M13 2L18 7L13 12M17.5 7H1"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <a
          href={SOCIAL_LINKS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="group mx-auto mt-5 flex w-full max-w-[420px] flex-col items-center gap-3.5 text-[#2B2A28] transition-colors hover:text-[#A8927B] sm:mt-6"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
          <div className="flex items-center justify-center gap-5 w-full">
            <span className="flex-1 h-px bg-[#E8E2DA]" aria-hidden="true" />
            <span className="text-[10.5px] font-sans font-medium uppercase tracking-[0.26em] whitespace-nowrap">
              @OSCARWEDDINGCOMPANY
            </span>
            <span className="flex-1 h-px bg-[#E8E2DA]" aria-hidden="true" />
          </div>
        </a>
      </div>
    </section>
  );
}
