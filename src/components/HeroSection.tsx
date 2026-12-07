import { X } from 'lucide-react';
import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { HERO_SLIDES, stepIndex, type PhotoItem } from '../utils/gallery';

interface HeroSectionProps {
  onSelectPhoto: (photo: PhotoItem) => void;
  onOpenInquiry: () => void;
}

const LEFT_NAV = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT US', href: '#about' },
  { label: 'PHOTOS', href: '#stories' },
];

const RIGHT_NAV = [
  { label: 'FILMS', href: '#films' },
  { label: 'CONTACT', href: '#contact' },
];

export const HERO_PHOTO: PhotoItem = HERO_SLIDES[0].photo;
const HERO_AUTOPLAY_INTERVAL_MS = 7000;

export function HeroSection({ onSelectPhoto, onOpenInquiry }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const activeSlide = HERO_SLIDES[activeSlideIndex] ?? HERO_SLIDES[0];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const intervalId = window.setInterval(() => {
      setActiveSlideIndex((prev) => stepIndex(prev, 1, HERO_SLIDES.length));
    }, HERO_AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  const handlePrevSlide = () => {
    setActiveSlideIndex((prev) => stepIndex(prev, -1, HERO_SLIDES.length));
  };

  const handleNextSlide = () => {
    setActiveSlideIndex((prev) => stepIndex(prev, 1, HERO_SLIDES.length));
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX === 'number') {
      const deltaX = endX - touchStartX.current;
      if (deltaX <= -45) handleNextSlide();
      else if (deltaX >= 45) handlePrevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <section id="home" className="bg-[#FAF9F6] text-[#2B2A28]">
      {/* Header Navigation — aligned to shared container */}
      <header className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 pb-5 md:pt-8 md:pb-7">
        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:grid grid-cols-12 items-center gap-4 md:-translate-y-3"
        >
          <div className="col-span-4 flex items-center justify-between pr-4 lg:pr-10">
            {LEFT_NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#2B2A28] hover:text-[#A8927B] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="col-span-4 flex justify-center">
            <a
              href="#home"
              aria-label="Oscar Wedding Company Home"
              className="inline-flex items-center group"
            >
              <img
                src="/images/oscar-logo.png"
                alt=""
                width="240"
                height="80"
                className="w-[210px] lg:w-[240px] h-auto object-contain transition-opacity duration-200 group-hover:opacity-80"
              />
            </a>
          </div>

          <div className="col-span-4 flex items-center justify-between pl-4 lg:pl-10">
            {RIGHT_NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#2B2A28] hover:text-[#A8927B] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Mobile Navigation (compact single row) */}
        <div className="flex md:hidden items-center justify-between">
          <a
            href="#home"
            aria-label="Oscar Wedding Company Home"
            className="inline-flex items-center"
          >
            <img
              src="/images/oscar-logo.png"
              alt=""
              width="180"
              height="60"
              className="-ml-6 w-[180px] h-auto object-contain"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-end -mr-2 text-[#2B2A28] hover:text-[#A8927B] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 stroke-[1.5]" />
            ) : (
              <span className="flex w-7 flex-col items-end gap-[5px]" aria-hidden="true">
                <span className="h-px w-7 bg-current" />
                <span className="h-px w-5 bg-current" />
                <span className="h-px w-6 bg-current" />
              </span>
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`md:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            mobileMenuOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
          }`}
          aria-hidden={!mobileMenuOpen}
        >
          <div className="overflow-hidden">
            <nav
              aria-label="Mobile navigation"
              className="pt-5 pb-3 border-t border-[#E8E2DA]/60 grid grid-cols-2 gap-x-8 gap-y-1"
            >
              {[...LEFT_NAV, ...RIGHT_NAV].map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex min-h-11 items-center py-3 text-[11px] font-sans font-medium uppercase tracking-[0.22em] text-[#2B2A28] transition-colors hover:text-[#A8927B] ${
                    index % 2 === 1 ? 'mt-4 pl-3' : ''
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Editorial Composition — grounded spacing & centered within shared container */}
      <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:max-w-[1420px] lg:px-14 pt-2 pb-12 sm:pb-16 md:pb-20 lg:pb-[72px]">
        <div className="grid grid-cols-1 gap-9 sm:gap-8 lg:-translate-x-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10 xl:grid-cols-[minmax(0,8.5fr)_minmax(0,3.5fr)] items-center">
          {/* Left Hero Photograph Carousel + Refined Minimalist Arrows Directly Beneath */}
          <div
            className="sm:pl-12 lg:-translate-x-7 lg:translate-y-1"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full translate-x-4 translate-y-4 bg-[#F1ECE7]"
              />
              <button
                type="button"
                onClick={() => onSelectPhoto(activeSlide.photo)}
                aria-label={`View hero wedding photograph: ${activeSlide.photo.title}`}
                className="relative z-10 block w-full overflow-hidden bg-[#F1ECE7] aspect-[16/10] sm:aspect-[443/259] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlideIndex;
                  return (
                    <img
                      key={slide.id}
                      src={slide.photo.src}
                      alt={slide.photo.alt}
                      width="443"
                      height="259"
                      aria-hidden={!isActive}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      fetchPriority={idx === 0 ? 'high' : 'auto'}
                      decoding="async"
                      style={{ objectPosition: slide.photo.objectPosition ?? 'center center' }}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-out ${
                        isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    />
                  );
                })}
                <span
                  className="pointer-events-none absolute left-4 top-4 z-10 h-6 w-6 border-l-2 border-t-2 border-[#2B2A28]"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-4 right-4 z-10 h-6 w-6 border-b-2 border-r-2 border-[#2B2A28]"
                  aria-hidden="true"
                />
              </button>
              <span
                className="pointer-events-none absolute -bottom-3 -left-3 z-10 h-16 w-10 border-b border-l border-[#2B2A28]/70"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -right-3 -top-3 z-10 h-10 w-16 border-r border-t border-[#2B2A28]/70"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -left-12 top-1/2 z-20 hidden w-12 -translate-y-1/2 flex-col items-center gap-2 text-[#2B2A28] sm:flex"
                aria-hidden="true"
              >
                <span className="h-12 w-px bg-[#A8927B]/70" />
                <span className="whitespace-nowrap font-serif text-[10px] tracking-[0.1em] tabular-nums">
                  {String(activeSlideIndex + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
                </span>
                <span className="h-12 w-px bg-[#A8927B]/70" />
              </div>
            </div>

            {/* Bespoke Minimalist Line-and-Arrow Controls Flush to Image Edges */}
            <div
              className="flex items-center justify-between pt-2"
              data-testid="hero-carousel-controls"
              data-slide-index={activeSlideIndex}
            >
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous hero slide"
                className="group inline-flex items-center min-h-[44px] min-w-[44px] pr-4 text-[#A8927B] hover:text-[#2B2A28] active:opacity-60 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#A8927B]"
              >
                <svg
                  width="40"
                  height="14"
                  viewBox="0 0 40 14"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:-translate-x-1"
                >
                  <line x1="38.5" y1="7" x2="1.5" y2="7" stroke="currentColor" strokeWidth="1.4" />
                  <path
                    d="M7.5 1.5L1.5 7L7.5 12.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next hero slide"
                className="group inline-flex items-center justify-end min-h-[44px] min-w-[44px] pl-4 text-[#A8927B] hover:text-[#2B2A28] active:opacity-60 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#A8927B]"
              >
                <svg
                  width="40"
                  height="14"
                  viewBox="0 0 40 14"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                >
                  <line x1="1.5" y1="7" x2="38.5" y2="7" stroke="currentColor" strokeWidth="1.4" />
                  <path
                    d="M32.5 1.5L38.5 7L32.5 12.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Hero Typography — vertically aligned with the photograph midpoint */}
          <div
            key={activeSlide.id}
            className="lg:pl-2 lg:pb-10 flex flex-col justify-center animate-hero-fade"
            data-testid="hero-slide-text"
          >
            <p className="mb-4 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#77736D]">
              {activeSlide.eyebrow}
            </p>
            <h1 className="mb-4 font-silk text-[38px] font-extralight leading-[1.1] tracking-[-0.015em] text-[#2B2A28] not-italic sm:text-[42px] lg:text-[48px]">
              <span className="block">{activeSlide.headingLine1}</span>
              <span className="block">{activeSlide.headingLine2}</span>
            </h1>
            <p className="max-w-[390px] font-sans text-[13px] font-normal leading-[1.75] text-[#77736D] sm:text-[14px]">
              {activeSlide.subtitle}
            </p>
            <div className="mt-5 h-px w-16 bg-[#A8927B]" aria-hidden="true" />
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href="#stories"
                className="inline-flex min-h-9 items-center border border-[#A8927B]/40 px-3 py-2 text-[9px] font-sans font-semibold uppercase tracking-[0.16em] text-[#2B2A28] transition-colors hover:border-[#A8927B] hover:bg-[#F1ECE7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                Explore our stories
              </a>
              <button
                type="button"
                onClick={onOpenInquiry}
                aria-haspopup="dialog"
                className="inline-flex min-h-9 items-center border border-[#A8927B]/40 px-3 py-2 text-[9px] font-sans font-semibold uppercase tracking-[0.16em] text-[#77736D] transition-colors hover:border-[#A8927B] hover:bg-[#F1ECE7] hover:text-[#2B2A28] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                Enquire now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
