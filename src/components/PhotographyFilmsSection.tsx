import type { PhotoItem } from '../utils/gallery';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { ResponsiveImage } from './ResponsiveImage';

export const BEAUTY_IN_BETWEEN_PHOTOS: PhotoItem[] = [
  {
    id: 'beauty-beach-embrace',
    src: '/newsampleimgs/image.png',
    alt: 'A couple embracing beside the sea',
    title: 'A Quiet Embrace',
    location: 'Kerala, India',
    objectPosition: 'center center',
  },
  {
    id: 'beauty-story-grid',
    src: '/newsampleimgs/image copy.png',
    alt: 'A collection of candid wedding moments beside the sea',
    title: 'The Story in Pieces',
    location: 'Kerala, India',
    objectPosition: 'center center',
  },
  {
    id: 'beauty-beach-run',
    src: '/newsampleimgs/image copy 2.png',
    alt: 'A couple running hand in hand along a quiet beach',
    title: 'A Walk into Forever',
    location: 'Kerala, India',
    objectPosition: 'center center',
  },
  {
    id: 'beauty-beach-laugh',
    src: '/newsampleimgs/image copy 3.png',
    alt: 'A couple enjoying a carefree moment on the beach',
    title: 'A Little Laughter',
    location: 'Kerala, India',
    objectPosition: 'center center',
  },
  {
    id: 'beauty-beach-walk',
    src: '/newsampleimgs/image copy 4.png',
    alt: 'A couple walking together along the shoreline',
    title: 'Walking Together',
    location: 'Kerala, India',
    objectPosition: 'center center',
  },
  {
    id: 'beauty-shoes',
    src: '/newsampleimgs/image copy 5.png',
    alt: 'Wedding shoes resting on the beach',
    title: 'The Details Left Behind',
    location: 'Kerala, India',
    objectPosition: 'center center',
  },
  {
    id: 'beauty-beach-walk-two',
    src: '/newsampleimgs/image copy 6.png',
    alt: 'A couple holding hands while walking along the beach',
    title: 'Hand in Hand',
    location: 'Kerala, India',
    objectPosition: 'center center',
  },
  {
    id: 'beauty-beach-kiss',
    src: '/newsampleimgs/image copy 7.png',
    alt: 'A couple sharing a close kiss beside the sea',
    title: 'The Quiet Between',
    location: 'Kerala, India',
    objectPosition: 'center center',
  },
];

interface PhotographyFilmsSectionProps {
  onSelectPhoto: (photo: PhotoItem) => void;
  onExploreStories: () => void;
}

