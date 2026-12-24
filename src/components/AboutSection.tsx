import { ArrowRight } from 'lucide-react';
import type { PhotoItem } from '../utils/gallery';
import { Reveal } from './Reveal';
import { ResponsiveImage } from './ResponsiveImage';

interface AboutSectionProps {
  onSelectPhoto: (photo: PhotoItem) => void;
}

export const ABOUT_COUPLE_PHOTO: PhotoItem = {
  id: 'about-couple',
  src: '/newsampleimgs/Aboutimg2.png',
  alt: 'Bride holding a pink and white rose bouquet close to her face',
  title: 'A Bridal Portrait',
  location: 'Kerala, India',
  objectPosition: 'center center',
};

export const ABOUT_ARCH_PHOTO: PhotoItem = {
  id: 'about-ritual',
  src: '/newsampleimgs/Aboutimg.png',
  alt: 'Bride and groom standing together beneath a pink floral wedding arch',
  title: 'Beneath the Flower Arch',
  location: 'Kerala, India',
  objectPosition: 'center center',
};

export function AboutSection({ onSelectPhoto }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[#F7F5F2] text-[#2B2A28] py-14 sm:py-20 md:py-24 lg:py-28">
      <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:max-w-[1440px] lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Left 7 Columns: Headline + Asymmetric Bottom Couple & Copy */}
          <div className="lg:col-span-7">
            {/* Label + Large Headline */}
            <Reveal>
              <div className="flex items-center gap-5 mb-4 sm:mb-5">
                <span className="text-[10px] md:text-[11px] font-subheading font-medium uppercase tracking-[0.24em] text-[#2B2A28] whitespace-nowrap">
                  ABOUT OSCAR
                </span>
                <span className="w-12 h-px bg-[#A8927B]/70" aria-hidden="true" />
              </div>

              <h2 className="font-silk font-extralight uppercase not-italic text-[#2B2A28] text-[30px] sm:text-[40px] lg:text-[42px] xl:text-[44px] leading-[1.08] tracking-[0.01em]">
                PHOTOGRAPHING LOVE, AS IT UNFOLDS
              </h2>
            </Reveal>

            {/* Asymmetric Bottom-Left Couple Photo + Middle Copy */}
            <div className="mt-8 sm:mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-7 lg:gap-8 items-start">
              <Reveal className="hidden sm:block sm:col-span-5" delayMs={80}>
                <button
                  type="button"
                  onClick={() => onSelectPhoto(ABOUT_COUPLE_PHOTO)}
                  aria-label="View wedding photograph from About Oscar"
                  className="mx-auto block w-full max-w-[260px] overflow-hidden bg-[#F7F5F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B] sm:mx-0 sm:max-w-none"
                >
                  <ResponsiveImage
                    src={ABOUT_COUPLE_PHOTO.src}
                    alt={ABOUT_COUPLE_PHOTO.alt}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 640px) 100vw, 42vw"
                    style={{ objectPosition: ABOUT_COUPLE_PHOTO.objectPosition }}
                    className="w-full aspect-[4/5] object-contain transition-transform duration-700 ease-out [@media(hover:hover)]:hover:scale-[1.02]"
                  />
                </button>
              </Reveal>

              <Reveal className="sm:col-span-7 space-y-4 font-sans font-normal text-[13.5px] leading-[1.74] text-[#2B2A28]/90" delayMs={140}>
                <p>
                  Across Kochi, Coimbatore, Bengaluru and beyond, Oscar is a Wedding Photography
                  &amp; Cinematic Film Studio drawn to the beauty of genuine connection, thoughtful
                  artistry and stories that deserve to be remembered. We document celebrations with
                  an instinct for the moments that matter, finding beauty in the grand, the intimate
                  and the unexpected.
                </p>
                <p>
                  From the anticipation of getting ready to the last embrace of the evening, our
                  approach is to let every story unfold naturally — preserving not just how it looked,
                  but how it felt to be there.
                </p>
                <div className="pt-1">
                  <a
                    href="#films"
                    className="inline-flex items-center gap-5 min-h-[44px] text-[10.5px] font-sans font-medium uppercase tracking-[0.22em] text-[#2B2A28] border-b border-[#2B2A28]/60 pb-2 hover:text-[#A8927B] hover:border-[#A8927B] transition-colors"
                  >
                    <span>OUR PERSPECTIVE</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.25]" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right 5 Columns: Tall Wedding Photograph aligned to shared container edge */}
          <Reveal className="lg:col-span-5" delayMs={120}>
            <button
              type="button"
              onClick={() => onSelectPhoto(ABOUT_ARCH_PHOTO)}
              aria-label={`View photograph: ${ABOUT_ARCH_PHOTO.title}`}
              className="block w-full overflow-hidden bg-[#F7F5F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
            >
              <ResponsiveImage
                src={ABOUT_ARCH_PHOTO.src}
                alt={ABOUT_ARCH_PHOTO.alt}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 640px) 100vw, 42vw"
                style={{ objectPosition: ABOUT_ARCH_PHOTO.objectPosition }}
                className="w-full aspect-[5/4] sm:aspect-[262/319] object-cover transition-transform duration-700 ease-out [@media(hover:hover)]:hover:scale-[1.015]"
              />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
