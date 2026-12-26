import { ArrowLeft } from 'lucide-react';
import type { CouplePhoto, CoupleStory } from '../utils/coupleStories';
import { ResponsiveImage } from './ResponsiveImage';

interface CoupleStoryPageProps {
  story: CoupleStory;
  onBack: () => void;
}

export function CoupleStoryPage({ story, onBack }: CoupleStoryPageProps) {
  const isSureshReference = story.slug === 'suresh-samurthi';
  const columnCount = Math.min(3, Math.max(1, story.photos.length + 1));
  const photoColumns = Array.from({ length: columnCount }, () => [] as CouplePhoto[]);
  story.photos.forEach((photo, index) => {
    photoColumns[(index + 1) % columnCount].push(photo);
  });
  const desktopColumnsClass =
    columnCount === 1 ? 'md:grid-cols-1' : columnCount === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3';

  const renderPhotoColumn = (photos: CouplePhoto[]) => (
    <div className="space-y-4 sm:space-y-5">
      {photos.map((photo, index) => (
        <figure
          key={photo.file}
          className="w-full overflow-hidden bg-[#F1ECE7]"
        >
          <ResponsiveImage
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            sizes="(max-width: 767px) 50vw, 33vw"
            className="block h-auto w-full"
          />
        </figure>
      ))}
    </div>
  );

  return (
    <main className="section-spacing-bottom page-gutter couple-story-enter min-h-screen bg-[#FAF9F6] pt-5 text-[#4B4640] sm:pt-6 lg:pt-8">
      <div className="mx-auto max-w-[1320px]">
        <a
          href="/#stories"
          onClick={(event) => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
              return;
            }
            event.preventDefault();
            onBack();
          }}
          className="inline-flex min-h-11 items-center gap-2 text-[10px] font-sans font-medium uppercase tracking-[0.2em] text-[#4B4640] transition-colors hover:text-[#A8927B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
        >
          <ArrowLeft className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
          <span>Back to stories</span>
        </a>

        <header className="mx-auto mb-8 mt-5 max-w-[720px] text-center sm:mb-10 sm:mt-6">
          <p className="font-subheading text-[10px] font-medium uppercase tracking-[0.26em] text-[#77736D] sm:text-[11px]">
            OSCAR WEDDING COMPANY
          </p>
          <div className="mx-auto mb-1 mt-3 h-px w-8 bg-[#E8E2DA]" aria-hidden="true" />
          <h1 className="font-tenor text-[36px] font-normal leading-[1.08] sm:text-[48px] lg:text-[56px]">
            {story.name}
          </h1>
          <p className="mt-2.5 font-sans text-[13px] leading-relaxed text-[#77736D] sm:text-[14px]">
            A wedding story told in {story.photos.length + (isSureshReference ? 0 : 1)} photographs.
          </p>
        </header>

        {isSureshReference ? (
          <section
            aria-label={`${story.name} wedding photographs`}
            className="columns-1 gap-4 sm:columns-2 sm:gap-6 lg:columns-3 lg:gap-8"
          >
            {story.photos.map((photo) => (
              <figure key={photo.file} className="mb-4 break-inside-avoid bg-[#F1ECE7] sm:mb-6">
                <ResponsiveImage
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 639px) 100vw, 50vw"
                  className="block h-auto w-full"
                />
              </figure>
            ))}
          </section>
        ) : (
          <section
            aria-label={`${story.name} wedding photographs`}
            className={`grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:gap-x-6 md:gap-x-8 lg:gap-x-12 ${desktopColumnsClass}`}
          >
            <div className="col-span-2 md:col-span-1">
              <figure className="mb-10 mt-6 sm:mt-8 md:mb-12 md:mt-10">
                <div className="ml-[18%] aspect-[4/5] w-[62%] max-w-[270px] overflow-hidden bg-[#F1ECE7]">
                  <ResponsiveImage
                    src={story.cover.src}
                    alt={story.cover.alt}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    sizes="(max-width: 767px) 62vw, 270px"
                    className="block h-full w-full object-cover"
                  />
                </div>
                <figcaption className="ml-[18%] mt-2 w-[62%] max-w-[270px]">
                  <h2 className="couple-story-feature-script text-[30px] leading-none tracking-[0.02em] sm:text-[34px]">
                    {story.featureTitle}
                  </h2>
                  <p className="mt-1 font-serif text-[10px] leading-tight text-[#788365] sm:text-[11px]">
                    {story.featureSubtitle}
                  </p>
                  <p className="mt-3 font-sans text-[9px] leading-[1.55] text-[#858477] sm:text-[10px]">
                    {story.featureDescription}
                  </p>
                </figcaption>
              </figure>
              {renderPhotoColumn(photoColumns[0])}
            </div>

            {photoColumns.slice(1).map((photos, index) => (
              <div
                key={index}
                className={columnCount === 2 ? 'col-span-2 md:col-span-1' : ''}
              >
                {renderPhotoColumn(photos)}
              </div>
            ))}
          </section>
        )}

        <div className="mt-12 text-center sm:mt-16">
          <a
            href="/#stories"
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                return;
              }
              event.preventDefault();
              onBack();
            }}
            className="inline-flex min-h-11 items-center gap-2 border-b border-[#2B2A28]/50 pb-2 text-[10px] font-sans font-medium uppercase tracking-[0.2em] text-[#4B4640] transition-colors hover:border-[#A8927B] hover:text-[#A8927B]"
          >
            <ArrowLeft className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            <span>Back to stories</span>
          </a>
        </div>
      </div>
    </main>
  );
}
