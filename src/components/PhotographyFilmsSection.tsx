import {
  COLLAGE_SPREADS,
  formatSpreadCounter,
  type PhotoItem,
} from '../utils/gallery';
import { ResponsiveImage } from './ResponsiveImage';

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
  const progress = ((spreadIndex + 1) / COLLAGE_SPREADS.length) * 100;

  return (
    <section
      id="films"
      aria-labelledby="photography-films-title"
      className="photography-films-section"
    >
      <div className="photography-films-container">
        <div
          key={spread.id}
          className="photography-films-layout animate-hero-fade"
        >
          <div className="photography-films-visual">
            <span className="photography-films-vertical-label">
              LOVE WE GET
            </span>
            <button
              type="button"
              onClick={() => onSelectPhoto(spread.tallLeft)}
              aria-label={`View photograph: ${spread.tallLeft.title}`}
              className="photography-films-photo-button group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
            >
              <ResponsiveImage
                src={spread.tallLeft.src}
                alt={spread.tallLeft.alt}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 767px) 100vw, 40vw"
                style={{ objectPosition: spread.tallLeft.objectPosition ?? 'center center' }}
                className="photography-films-photo grayscale transition-transform duration-700 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
              />
            </button>
          </div>

          <div className="photography-films-content">
            <span
              aria-hidden="true"
              className="photography-films-quote"
            >
              “
            </span>

            <h2
              id="photography-films-title"
              className="photography-films-heading"
            >
              {spread.heading}
            </h2>

            <p className="photography-films-description">
              {spread.caption}
            </p>

            <div className="photography-films-meta-row">
              <p className="photography-films-section-label">
                OUR PERSPECTIVE
              </p>

              <div className="photography-films-controls">
                <span
                  data-testid="collage-counter"
                  aria-live="polite"
                  className="photography-films-counter"
                >
                  {formatSpreadCounter(spreadIndex, COLLAGE_SPREADS.length)}
                </span>

                <button
                  type="button"
                  onClick={onPrevSpread}
                  aria-label="Previous photography spread"
                  className="photography-films-arrow group focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#A8927B]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-x-0.5"
                  >
                    <path
                      d="M14.75 9H3.25M3.25 9l4.25-4.25M3.25 9l4.25 4.25"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={onNextSpread}
                  aria-label="Next photography spread"
                  className="photography-films-arrow group focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#A8927B]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    <path
                      d="M3.25 9h11.5M14.75 9 10.5 4.75M14.75 9 10.5 13.25"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div
              role="progressbar"
              aria-label="Photography slide progress"
              aria-valuemin={1}
              aria-valuemax={COLLAGE_SPREADS.length}
              aria-valuenow={spreadIndex + 1}
              className="photography-films-progress"
            >
              <div
                className="photography-films-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
