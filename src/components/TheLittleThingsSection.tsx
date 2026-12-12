import { LITTLE_THINGS_PHOTOS, type PhotoItem } from '../utils/gallery';
import { Reveal } from './Reveal';
import { ResponsiveImage } from './ResponsiveImage';

interface TheLittleThingsSectionProps {
  onSelectPhoto: (photo: PhotoItem) => void;
}

export function TheLittleThingsSection({ onSelectPhoto }: TheLittleThingsSectionProps) {
  const [leftOuter, leftInner, rightInner, rightOuter] = LITTLE_THINGS_PHOTOS;

  return (
    <section
      id="little-things"
      aria-labelledby="little-things-heading"
      className="bg-[#FFFFFF] text-[#2B2A28] py-12 sm:pb-28 sm:pt-16 md:pb-32 md:pt-20 lg:pb-12"
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr_1fr_1fr] gap-x-3.5 gap-y-5 sm:gap-x-5 lg:gap-x-3.5 lg:gap-y-0 items-start">
            {/* Far Left Tall Portrait */}
            <div className="lg:mt-0">
              <button
                type="button"
                onClick={() => onSelectPhoto(leftOuter)}
                aria-label={`View photograph: ${leftOuter.title}`}
                className="group block w-full overflow-hidden bg-[#FFFFFF] aspect-[10/15] lg:aspect-[10/15.2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                <ResponsiveImage
                  src={leftOuter.src}
                  alt={leftOuter.alt}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1023px) 50vw, 18vw"
                  style={{ objectPosition: leftOuter.objectPosition ?? 'center 30%' }}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
                />
              </button>
            </div>

            {/* Inner Left Staggered Portrait */}
            <div className="mt-5 sm:mt-6 lg:mt-10">
              <button
                type="button"
                onClick={() => onSelectPhoto(leftInner)}
                aria-label={`View photograph: ${leftInner.title}`}
                className="group block w-full overflow-hidden bg-[#FFFFFF] aspect-[10/15] lg:aspect-[10/15.2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                <ResponsiveImage
                  src={leftInner.src}
                  alt={leftInner.alt}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1023px) 50vw, 14vw"
                  style={{ objectPosition: leftInner.objectPosition ?? 'center 25%' }}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
                />
              </button>
            </div>

            {/* Center Editorial Statement */}
            <div className="order-first lg:order-none col-span-2 lg:col-span-1 lg:self-center text-center px-2 sm:px-8 lg:px-6 xl:px-8 mb-3 sm:mb-5 lg:mb-0">
              <h2
                id="little-things-heading"
                className="text-[10px] md:text-[10.5px] font-sans font-semibold uppercase tracking-[0.22em] text-[#2B2A28]/85"
              >
                MORE THAN A MEMORY
              </h2>

              <p className="mt-6 sm:mt-7 font-sans font-normal text-[14.5px] sm:text-[15px] lg:text-[14.5px] xl:text-[15px] leading-[1.8] text-[#77736D] max-w-[390px] mx-auto">
                The beauty of a wedding is found not only in what unfolds, but in what you feel. In the people around you, the moments you never planned, and the memories that become part of your story.
              </p>

              <div className="mt-5 sm:mt-6 lg:mt-5">
                <a
                  href="#stories"
                  className="group inline-flex items-center gap-3.5 min-h-[44px] text-[11.5px] font-sans font-normal text-[#2B2A28] border-b border-[#A8927B]/70 pb-1.5 hover:text-[#A8927B] hover:border-[#A8927B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
                >
                  <span>Meet Oscar Team</span>
                  <svg
                    width="15"
                    height="10"
                    viewBox="0 0 16 10"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                  >
                    <line x1="1" y1="5" x2="14.5" y2="5" stroke="currentColor" strokeWidth="1.15" />
                    <path
                      d="M11 1.5L14.75 5L11 8.5"
                      stroke="currentColor"
                      strokeWidth="1.15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Inner Right Staggered Portrait */}
            <div className="lg:mt-[56px]">
              <button
                type="button"
                onClick={() => onSelectPhoto(rightInner)}
                aria-label={`View photograph: ${rightInner.title}`}
                className="group block w-full overflow-hidden bg-[#FFFFFF] aspect-[10/15] lg:aspect-[10/15.2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                <ResponsiveImage
                  src={rightInner.src}
                  alt={rightInner.alt}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1023px) 50vw, 14vw"
                  style={{ objectPosition: rightInner.objectPosition ?? 'center center' }}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
                />
              </button>
            </div>

            {/* Far Right Monochrome Portrait */}
            <div className="mt-5 sm:mt-6 lg:mt-0">
              <button
                type="button"
                onClick={() => onSelectPhoto(rightOuter)}
                aria-label={`View photograph: ${rightOuter.title}`}
                className="group block w-full overflow-hidden bg-[#FFFFFF] aspect-[10/15] lg:aspect-[10/15.2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                <ResponsiveImage
                  src={rightOuter.src}
                  alt={rightOuter.alt}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1023px) 50vw, 18vw"
                  style={{ objectPosition: rightOuter.objectPosition ?? 'center 24%' }}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
                />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
