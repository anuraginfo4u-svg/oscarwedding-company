import { Play, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const FEATURED_FILM = '/videos/IMG_20261206_202340_925.mp4';

export function FeaturedWeddingFilmSection() {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openFilm = () => {
    returnFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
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
    videoRef.current?.play().catch(() => undefined);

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
              className="featured-wedding-film-frame group relative block w-full overflow-hidden bg-[#F1ECE7] aspect-[10/7] lg:aspect-[3/2] text-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
            >
              <video
                src={`${FEATURED_FILM}#t=61`}
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                tabIndex={-1}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute inset-0 bg-[#2B2A28]/10 transition-colors duration-500 [@media(hover:hover)]:group-hover:bg-[#2B2A28]/20" />
              <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-[58px] w-[58px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF9F6]/90 bg-[#2B2A28]/10 shadow-[0_4px_24px_rgba(0,0,0,0.12)] backdrop-blur-[2px] transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.06]">
                <Play className="ml-1 h-5 w-5 fill-[#FAF9F6] stroke-[1]" aria-hidden="true" />
              </span>
            </button>

            <div className="lg:pl-2">
              <p className="font-subheading text-[10px] md:text-[11px] font-medium uppercase tracking-[0.26em] text-[#2B2A28]">
                FEATURED WEDDING FILM
              </p>
              <h2
                id="featured-wedding-film-title"
                className="mt-3 font-silk font-extralight uppercase not-italic text-[24px] sm:text-[26px] lg:text-[25px] leading-[1.25] tracking-[0.12em] text-[#2B2A28]"
              >
                A PROMISE TOLD IN
                <span className="block">EVERY GLANCE</span>
              </h2>
              <p className="mt-6 max-w-[550px] font-sans text-[14px] sm:text-[15px] leading-[1.72] text-[#77736D] text-justify [text-align-last:left] [hyphens:auto]">
                A celebration of two lives finding rhythm together, held in the laughter of
                family, the quiet anticipation and the moments that become memories. From the
                first shared glance to the warmth of loved ones gathered close.
              </p>
              <p className="mt-5 max-w-[550px] font-sans text-[14px] sm:text-[15px] leading-[1.72] text-[#77736D] text-justify [text-align-last:left] [hyphens:auto]">
                Every frame keeps their day honest, joyful and unmistakably theirs.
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
              ref={videoRef}
              src={FEATURED_FILM}
              controls
              autoPlay
              playsInline
              preload="auto"
              className="block max-h-[82vh] w-full object-contain"
            >
              Your browser does not support embedded video.
            </video>
          </div>
        </div>
      )}
    </>
  );
}
