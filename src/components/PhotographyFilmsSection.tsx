import {
  COLLAGE_SPREADS,
  formatSpreadCounter,
  type PhotoItem,
} from '../utils/gallery';
import { Reveal } from './Reveal';

interface PhotographyFilmsSectionProps {
  spreadIndex: number;
  onPrevSpread: () => void;
  onNextSpread: () => void;
  onSelectPhoto: (photo: PhotoItem) => void;
}

export function PhotographyFilmsSection({
  spreadIndex,
  onPrevSpread,
  onNextSpread,
  onSelectPhoto,
}: PhotographyFilmsSectionProps) {
  const spread = COLLAGE_SPREADS[spreadIndex] ?? COLLAGE_SPREADS[0];
  const isSecondSpread = spreadIndex === 1;

  return (
    <section
      id="films"
      className="relative z-10 bg-[#FAF9F6] text-[#2B2A28] pt-14 pb-8 sm:py-20 md:py-24 lg:pt-28 lg:pb-8"
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Centered Eyebrow & Two-Line Heading Above Collage */}
        <Reveal className="text-center max-w-[780px] mx-auto mb-9 sm:mb-10 lg:mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="w-10 h-px bg-[#E8E2DA]" aria-hidden="true" />
            <p className="text-[10px] md:text-[11px] font-subheading font-medium uppercase tracking-[0.26em] text-[#2B2A28]">
              OUR APPROACH
            </p>
            <span className="w-10 h-px bg-[#E8E2DA]" aria-hidden="true" />
          </div>

          <h2 className="font-silk font-extralight uppercase not-italic text-[23px] sm:text-[34px] lg:text-[40px] leading-[1.15] tracking-[0.02em] text-[#2B2A28]">
            <span className="block">THE WAY WE CAPTURE</span>
            <span className="block">YOUR WEDDING</span>
          </h2>
        </Reveal>

        {/* Asymmetric Reference Editorial Collage */}
        <Reveal delayMs={80}>
          <div
            key={spread.id}
            className="grid grid-cols-1 lg:grid-cols-[47.5%_19.5%_26.5%] lg:justify-between gap-8 sm:gap-10 lg:gap-0 items-start animate-hero-fade"
          >
            {/* Left Overlapping Collage Pair */}
            <div className="relative">
              <div className="relative flex justify-end">
                {/* Tall Main Golden-Light Couple Portrait */}
                <button
                  type="button"
                  onClick={() => onSelectPhoto(spread.tallLeft)}
                  aria-label={`View photograph: ${spread.tallLeft.title}`}
                  className="block w-[62%] sm:w-[60%] lg:w-[60%] overflow-hidden bg-[#F1ECE7] aspect-[409/622] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
                >
                  <img
                    src={spread.tallLeft.src}
                    alt={spread.tallLeft.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: spread.tallLeft.objectPosition ?? 'center center' }}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:hover:scale-[1.02]"
                  />
                </button>

                {/* Overlapping Far-Left Monochrome Architectural Frame */}
                <button
                  type="button"
                  onClick={() => onSelectPhoto(spread.overlayLeftBw)}
                  aria-label={`View photograph: ${spread.overlayLeftBw.title}`}
                  className="block w-[48%] sm:w-[46%] lg:w-[46.2%] absolute left-0 top-[17.5%] z-10 border-[3px] border-[#FAF9F6] bg-[#FAF9F6] overflow-hidden aspect-[315/380] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8927B]"
                >
                  <img
                    src={spread.overlayLeftBw.src}
                    alt={spread.overlayLeftBw.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: spread.overlayLeftBw.objectPosition ?? 'center center' }}
                    className={`w-full h-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:hover:scale-[1.02] ${
                      isSecondSpread ? 'grayscale contrast-105' : ''
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Center-Right Narrow Lamp Column + Aligned Description */}
            <div className="lg:pt-[48px] flex flex-col items-center lg:items-start">
              <button
                type="button"
                onClick={() => onSelectPhoto(spread.centerLamp)}
                aria-label={`View photograph: ${spread.centerLamp.title}`}
                className="block w-[56%] sm:w-[44%] lg:w-full overflow-hidden bg-[#F1ECE7] aspect-[275/360] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                <img
                  src={spread.centerLamp.src}
                  alt={spread.centerLamp.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: spread.centerLamp.objectPosition ?? 'center center' }}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:hover:scale-[1.02]"
                />
              </button>

              <p className="mt-5 lg:mt-6 font-sans font-normal text-[14.5px] md:text-[15.5px] leading-[1.58] text-[#2B2A28]/85 w-full max-w-[300px] lg:max-w-none text-justify [text-align-last:left] [hyphens:auto]">
                {spread.caption}
              </p>
            </div>

            {/* Far-Right Large Monochrome Couple Portrait */}
            <div className="lg:pt-[4px]">
              <button
                type="button"
                onClick={() => onSelectPhoto(spread.rightPortraitBw)}
                aria-label={`View photograph: ${spread.rightPortraitBw.title}`}
                className="block w-full max-w-[290px] sm:max-w-[360px] mx-auto lg:max-w-none overflow-hidden bg-[#F1ECE7] aspect-[4/4.8] lg:aspect-[378/550] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                <img
                  src={spread.rightPortraitBw.src}
                  alt={spread.rightPortraitBw.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: spread.rightPortraitBw.objectPosition ?? 'center 25%' }}
                  className={`w-full h-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:hover:scale-[1.02] ${
                    isSecondSpread ? 'grayscale contrast-105' : ''
                  }`}
                />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Centered Editorial Pagination Controls Beneath Collage */}
        <div className="mt-8 lg:mt-6 flex items-center justify-center gap-4 text-[12px] font-sans font-normal tracking-[0.22em] text-[#2B2A28] tabular-nums">
          <button
            type="button"
            onClick={onPrevSpread}
            aria-label="Previous photography spread"
            className="group inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#A8927B] hover:text-[#2B2A28] transition-colors focus-visible:outline-2 focus-visible:outline-[#A8927B]"
          >
            <svg
              width="22"
              height="10"
              viewBox="0 0 22 10"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300 ease-out group-hover:-translate-x-0.5"
            >
              <line x1="21" y1="5" x2="1.5" y2="5" stroke="currentColor" strokeWidth="1" />
              <path
                d="M5.5 1L1.25 5L5.5 9"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <span data-testid="collage-counter" aria-live="polite">
            {formatSpreadCounter(spreadIndex, COLLAGE_SPREADS.length)}
          </span>

          <button
            type="button"
            onClick={onNextSpread}
            aria-label="Next photography spread"
            className="group inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#A8927B] hover:text-[#2B2A28] transition-colors focus-visible:outline-2 focus-visible:outline-[#A8927B]"
          >
            <svg
              width="22"
              height="10"
              viewBox="0 0 22 10"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
            >
              <line x1="1" y1="5" x2="20.5" y2="5" stroke="currentColor" strokeWidth="1" />
              <path
                d="M16.5 1L20.75 5L16.5 9"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <div className="mt-8 h-px w-full bg-[#2B2A28]/25" aria-hidden="true" />
      </div>
    </section>
  );
}
