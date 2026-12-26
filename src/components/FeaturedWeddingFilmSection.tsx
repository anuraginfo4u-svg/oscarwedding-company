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
        className="section-spacing featured-wedding-film-section bg-[#FAF9F6] text-[#4B4640]"
        aria-labelledby="featured-wedding-film-title"
      >
        <div className="page-gutter mx-auto w-full max-w-[1320px]">
          <div className="mx-auto flex w-full max-w-[1068px] flex-col">
            <button
              type="button"
              onClick={openFilm}
              aria-label="Play the featured Oscar Wedding Company film"
              className="featured-wedding-film-frame group order-2 relative block aspect-video w-full overflow-hidden bg-[#FAF9F6] text-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B] lg:aspect-[2/1]"
            >
              <ResponsiveImage
                src={FEATURED_FILM_POSTER}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                width="960"
                height="540"
                sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc(100vw - 4rem), 1068px"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute inset-0 bg-[#2B2A28]/10 transition-colors duration-500 [@media(hover:hover)]:group-hover:bg-[#2B2A28]/20" />
              <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-[58px] w-[58px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF9F6]/90 bg-[#2B2A28]/10 shadow-[0_4px_24px_rgba(0,0,0,0.12)] backdrop-blur-[2px] transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.06]">
                <Play className="ml-1 h-5 w-5 fill-[#FAF9F6] stroke-[1]" aria-hidden="true" />
              </span>
            </button>

            <div className="order-1 mx-auto mb-6 max-w-[900px] text-center sm:mb-8">
              <p className="font-subheading text-[10px] font-medium uppercase tracking-[0.26em] text-[#4B4640] md:text-[11px]">
                AN OSCAR WEDDING FILM · A STORY TO REMEMBER
              </p>
              <h2
                id="featured-wedding-film-title"
                className="featured-wedding-film-heading mt-3 whitespace-nowrap font-silk text-[clamp(0.65rem,3.2vw,1.25rem)] uppercase leading-[1.18] tracking-[0.01em] text-[#4B4640] sm:text-[clamp(1rem,2.4vw,1.5rem)] sm:tracking-[0.04em] lg:text-[28px] lg:tracking-[0.08em]"
              >
                TWO SOULS, ONE JOURNEY, A BEAUTIFUL BEGINNING
              </h2>
              <p className="mx-auto mt-5 max-w-[760px] font-sans text-[14px] leading-[1.72] text-[#77736D] sm:text-[15px]">
                A knowing look, a room alive with laughter, the warmth of family: each scene
                holds a small, honest part of a love entirely its own.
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
