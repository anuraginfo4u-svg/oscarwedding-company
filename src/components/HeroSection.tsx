import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { HERO_SLIDES, stepIndex, type PhotoItem } from '../utils/gallery';
import { ResponsiveImage } from './ResponsiveImage';

const LEFT_NAV = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT US', href: '#about' },
];

const LOCATIONS_NAV = { label: 'LOCATIONS', href: '/locations' };
const PHOTOS_NAV = { label: 'PHOTOS', href: '#stories' };
const FILMS_NAV = { label: 'FILMS', href: '#films' };
const CONTACT_NAV = { label: 'CONTACT', href: '#contact' };
const RIGHT_NAV = [PHOTOS_NAV, FILMS_NAV, CONTACT_NAV];
const LOCATION_CITIES = [
  { label: 'Kerala', href: '/locations#kerala' },
  { label: 'Bengaluru', href: '/locations#bengaluru' },
  { label: 'Tamil Nadu', href: '/locations#tamil-nadu' },
];

interface HeroSlide {
  id: string;
  fallbackSrc: string;
  srcSet: string;
  sourceType?: 'image/png' | 'image/webp';
  width: number;
  height: number;
  objectPosition: string;
  heading: string;
  subtitle: string;
}

function HeroSlideCaption({
  slide,
  index,
  className,
  isHidden,
}: {
  slide: HeroSlide;
  index: number;
  className: string;
  isHidden: boolean;
}) {
  return (
    <div className={`hero-slide-caption pointer-events-none ${className}`} aria-hidden={isHidden}>
      <div className="pointer-events-none absolute inset-x-5 top-[68%] z-10 text-center max-h-[700px]:top-[60%] sm:inset-x-16 sm:top-[68%] md:top-1/2">
        <div className="pointer-events-auto mx-auto flex max-w-5xl flex-col items-center">
          <h1 className="hero-slide-heading hero-slide-text relative -translate-y-1/2 font-silk text-[clamp(2.6rem,11vw,3.1rem)] font-extralight leading-[0.98] tracking-[-0.025em] text-white md:text-[63px]">
            {slide.heading}
          </h1>
          <p className={`hero-slide-text mt-6 hidden max-w-2xl font-sans text-[9px] font-medium tracking-[0.12em] text-white sm:mt-7 sm:block sm:text-[11px] sm:tracking-[0.18em] lg:-mt-6 ${
            index === 0 ? 'uppercase tracking-[0.2em] sm:tracking-[0.28em]' : 'leading-relaxed'
          }`}>
            {slide.subtitle}
          </p>
          <a
            href="#stories"
            tabIndex={isHidden ? -1 : undefined}
            className="pointer-events-auto mt-8 hidden h-12 w-[200px] max-w-[calc(100vw-2rem)] shrink-0 items-center justify-center whitespace-nowrap border border-white/80 px-0 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-[#24221f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-10 sm:inline-flex sm:text-[10px] sm:tracking-[0.2em] lg:hidden"
          >
            Explore our work <span className="ml-3 text-base leading-none" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-5 bottom-[calc(env(safe-area-inset-bottom)_+_8rem)] z-10 flex h-12 items-center justify-center text-center sm:hidden">
        <p className={`hero-slide-text font-sans text-[11px] font-medium tracking-[0.12em] text-white ${
          index === 0 ? 'uppercase tracking-[0.2em]' : 'leading-relaxed'
        }`}>
          {slide.subtitle}
        </p>
      </div>
      <a
        href="#stories"
        tabIndex={isHidden ? -1 : undefined}
        className="pointer-events-auto absolute bottom-[calc(env(safe-area-inset-bottom)_+_5rem)] left-1/2 z-10 inline-flex h-10 w-[170px] max-w-[calc(100vw-2rem)] -translate-x-1/2 shrink-0 items-center justify-center whitespace-nowrap border border-white/80 px-0 font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-[#24221f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:hidden"
      >
        Explore our work <span className="ml-2 text-sm leading-none" aria-hidden="true">→</span>
      </a>
    </div>
  );
}

