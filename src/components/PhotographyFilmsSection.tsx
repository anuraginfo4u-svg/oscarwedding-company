import type { PhotoItem } from '../utils/gallery';
import { ResponsiveImage } from './ResponsiveImage';

const KISS_PHOTO: PhotoItem = {
  id: 'kiss-editorial',
  src: '/Couplesimg/kiss.png',
  alt: 'Bride and groom sharing a quiet kiss beside the sea',
  title: 'A Quiet Kiss',
  location: 'Kerala, India',
  objectPosition: 'center 42%',
};

interface PhotographyFilmsSectionProps {
  spreadIndex: number;
  onSelectPhoto: (photo: PhotoItem) => void;
  onOpenInquiry: () => void;
}

export function PhotographyFilmsSection({
  onSelectPhoto,
  onOpenInquiry,
}: PhotographyFilmsSectionProps) {
  return (
    <section
      id="films"
      aria-labelledby="photography-films-title"
      className="photography-films-section"
    >
      <div className="photography-films-container">
        <div
          key={KISS_PHOTO.id}
          className="photography-films-layout animate-hero-fade"
        >
          <div className="photography-films-visual">
            <button
              type="button"
              onClick={() => onSelectPhoto(KISS_PHOTO)}
              aria-label={`View photograph: ${KISS_PHOTO.title}`}
              className="photography-films-photo-button group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
            >
              <ResponsiveImage
                src={KISS_PHOTO.src}
                alt={KISS_PHOTO.alt}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 767px) 100vw, 40vw"
                style={{ objectPosition: KISS_PHOTO.objectPosition ?? 'center center' }}
                className="photography-films-photo transition-transform duration-700 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
              />
            </button>
          </div>

          <div className="photography-films-content">
            <p className="photography-films-eyebrow">
              THE BEAUTY IN BETWEEN
            </p>

            <h2
              id="photography-films-title"
              className="photography-films-heading"
            >
              <span className="photography-films-heading-row">
                Where a single gesture
              </span>
              <span className="photography-films-heading-line">
                holds a lifetime of feeling
              </span>
            </h2>

            <div className="photography-films-bottom-row">
              <p className="photography-films-description">
                <span className="photography-films-drop-cap">I</span>
                n a tender kiss, a burst of laughter, or a quiet look across the room,
                the heart of a wedding reveals itself. We follow those natural moments
                with care, preserving the joy, closeness and honest emotion that make
                your story entirely your own.
              </p>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="photography-films-cta focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                INQUIRE NOW
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