export function PhotographyFilmsSection({
  onSelectPhoto,
  onExploreStories,
}: PhotographyFilmsSectionProps) {
  const widePhoto = BEAUTY_IN_BETWEEN_PHOTOS[2];
  const closePhoto = BEAUTY_IN_BETWEEN_PHOTOS[7];

  return (
    <section
      id="films"
      aria-labelledby="photography-films-title"
      className="bg-[#F1ECE7] px-5 py-16 text-[#2B2A28] sm:px-8 sm:py-20 lg:px-[5vw] lg:py-24"
    >
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 xl:gap-24">
            <div className="grid grid-cols-[1fr_0.72fr] items-end gap-3 sm:gap-5">
              <button
                type="button"
                onClick={() => onSelectPhoto(widePhoto)}
                aria-label={`View photograph: ${widePhoto.title}`}
                className="group block w-full overflow-hidden bg-[#E5DED5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                <ResponsiveImage
                  src={widePhoto.src}
                  alt={widePhoto.alt}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1023px) 62vw, 48vw"
                  style={{ objectPosition: widePhoto.objectPosition }}
                  className="block aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out [@media(hover:hover)]:group-hover:scale-[1.025]"
                />
              </button>

              <button
                type="button"
                onClick={() => onSelectPhoto(closePhoto)}
                aria-label={`View photograph: ${closePhoto.title}`}
                className="group mb-8 block w-full overflow-hidden bg-[#E5DED5] sm:mb-12 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                <ResponsiveImage
                  src={closePhoto.src}
                  alt={closePhoto.alt}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1023px) 38vw, 28vw"
                  style={{ objectPosition: closePhoto.objectPosition }}
                  className="block aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out [@media(hover:hover)]:group-hover:scale-[1.025]"
                />
              </button>
            </div>

            <div className="max-w-[590px] lg:pb-10">
              <p className="font-subheading text-[10px] font-medium uppercase tracking-[0.28em] text-[#77736D] sm:text-[11px]">
                The beauty in between
              </p>
              <div className="mt-5 h-px w-12 bg-[#A8927B]/70" aria-hidden="true" />
              <h2
                id="photography-films-title"
                className="beauty-in-between-heading mt-6 font-silk font-extralight text-[clamp(2.25rem,5vw,5.1rem)] leading-[0.98] tracking-[-0.025em] text-[#2B2A28]"
              >
                Love lives in the pauses.
              </h2>
              <p className="mt-7 max-w-[540px] font-serif text-[15px] leading-[1.75] text-[#4D4841] sm:text-[16px]">
                Before the vows, after the laughter and in the glances no one else notices—
                this is where a wedding becomes deeply personal. We stay close to the rhythm
                of the day, preserving the tenderness, movement and honest connection that
                cannot be staged.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-7">
                <button
                  type="button"
                  onClick={onExploreStories}
                  className="inline-flex min-h-11 items-center gap-3 border-b border-[#2B2A28]/55 pb-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#2B2A28] transition-colors hover:border-[#A8927B] hover:text-[#A8927B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
                >
                  Explore stories
                  <ArrowRight className="h-4 w-4 stroke-[1.25]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

interface BeautyStoriesGalleryProps {
  onSelectPhoto: (photo: PhotoItem) => void;
}

export function BeautyStoriesGallery({ onSelectPhoto }: BeautyStoriesGalleryProps) {
  return (
    <section
      id="beauty-stories-gallery"
      aria-labelledby="beauty-stories-gallery-title"
      className="bg-[#FAF9F6] px-5 py-16 text-[#2B2A28] sm:px-8 sm:py-20 lg:px-[5vw] lg:py-24"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <p className="font-subheading text-[10px] font-medium uppercase tracking-[0.28em] text-[#77736D]">
              A story in photographs
            </p>
            <h2
              id="beauty-stories-gallery-title"
              className="beauty-in-between-heading mt-4 max-w-[780px] font-silk text-[clamp(2.4rem,4.5vw,4.5rem)] leading-[1] tracking-[-0.02em]"
            >
              The moments that made it theirs.
            </h2>
          </div>
          <p className="max-w-[390px] font-serif text-[14px] leading-[1.7] text-[#77736D]">
            An honest collection of movement, closeness and the quiet details that remain
            long after the celebration ends.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {BEAUTY_IN_BETWEEN_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onSelectPhoto(photo)}
              aria-label={`View photograph: ${photo.title}`}
              className={`group relative overflow-hidden bg-[#F1ECE7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B] ${
                index === 0 || index === 5
                  ? 'aspect-[4/5]'
                  : index === 1 || index === 6
                    ? 'aspect-square'
                    : 'aspect-[3/4]'
              }`}
            >
              <ResponsiveImage
                src={photo.src}
                alt={photo.alt}
                loading={index < 4 ? 'eager' : 'lazy'}
                decoding="async"
                sizes="(max-width: 767px) 50vw, 33vw"
                style={{ objectPosition: photo.objectPosition }}
                className="h-full w-full object-cover transition-transform duration-700 ease-out [@media(hover:hover)]:group-hover:scale-[1.025]"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B2A28]/55 to-transparent px-4 pb-4 pt-12 text-left font-sans text-[9px] font-medium uppercase tracking-[0.18em] text-white opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100">
                {photo.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
