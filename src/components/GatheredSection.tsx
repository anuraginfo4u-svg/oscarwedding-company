import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { COUPLE_STORIES, type CoupleStory } from '../utils/coupleStories';
import { Reveal } from './Reveal';

const mainPageStories = [...COUPLE_STORIES];
[mainPageStories[0], mainPageStories[6]] = [mainPageStories[6], mainPageStories[0]];
[mainPageStories[1], mainPageStories[7]] = [mainPageStories[7], mainPageStories[1]];

interface GatheredSectionProps {
  onSelectCouple: (story: CoupleStory) => void;
  onExploreMore: () => void;
}

export function GatheredSection({ onSelectCouple, onExploreMore }: GatheredSectionProps) {
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = galleryRef.current;
    if (!node) return;

    const images = Array.from(node.querySelectorAll<HTMLImageElement>('img[data-lazy-src]'));
    const parallaxFrames = Array.from(
      node.querySelectorAll<HTMLDivElement>('[data-parallax-frame]'),
    );
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let observer: IntersectionObserver | undefined;
    let rafId = 0;

    const loadImage = (image: HTMLImageElement) => {
      const src = image.dataset.lazySrc;
      if (!src) return;
      image.src = src;
      image.removeAttribute('data-lazy-src');
    };

    if (typeof IntersectionObserver === 'undefined') {
      images.forEach(loadImage);
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              loadImage(entry.target as HTMLImageElement);
              observer?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '320px 0px', threshold: 0.01 },
      );

      images.forEach((image) => observer?.observe(image));
    }

    const updateParallax = () => {
      rafId = 0;
      const viewportCenter = window.innerHeight / 2;
      parallaxFrames.forEach((frame) => {
        const card = frame.parentElement;
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const denominator = viewportCenter + rect.height / 2;
        const progress =
          denominator > 0
            ? (rect.top + rect.height / 2 - viewportCenter) / denominator
            : 0;
        const clampedProgress = Math.max(-1, Math.min(1, progress));
        const offset = prefersReducedMotion ? 0 : -clampedProgress * 40;
        frame.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      });
    };

    const scheduleParallaxUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    if (!prefersReducedMotion) {
      window.addEventListener('scroll', scheduleParallaxUpdate, { passive: true });
      window.addEventListener('resize', scheduleParallaxUpdate, { passive: true });
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', scheduleParallaxUpdate);
      window.removeEventListener('resize', scheduleParallaxUpdate);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="stories"
      className="bg-[#FFFFFF] text-[#2B2A28] py-10 sm:py-14 md:py-16 lg:py-20"
    >
      <div className="w-full max-w-[1320px] mx-auto px-0 sm:px-5 md:px-6 lg:px-8">
        {/* Centered Header */}
        <Reveal className="text-center max-w-[660px] mx-auto px-6 sm:px-0 mb-8 sm:mb-8 lg:mb-10">
          <p className="text-[10px] md:text-[11px] font-subheading font-medium uppercase tracking-[0.26em] text-[#2B2A28]">
            OSCAR WEDDING COMPANY
          </p>
          <div className="w-8 h-px bg-[#E8E2DA] mx-auto mt-4 mb-1" aria-hidden="true" />
          <h2 className="font-silk font-extralight not-italic text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.08] text-[#2B2A28]">
            Gathered in Love
          </h2>
          <p className="mt-3.5 font-sans font-normal text-[13px] md:text-[14px] text-[#77736D] leading-relaxed">
            A collection of real weddings, real people and the moments that made their day truly theirs.
          </p>
        </Reveal>

        {/* Portrait-Oriented Couple Gallery Grid (2-up mobile, 3x3 tablet/desktop) */}
        <div
          ref={galleryRef}
          className="grid grid-cols-2 md:grid-cols-3 gap-x-3 gap-y-0 sm:gap-x-4 sm:gap-y-6 md:gap-x-6 md:gap-y-9"
        >
          {mainPageStories.map((story, index) => (
            <a
              key={story.slug}
              href={`/stories/${story.slug}`}
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                  return;
                }
                event.preventDefault();
                onSelectCouple(story);
              }}
              aria-label={`View ${story.name}'s wedding story`}
              className={[
                'group block w-full text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]',
                'md:mt-0',
                index === 1 ? 'mt-10 sm:mt-0' : '',
                index === 2 ? '-mt-2 sm:mt-0' : '',
                index === 3 ? 'mt-12 sm:mt-0' : '',
                index === 4 ? '-mt-4 sm:mt-0' : '',
                index === 5 ? 'mt-8 sm:mt-0' : '',
                index >= 6 ? 'mt-6 sm:mt-0' : '',
              ].join(' ')}
            >
              <div className="relative w-full overflow-hidden bg-[#F1ECE7] aspect-[2/3] sm:rounded-none">
                <div
                  data-parallax-frame
                  className="absolute inset-x-0 -inset-y-[16%] will-change-transform"
                >
                  <img
                    data-lazy-src={story.cover.src}
                    alt={story.cover.alt}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
                  />
                </div>
                <span className="pointer-events-none hidden sm:block absolute inset-x-2.5 sm:inset-x-4 bottom-2.5 sm:bottom-4 text-center font-tenor font-normal uppercase text-[13px] sm:text-[16px] md:text-[17.5px] tracking-[0.02em] text-[#FAF9F6] leading-tight drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                  {story.name}
                </span>
              </div>
              <span className="block sm:hidden min-h-[44px] pt-3 px-2 text-[12px] font-tenor font-normal uppercase tracking-[0.08em] text-[#2B2A28]">
                {story.name}
              </span>
            </a>
          ))}
        </div>

        {/* Centered CTA Link */}
        <div className="mt-8 sm:mt-10 lg:mt-12 text-center">
          <button
            type="button"
            onClick={onExploreMore}
            className="inline-flex items-center gap-5 min-h-[44px] text-[10.5px] font-sans font-medium uppercase tracking-[0.22em] text-[#2B2A28] border-b border-[#2B2A28]/60 pb-2 hover:text-[#A8927B] hover:border-[#A8927B] transition-colors"
          >
            <span>EXPLORE MORE STORIES</span>
            <ArrowRight className="w-4 h-4 stroke-[1.25]" />
          </button>
        </div>
      </div>
    </section>
  );
}
