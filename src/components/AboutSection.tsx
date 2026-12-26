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
    <section id="about" className="section-spacing bg-[#F7F5F2] text-[#4B4640]">
      <div className="page-gutter mx-auto w-full max-w-[1280px] lg:max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-7 lg:row-start-1">
            <div className="flex items-center gap-5 mb-4 sm:mb-5">
              <span className="text-[10px] md:text-[11px] font-subheading font-medium uppercase tracking-[0.24em] text-[#4B4640] whitespace-nowrap">
                ABOUT OSCAR
              </span>
              <span className="w-12 h-px bg-[#A8927B]/70" aria-hidden="true" />
            </div>

            <h2 className="font-silk font-extralight uppercase not-italic text-[#4B4640] text-[30px] sm:text-[40px] lg:text-[42px] xl:text-[44px] leading-[1.08] tracking-[0.01em]">
              PHOTOGRAPHING LOVE, AS IT UNFOLDS
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1" delayMs={120}>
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

          <div className="mt-0 sm:mt-2 lg:col-span-7 lg:col-start-1 lg:row-start-2">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-7 lg:gap-8 items-start">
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

              <Reveal className="sm:col-span-7 space-y-4 font-sans font-normal text-[13.5px] leading-[1.74] text-[#4B4640]/90" delayMs={140}>
                <p>
                  Every wedding holds a story worth remembering. At Oscar Wedding Company, we
                  capture the emotions, traditions and little moments that make each celebration
                  unique. Through heartfelt photography and cinematic films, we preserve every
                  story with genuine connection and honest storytelling.
                </p>
                <p>
                  Across Kerala, Kochi <span aria-hidden="true">|</span> Coimbatore{' '}
                  <span aria-hidden="true">|</span> Bengaluru and beyond, Oscar Wedding Company
                  captures each celebration with care.
                </p>
                <p>
                  We preserve every meaningful moment so you can return to the feeling of your
                  wedding day, long after it has passed.
                </p>
                <div className="pt-1">
                  <a
                    href="#films"
                    className="inline-flex items-center gap-5 min-h-[44px] text-[10.5px] font-sans font-medium uppercase tracking-[0.22em] text-[#4B4640] border-b border-[#2B2A28]/60 pb-2 hover:text-[#A8927B] hover:border-[#A8927B] transition-colors"
                  >
                    <span>OUR PERSPECTIVE</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.25]" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
