import { ArrowRight } from 'lucide-react';
import type { PhotoItem } from '../utils/gallery';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  onSelectPhoto: (photo: PhotoItem) => void;
}

export const ABOUT_COUPLE_PHOTO: PhotoItem = {
  id: 'about-couple',
  src: '/images/01%20insta_.jpg',
  alt: 'Bride in a bright sari holding a pink lotus bouquet beside the groom at a lotus pond',
  title: 'Lotus Field Romance',
  location: 'Kerala, India',
  objectPosition: 'center center',
};

export const ABOUT_ARCH_PHOTO: PhotoItem = {
  id: 'about-architecture',
  src: '/images/03%20insta_.jpg',
  alt: 'Bride offering a lotus flower to the groom seated beside a lotus pond',
  title: 'A Shared Moment',
  location: 'Kerala, India',
  objectPosition: 'center center',
};

export function AboutSection({ onSelectPhoto }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[#F1ECE7] text-[#2B2A28] py-14 sm:py-20 md:py-24 lg:py-28">
      <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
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
                FRAMING MODERN
                <br />
                LOVE IN TIMELESS WAYS
              </h2>
            </Reveal>

            {/* Asymmetric Bottom-Left Couple Photo + Middle Copy */}
            <div className="mt-8 sm:mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-7 lg:gap-8 items-start">
              <Reveal className="hidden sm:block sm:col-span-5" delayMs={80}>
                <button
                  type="button"
                  onClick={() => onSelectPhoto(ABOUT_COUPLE_PHOTO)}
                  aria-label="View couple portrait from About Oscar"
                  className="mx-auto block w-full max-w-[260px] overflow-hidden bg-[#F1ECE7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B] sm:mx-0 sm:max-w-none"
                >
                  <img
                    src={ABOUT_COUPLE_PHOTO.src}
                    alt={ABOUT_COUPLE_PHOTO.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: ABOUT_COUPLE_PHOTO.objectPosition }}
                    className="w-full aspect-[184/206] object-cover transition-transform duration-700 ease-out [@media(hover:hover)]:hover:scale-[1.02]"
                  />
                </button>
              </Reveal>

              <Reveal className="sm:col-span-7 space-y-4 font-sans font-normal text-[13.5px] leading-[1.74] text-[#2B2A28]/90" delayMs={140}>
                <p>
                  Based in Kerala, Oscar is a wedding photography and film studio passionate about
                  documenting celebrations with a contemporary eye and a deep respect for tradition.
                </p>
                <p>
                  We create honest, emotional and artful visual stories — blending the beauty of
                  culture with a modern storytelling approach.
                </p>
                <p>
                  From intimate gatherings to grand weddings, we capture the moments, people and
                  emotions that make each celebration truly unique.
                </p>
                <div className="pt-1">
                  <a
                    href="#films"
                    className="inline-flex items-center gap-5 min-h-[44px] text-[10.5px] font-sans font-medium uppercase tracking-[0.22em] text-[#2B2A28] border-b border-[#2B2A28]/60 pb-2 hover:text-[#A8927B] hover:border-[#A8927B] transition-colors"
                  >
                    <span>OUR APPROACH</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.25]" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right 5 Columns: Tall Architectural Photograph aligned to shared container edge */}
          <Reveal className="lg:col-span-5" delayMs={120}>
            <button
              type="button"
              onClick={() => onSelectPhoto(ABOUT_ARCH_PHOTO)}
              aria-label="View architectural sunlight photograph"
              className="block w-full overflow-hidden bg-[#F1ECE7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
            >
              <img
                src={ABOUT_ARCH_PHOTO.src}
                alt={ABOUT_ARCH_PHOTO.alt}
                loading="lazy"
                decoding="async"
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