const createHeroSrcSet = (name: string, widths: number[]) =>
  widths.map((width) => `/Heroimages/${name}-${width}.webp ${width}w`).join(', ');

const DESKTOP_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'desktop-1',
    fallbackSrc: '/Heroimages/desktop1.png',
    srcSet: createHeroSrcSet('desktop1', [480, 960, 1600]),
    width: 1672,
    height: 941,
    objectPosition: 'center center',
    heading: 'Love, Through Oscar',
    subtitle: 'MADE OF LOVE, CAPTURED BY OSCAR.',
  },
  {
    id: 'desktop-2',
    fallbackSrc: '/Heroimages/desktop2updated.png',
    srcSet: '/Heroimages/desktop2updated.png 1920w',
    sourceType: 'image/png',
    width: 1920,
    height: 1080,
    objectPosition: 'center center',
    heading: 'Timeless Love',
    subtitle: 'Two hearts. One promise.',
  },
  {
    id: 'desktop-3',
    fallbackSrc: '/Heroimages/desktop3.png',
    srcSet: createHeroSrcSet('desktop3', [480, 960, 1600]),
    width: 1671,
    height: 941,
    objectPosition: 'center center',
    heading: 'Sacred Blessing',
    subtitle: 'Family blesses their beginning.',
  },
  {
    id: 'desktop-4',
    fallbackSrc: '/Heroimages/desktop4.png',
    srcSet: createHeroSrcSet('desktop4', [480, 960, 1600]),
    width: 1672,
    height: 941,
    objectPosition: 'center center',
    heading: 'Bridal Bloom',
    subtitle: 'Quiet joy in bloom.',
  },
  {
    id: 'desktop-5',
    fallbackSrc: '/Heroimages/desktop5.png',
    srcSet: createHeroSrcSet('desktop5', [480, 960, 1600]),
    width: 1672,
    height: 941,
    objectPosition: 'center center',
    heading: "' Her Smile '",
    subtitle: 'Joy, beautifully unposed.',
  },
];

const MOBILE_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'mobile-1',
    fallbackSrc: '/Heroimages/mobile1.png',
    srcSet: createHeroSrcSet('mobile1', [480, 960, 1021]),
    width: 1021,
    height: 1280,
    objectPosition: 'center 44%',
    heading: 'Love, Through Oscar',
    subtitle: 'MADE OF LOVE, CAPTURED BY OSCAR.',
  },
  {
    id: 'mobile-2',
    fallbackSrc: '/Heroimages/mobile2.png',
    srcSet: createHeroSrcSet('mobile2', [480, 960, 1021]),
    width: 1021,
    height: 1280,
    objectPosition: 'center 42%',
    heading: 'Timeless Love',
    subtitle: 'Two hearts. One promise.',
  },
  {
    id: 'mobile-3',
    fallbackSrc: '/Heroimages/mobile3.png',
    srcSet: createHeroSrcSet('mobile3', [480, 720]),
    width: 720,
    height: 903,
    objectPosition: 'center 48%',
    heading: 'Sacred Blessing',
    subtitle: 'Family blesses their beginning.',
  },
  {
    id: 'mobile-4',
    fallbackSrc: '/Heroimages/mobile4.png',
    srcSet: createHeroSrcSet('mobile4', [480, 960, 1200]),
    width: 1200,
    height: 1800,
    objectPosition: 'center 38%',
    heading: 'Bridal Bloom',
    subtitle: 'Quiet joy in bloom.',
  },
  {
    id: 'mobile-5',
    fallbackSrc: '/Heroimages/desktop5.png',
    srcSet: createHeroSrcSet('desktop5', [480, 960, 1600]),
    width: 1672,
    height: 941,
    objectPosition: 'center center',
    heading: "' Her Smile '",
    subtitle: 'Joy, beautifully unposed.',
  },
];

export const HERO_PHOTO: PhotoItem = HERO_SLIDES[0].photo;
const HERO_AUTOPLAY_INTERVAL_MS = 7000;

