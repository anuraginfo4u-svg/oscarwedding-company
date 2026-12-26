import { useEffect, useRef } from 'react';
import { computeParallaxOffset } from '../utils/gallery';
import { ResponsiveImage } from './ResponsiveImage';

export function PinnedInterludeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const banner = bannerRef.current;
    const img = imgRef.current;
    if (!section || !banner || !img) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      img.style.transform = 'translate3d(0, 0px, 0)';
      return;
    }

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const bannerHeight = banner.offsetHeight;
      const offset = computeParallaxOffset(rect.top, window.innerHeight, bannerHeight);
      img.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="interlude"
      aria-label="Cinematic wedding moment"
      className="relative w-full h-[220px] sm:h-[260px] md:h-[300px] lg:h-[340px]"
    >
      <div
        ref={bannerRef}
        data-testid="interlude-sticky-frame"
        className="relative w-full h-full overflow-hidden bg-[#F1ECE7]"
      >
        <ResponsiveImage
          ref={imgRef}
          src="/images/HD%20%20(1).jpg"
          alt="Bride with fresh jasmine flowers leaning softly against groom in warm golden sunlight"
          loading="lazy"
          fetchPriority="low"
          decoding="async"
          sizes="100vw"
          className="relative -top-[24%] block w-full h-[148%] object-cover object-[center_41%] grayscale brightness-[0.82] will-change-transform"
        />
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center">
          <p className="font-serif font-light text-[20px] sm:text-[26px] lg:text-[36px] uppercase tracking-[0.16em] sm:tracking-[0.22em] lg:tracking-[0.3em] text-[#FAF9F6]">
            WEDDING STORIES
          </p>
          <span className="mt-5 h-px w-9 bg-[#FAF9F6]/85" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
