import { Play, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage';

const FEATURED_FILM = '/videos/featured-wedding-film.mp4';
const FEATURED_FILM_POSTER = '/images/featured-wedding-film-poster.webp';

export function FeaturedWeddingFilmSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openFilm = () => {
    returnFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setHasVideoError(false);
    setIsOpen(true);
  };

  const closeFilm = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) {
      returnFocusRef.current?.focus();
      return;
    }

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeFilm();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <section
        id="featured-wedding-film"
        className="bg-[#FAF9F6] text-[#2B2A28] pt-10 pb-0 sm:pt-11 sm:pb-0 md:pt-12 md:pb-0 lg:pt-13 lg:pb-0"
        aria-labelledby="featured-wedding-film-title"
      >
        <div className="w-full max-w-[1800px] mx-auto px-6 sm:px-10 lg:px-[4vw]">
          <div className="grid grid-cols-1 lg:grid-cols-[53%_42%] justify-between items-center gap-9 sm:gap-11 lg:gap-0">
            <button
              type="button"
              onClick={openFilm}
              aria-label="Play the featured Oscar Wedding Company film"
              className="featured-wedding-film-frame group relative block w-full overflow-hidden bg-[#FAF9F6] aspect-[10/7] lg:aspect-[3/2] text-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
            >
              <ResponsiveImage
                src={FEATURED_FILM_POSTER}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                width="960"
                height="540"
                sizes="(max-width: 1023px) 100vw, 43vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute inset-0 bg-[#2B2A28]/10 transition-colors duration-500 [@media(hover:hover)]:group-hover:bg-[#2B2A28]/20" />
              <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-[58px] w-[58px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF9F6]/90 bg-[#2B2A28]/10 shadow-[0_4px_24px_rgba(0,0,0,0.12)] backdrop-blur-[2px] transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.06]">
                <Play className="ml-1 h-5 w-5 fill-[#FAF9F6] stroke-[1]" aria-hidden="true" />
              </span>
            </button>

            <div className="lg:pl-2">
              <p className="font-subheading text-[10px] md:text-[11px] font-medium uppercase tracking-[0.26em] text-[#2B2A28]">
                FEATURED WEDDING FILM · OSCAR STORIES
              </p>
              <h2
                id="featured-wedding-film-title"
                className="featured-wedding-film-heading mt-3 font-silk uppercase not-italic text-[24px] sm:text-[34px] lg:text-[36px] leading-[1.18] tracking-[0.08em] text-[#2B2A28]"
              >
                <span className="block whitespace-nowrap">TWO SOULS, ONE JOURNEY,</span>
                <span className="block whitespace-nowrap">A BEAUTIFUL BEGINNING</span>
              </h2>
              <p className="mt-6 max-w-[550px] font-sans text-[14px] sm:text-[15px] leading-[1.72] text-[#77736D] text-justify [text-align-last:left] [hyphens:auto]">
                A wedding unfolds through the smallest, most honest moments: a knowing look,
                a room alive with laughter and the quiet certainty of two people stepping
                into a shared future.
              </p>
              <p className="mt-5 max-w-[550px] font-sans text-[14px] sm:text-[15px] leading-[1.72] text-[#77736D] text-justify [text-align-last:left] [hyphens:auto]">
                From the earliest preparations to the final celebration, each scene carries
                the warmth of family and the beauty of a love that feels entirely its own.
              </p>
            </div>
          </div>
        </div>
      </section>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Featured Oscar Wedding Company film"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#2B2A28]/95 p-4 sm:p-7 animate-hero-fade"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeFilm();
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeFilm}
            aria-label="Close featured film"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF9F6]/35 text-[#FAF9F6] transition-colors hover:border-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF9F6] sm:right-7 sm:top-7"
          >
            <X className="h-5 w-5 stroke-[1.25]" aria-hidden="true" />
          </button>
          <div className="w-full max-w-[1100px] overflow-hidden bg-black">
            <video
              src={FEATURED_FILM}
              poster={FEATURED_FILM_POSTER}
              controls
              autoPlay
              playsInline
              preload="none"
              onError={() => setHasVideoError(true)}
              className="block max-h-[82vh] w-full object-contain"
            >
              Your browser does not support embedded video.
            </video>
            {hasVideoError && (
              <p role="alert" className="px-4 py-3 text-center font-sans text-sm text-[#FAF9F6]">
                This film could not be loaded. Please try again later.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