export function HeroSection() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [displayedSlideIndex, setDisplayedSlideIndex] = useState(0);
  const [incomingSlideIndex, setIncomingSlideIndex] = useState<number | null>(null);
  const [isIncomingVisible, setIsIncomingVisible] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'next' | 'previous'>('next');
  const [isDesktop, setIsDesktop] = useState(() =>
    window.matchMedia('(min-width: 1024px)').matches,
  );
  const [locationsOpen, setLocationsOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const heroFrameRef = useRef<HTMLDivElement>(null);
  const locationsMenuRef = useRef<HTMLDivElement>(null);
  const mobileLocationsMenuRef = useRef<HTMLDivElement>(null);
  const heroSlides = isDesktop ? DESKTOP_HERO_SLIDES : MOBILE_HERO_SLIDES;
  const activeSlide = heroSlides[activeSlideIndex] ?? heroSlides[0];
  const displayedSlide = heroSlides[displayedSlideIndex] ?? heroSlides[0];
  const incomingSlide = incomingSlideIndex === null ? null : heroSlides[incomingSlideIndex] ?? null;

  useEffect(() => {
    const desktopMedia = window.matchMedia('(min-width: 1024px)');
    const handleDesktopChange = () => setIsDesktop(desktopMedia.matches);
    desktopMedia.addEventListener('change', handleDesktopChange);
    return () => desktopMedia.removeEventListener('change', handleDesktopChange);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !locationsMenuRef.current?.contains(target) &&
        !mobileLocationsMenuRef.current?.contains(target)
      ) {
        setLocationsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLocationsOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setActiveSlideIndex((prev) => Math.min(prev, heroSlides.length - 1));
    setDisplayedSlideIndex((prev) => Math.min(prev, heroSlides.length - 1));
  }, [heroSlides.length]);

  useEffect(() => {
    if (activeSlideIndex === displayedSlideIndex) {
      setIncomingSlideIndex(null);
      setIsIncomingVisible(false);
      return;
    }

    let cancelled = false;
    const image = new Image();
    image.decoding = 'async';
    image.sizes = '100vw';
    image.srcset = activeSlide.srcSet;
    image.src = activeSlide.fallbackSrc;

    void image.decode().then(
      () => {
        if (!cancelled) {
          setIsIncomingVisible(false);
          setIncomingSlideIndex(activeSlideIndex);
        }
      },
      () => {
        if (!cancelled) {
          setIsIncomingVisible(false);
          setIncomingSlideIndex(activeSlideIndex);
        }
      },
    );

    return () => {
      cancelled = true;
    };
  }, [activeSlide, activeSlideIndex, displayedSlideIndex]);

  useEffect(() => {
    if (incomingSlideIndex === null) return;

    const frameId = window.requestAnimationFrame(() => setIsIncomingVisible(true));
    return () => window.cancelAnimationFrame(frameId);
  }, [incomingSlideIndex]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timeoutId = window.setTimeout(() => {
      setSlideDirection('next');
      setActiveSlideIndex((prev) => stepIndex(prev, 1, heroSlides.length));
    }, HERO_AUTOPLAY_INTERVAL_MS);

    return () => window.clearTimeout(timeoutId);
  }, [activeSlideIndex, heroSlides.length]);

  useEffect(() => {
    const frame = heroFrameRef.current;
    if (!frame) return;

    const desktopMedia = window.matchMedia('(min-width: 1024px)');
    const reducedMotionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      if (!desktopMedia.matches) {
        frame.style.transform = 'translate3d(0, 0, 0)';
        return;
      }
      if (reducedMotionMedia.matches) {
        frame.style.transform = 'translate3d(0, 0, 0)';
        return;
      }

      const progress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
      const offset = progress * 110;
      frame.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    };

    const scheduleParallaxUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateParallax);
    };

    const resetParallax = () => {
      if (!desktopMedia.matches) frame.style.transform = 'translate3d(0, 0, 0)';
      scheduleParallaxUpdate();
    };

    updateParallax();
    window.addEventListener('scroll', scheduleParallaxUpdate, { passive: true });
    window.addEventListener('resize', scheduleParallaxUpdate, { passive: true });
    desktopMedia.addEventListener('change', resetParallax);
    reducedMotionMedia.addEventListener('change', resetParallax);

    return () => {
      window.removeEventListener('scroll', scheduleParallaxUpdate);
      window.removeEventListener('resize', scheduleParallaxUpdate);
      desktopMedia.removeEventListener('change', resetParallax);
      reducedMotionMedia.removeEventListener('change', resetParallax);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePrevSlide = () => {
    setSlideDirection('previous');
    setActiveSlideIndex((prev) => stepIndex(prev, -1, heroSlides.length));
  };

  const handleNextSlide = () => {
    setSlideDirection('next');
    setActiveSlideIndex((prev) => stepIndex(prev, 1, heroSlides.length));
  };

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX === 'number') {
      const deltaX = endX - touchStartX.current;
      if (deltaX <= -45) handleNextSlide();
      else if (deltaX >= 45) handlePrevSlide();
    }
    touchStartX.current = null;
  };
  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#171713] text-white"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div ref={heroFrameRef} className="absolute -inset-y-[10%] inset-x-0 origin-center will-change-transform">
        <div
          key={`displayed-${displayedSlide.id}`}
          className={`hero-image-layer${incomingSlideIndex === null ? '' : ` hero-image-layer--outgoing-${slideDirection}`}`}
        >
          <picture className="contents">
            <source
              media={isDesktop ? '(min-width: 1024px)' : '(max-width: 1023px)'}
              type={displayedSlide.sourceType ?? 'image/webp'}
              srcSet={displayedSlide.srcSet}
              sizes="100vw"
            />
            <img
              src={displayedSlide.fallbackSrc}
              alt=""
              aria-hidden="true"
              loading="eager"
              fetchPriority={displayedSlideIndex === 0 ? 'high' : 'auto'}
              decoding="async"
              sizes="100vw"
              width={displayedSlide.width}
              height={displayedSlide.height}
              style={{
                objectPosition: displayedSlide.objectPosition,
                filter:
                  displayedSlide.id === 'desktop-5' || displayedSlide.id === 'mobile-5'
                    ? 'grayscale(1)'
                    : undefined,
              }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
          </picture>
        </div>
        {incomingSlide && incomingSlideIndex !== displayedSlideIndex && (
          <div
            key={`incoming-${incomingSlide.id}`}
            className={`hero-image-layer hero-image-layer--incoming-${slideDirection}${isIncomingVisible ? ' hero-image-layer--visible' : ''}`}
            onTransitionEnd={(event) => {
              if (event.propertyName !== 'transform' || incomingSlideIndex === null) return;
              setDisplayedSlideIndex(incomingSlideIndex);
              setIncomingSlideIndex((current) =>
                current === incomingSlideIndex ? null : current,
              );
            }}
          >
            <picture className="contents">
              <source
                media={isDesktop ? '(min-width: 1024px)' : '(max-width: 1023px)'}
                type={incomingSlide.sourceType ?? 'image/webp'}
                srcSet={incomingSlide.srcSet}
                sizes="100vw"
              />
              <img
                src={incomingSlide.fallbackSrc}
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="async"
                sizes="100vw"
                width={incomingSlide.width}
                height={incomingSlide.height}
                style={{
                  objectPosition: incomingSlide.objectPosition,
                  filter:
                    incomingSlide.id === 'desktop-5' || incomingSlide.id === 'mobile-5'
                      ? 'grayscale(1)'
                      : undefined,
                }}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
            </picture>
          </div>
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 z-[1] bg-black/45" aria-hidden="true" />

      <header className="page-gutter absolute inset-x-0 top-0 z-20 pt-5 sm:pt-7 lg:pt-8">
        <nav
          aria-label="Primary navigation"
          className="relative hidden grid-cols-[1fr_auto_1fr] items-center gap-8 md:grid"
        >
          <div className="flex items-center justify-between gap-5">
            {LEFT_NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="whitespace-nowrap py-3 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:text-xs"
              >
                {item.label}
              </a>
            ))}
            <div ref={locationsMenuRef} className="relative">
              <button
                type="button"
                aria-expanded={locationsOpen}
                aria-haspopup="menu"
                onClick={() => setLocationsOpen((open) => !open)}
                className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:text-xs"
              >
                {LOCATIONS_NAV.label}
                <ChevronDown
                  className={`h-3.5 w-3.5 stroke-[1.5] transition-transform ${locationsOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {locationsOpen && (
                <div
                  role="menu"
                  className="absolute left-1/2 top-full mt-1 min-w-[150px] -translate-x-1/2 border border-white/20 bg-[#2B2A28]/95 px-2 py-2 shadow-lg backdrop-blur-sm"
                >
                  {LOCATION_CITIES.map((item) => (
                    <a
                      key={item.label}
                      role="menuitem"
                      href={item.href}
                      onClick={() => setLocationsOpen(false)}
                      className="block whitespace-nowrap px-3 py-2 text-left font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="relative flex justify-center">
            <a
              href="#home"
              aria-label="Oscar Wedding Company Home"
              className="inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <ResponsiveImage
                src="/images/oscar-logo.png"
                alt=""
                width="240"
                height="80"
                sizes="(max-width: 767px) 150px, 220px"
                className="h-auto w-[190px] object-contain brightness-0 invert lg:w-[220px]"
              />
            </a>
          </div>

          <div className="flex items-center justify-between gap-5">
            {RIGHT_NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="whitespace-nowrap py-3 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:text-xs"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="flex flex-col items-center md:hidden">
          <a
            href="#home"
            aria-label="Oscar Wedding Company Home"
            className="inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <ResponsiveImage
              src="/images/oscar-logo.png"
              alt=""
              width="180"
              height="60"
              sizes="150px"
              className="h-auto w-[150px] object-contain brightness-0 invert"
            />
          </a>
          <nav
            aria-label="Primary navigation"
            className="mt-4 flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:gap-x-4"
          >
            {[...LEFT_NAV, LOCATIONS_NAV, ...RIGHT_NAV].map((item) =>
              item.label === LOCATIONS_NAV.label ? (
                <div key={item.label} ref={mobileLocationsMenuRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={locationsOpen}
                    aria-haspopup="menu"
                    onClick={() => setLocationsOpen((open) => !open)}
                    className="inline-flex min-h-8 items-center gap-1 whitespace-nowrap py-2 font-sans text-[8px] font-medium uppercase tracking-[0.12em] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[380px]:text-[9px] min-[380px]:tracking-[0.15em]"
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3 w-3 stroke-[1.5] transition-transform ${locationsOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {locationsOpen && (
                    <div
                      role="menu"
                      className="absolute left-1/2 top-full z-30 mt-1 min-w-[140px] -translate-x-1/2 border border-white/20 bg-[#2B2A28]/95 px-2 py-2"
                    >
                      {LOCATION_CITIES.map((city) => (
                        <a
                          key={city.label}
                          role="menuitem"
                          href={city.href}
                          onClick={() => setLocationsOpen(false)}
                          className="block px-3 py-2 text-left font-sans text-[9px] font-medium uppercase tracking-[0.14em] text-white hover:bg-white/10"
                        >
                          {city.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="whitespace-nowrap py-2 font-sans text-[8px] font-medium uppercase tracking-[0.12em] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[380px]:text-[9px] min-[380px]:tracking-[0.15em]"
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>
        </div>
      </header>

      <HeroSlideCaption
        key={`displayed-caption-${displayedSlide.id}`}
        slide={displayedSlide}
        index={displayedSlideIndex}
        className={incomingSlide ? `hero-slide-caption--outgoing-${slideDirection}` : 'hero-slide-caption--visible'}
        isHidden={incomingSlide !== null}
      />
      {incomingSlide && incomingSlideIndex !== null && incomingSlideIndex !== displayedSlideIndex && (
        <HeroSlideCaption
          key={`incoming-caption-${incomingSlide.id}`}
          slide={incomingSlide}
          index={incomingSlideIndex}
          className={`hero-slide-caption--incoming-${slideDirection}${isIncomingVisible ? ' hero-slide-caption--visible' : ''}`}
          isHidden={!isIncomingVisible}
        />
      )}

      <button
        type="button"
        onClick={handlePrevSlide}
        aria-label="Previous hero slide"
        className="absolute bottom-[calc(env(safe-area-inset-bottom)_+_8rem)] left-3 z-20 inline-flex h-12 w-12 items-center justify-center text-white transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-7 md:bottom-auto md:top-1/2 md:-translate-y-1/2 lg:hidden"
      >
        <svg className="h-[12px] w-9 sm:h-[14px] sm:w-9" viewBox="0 0 36 14" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <path d="M35 7H2M2 7l6-6M2 7l6 6" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
      <button
        type="button"
        onClick={handleNextSlide}
        aria-label="Next hero slide"
        className="absolute bottom-[calc(env(safe-area-inset-bottom)_+_8rem)] right-3 z-20 inline-flex h-12 w-12 items-center justify-center text-white transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-7 md:bottom-auto md:top-1/2 md:-translate-y-1/2 lg:hidden"
      >
        <svg className="h-[12px] w-9 sm:h-[14px] sm:w-9" viewBox="0 0 36 14" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <path d="M1 7h33M34 7l-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>

      <div
        className="absolute bottom-6 left-[6.5vw] z-20 hidden w-[200px] flex-col items-center text-white lg:flex"
      >
        <a
          href="#stories"
          className="pointer-events-auto mb-4 inline-flex h-12 w-[200px] shrink-0 items-center justify-center whitespace-nowrap border border-white/80 px-0 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-[#24221f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Explore our work <span className="ml-3 text-base leading-none" aria-hidden="true">→</span>
        </a>

        <div
          className="flex items-center gap-3"
          role="group"
          aria-label="Hero slide navigation"
        >
          <button
            type="button"
            onClick={handlePrevSlide}
            aria-label="Previous hero slide"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/70 transition-colors hover:bg-white hover:text-[#24221f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <svg className="h-4 w-6" viewBox="0 0 36 14" fill="none" aria-hidden="true">
              <path d="M35 7H2M2 7l6-6M2 7l6 6" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
          <span className="min-w-[64px] text-center font-sans text-[10px] font-medium tracking-[0.18em]" aria-live="polite">
            {String(activeSlideIndex + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={handleNextSlide}
            aria-label="Next hero slide"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/70 transition-colors hover:bg-white hover:text-[#24221f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <svg className="h-4 w-6" viewBox="0 0 36 14" fill="none" aria-hidden="true">
              <path d="M1 7h33M34 7l-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 lg:hidden"
        role="group"
        aria-label="Hero slide progress"
      >
        {heroSlides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => {
              const forwardDistance = (index - activeSlideIndex + heroSlides.length) % heroSlides.length;
              const backwardDistance = (activeSlideIndex - index + heroSlides.length) % heroSlides.length;
              setSlideDirection(forwardDistance <= backwardDistance ? 'next' : 'previous');
              setActiveSlideIndex(index);
            }}
            aria-label={`Show slide ${index + 1} of ${heroSlides.length}`}
            aria-current={index === activeSlideIndex ? 'true' : undefined}
            className="group flex h-5 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span
              className="relative h-[2px] w-7 overflow-hidden bg-white/45 transition-colors duration-300 group-hover:bg-white/75 sm:w-9"
            >
              <span
                className={`absolute inset-y-0 left-0 w-full origin-left bg-white ${
                  index < activeSlideIndex
                    ? 'scale-x-100'
                    : index === activeSlideIndex
                      ? 'hero-slide-progress-fill'
                      : 'scale-x-0'
                }`}
              />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
