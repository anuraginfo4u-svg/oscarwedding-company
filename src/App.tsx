import Lenis from 'lenis';
import { Instagram } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ABOUT_ARCH_PHOTO, ABOUT_COUPLE_PHOTO, AboutSection } from './components/AboutSection';
import { FooterSection } from './components/FooterSection';
import { FinalEnquirySection } from './components/FinalEnquirySection';
import { FeaturedWeddingFilmSection } from './components/FeaturedWeddingFilmSection';
import { CursorFollower } from './components/CursorFollower';
import { CoupleStoryPage } from './components/CoupleStoryPage';
import { GatheredSection } from './components/GatheredSection';
import { HERO_PHOTO, HeroSection } from './components/HeroSection';
import { IntroLoader } from './components/IntroLoader';
import { InquiryModal } from './components/InquiryModal';
import { InstagramSection } from './components/InstagramSection';
import { LightboxModal } from './components/LightboxModal';
import { MOMENTS_BRIDE_PHOTO, MomentsInBetweenSection } from './components/MomentsInBetweenSection';
import { PhotographyFilmsSection } from './components/PhotographyFilmsSection';
import { PinnedInterludeSection } from './components/PinnedInterludeSection';
import { Reveal } from './components/Reveal';
import { TheLittleThingsSection } from './components/TheLittleThingsSection';
import { COUPLE_STORIES, getCoupleStoryFromPath } from './utils/coupleStories';
import { SOCIAL_LINKS, WHATSAPP_LINK } from './utils/contact';
import {
  COLLAGE_SPREADS,
  GATHERED_IN_LOVE_PHOTOS,
  HERO_SLIDES,
  INSTAGRAM_FEED_PHOTOS,
  LITTLE_THINGS_CENTER_PHOTO,
  stepIndex,
  type PhotoItem,
} from './utils/gallery';

export default function App() {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeStory, setActiveStory] = useState(() =>
    getCoupleStoryFromPath(window.location.pathname),
  );
  const storyScrollPosition = useRef<{ x: number; y: number } | null>(null);
  const shouldScrollToStories = useRef(false);
  const shouldPlayIntro = useRef(!activeStory);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [showFloatingContact, setShowFloatingContact] = useState(true);
  const closeInquiry = useCallback(() => setInquiryOpen(false), []);

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  const openCoupleStory = useCallback((story: (typeof COUPLE_STORIES)[number]) => {
    storyScrollPosition.current = { x: window.scrollX, y: window.scrollY };
    shouldPlayIntro.current = false;
    window.history.pushState(
      { fromStories: true, storyScrollPosition: storyScrollPosition.current },
      '',
      `/stories/${story.slug}`,
    );
    setActiveStory(story);
  }, []);

  const backToStories = useCallback(() => {
    window.history.replaceState(
      { storyScrollPosition: storyScrollPosition.current },
      '',
      '/#stories',
    );
    shouldScrollToStories.current = storyScrollPosition.current === null;
    setActiveStory(undefined);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const story = getCoupleStoryFromPath(window.location.pathname);
      const savedPosition = window.history.state?.storyScrollPosition as
        | { x: number; y: number }
        | null
        | undefined;
      if (savedPosition) {
        storyScrollPosition.current = savedPosition;
      }
      if (!story && storyScrollPosition.current === null && window.location.hash === '#stories') {
        shouldScrollToStories.current = true;
      }
      setActiveStory(story);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useLayoutEffect(() => {
    if (activeStory) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (storyScrollPosition.current !== null) {
      const scrollPosition = storyScrollPosition.current;
      storyScrollPosition.current = null;
      shouldScrollToStories.current = false;
      window.requestAnimationFrame(() => {
        window.scrollTo({ left: scrollPosition.x, top: scrollPosition.y, behavior: 'auto' });
        window.requestAnimationFrame(() => {
          window.scrollTo({ left: scrollPosition.x, top: scrollPosition.y, behavior: 'auto' });
        });
      });
    } else if (shouldScrollToStories.current) {
      shouldScrollToStories.current = false;
      document.getElementById('stories')?.scrollIntoView({ behavior: 'auto' });
    }
  }, [activeStory]);

  useEffect(() => {
    if (!activeStory) return;
    const previousTitle = document.title;
    document.title = `${activeStory.name} | Oscar Wedding Company`;
    return () => {
      document.title = previousTitle;
    };
  }, [activeStory]);

  useEffect(() => {
    const footer = document.getElementById('contact');
    if (!footer || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(([entry]) => {
      setShowFloatingContact(!entry.isIntersecting);
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      anchors: true,
      autoRaf: true,
      smoothWheel: true,
    });

    return () => lenis.destroy();
  }, []);

  const allPhotos = useMemo<PhotoItem[]>(() => {
    const seen = new Set<string>();
    const combined = [
      HERO_PHOTO,
      ...HERO_SLIDES.slice(1).map((s) => s.photo),
      ABOUT_COUPLE_PHOTO,
      ABOUT_ARCH_PHOTO,
      ...GATHERED_IN_LOVE_PHOTOS,
      ...COLLAGE_SPREADS.flatMap((spread) => [
        spread.overlayLeftBw,
        spread.tallLeft,
        spread.centerLamp,
        spread.rightPortraitBw,
      ]),
      MOMENTS_BRIDE_PHOTO,
      LITTLE_THINGS_CENTER_PHOTO,
      ...INSTAGRAM_FEED_PHOTOS,
    ];
    return combined.filter((item) => {
      if (seen.has(item.src)) return false;
      seen.add(item.src);
      return true;
    });
  }, []);

  const handleSelectPhoto = (photo: PhotoItem) => {
    const foundIndex = allPhotos.findIndex((item) => item.id === photo.id || item.src === photo.src);
    setLightboxIndex(foundIndex >= 0 ? foundIndex : 0);
  };

  const handleExploreMore = () => {
    openCoupleStory(COUPLE_STORIES[0]);
  };

  if (activeStory) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#2B2A28]">
        <CursorFollower />
        <CoupleStoryPage story={activeStory} onBack={backToStories} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2B2A28] flex flex-col">
      <CursorFollower />
      {shouldPlayIntro.current && <IntroLoader />}
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[100] bg-[#2B2A28] px-4 py-3 text-sm text-[#FAF9F6] focus:not-sr-only"
      >
        Skip to main content
      </a>
      <main id="main-content" className="flex-1">
        <HeroSection
          onSelectPhoto={handleSelectPhoto}
          onOpenInquiry={() => setInquiryOpen(true)}
        />
        <AboutSection onSelectPhoto={handleSelectPhoto} />
        <GatheredSection
          onSelectCouple={openCoupleStory}
          onExploreMore={handleExploreMore}
        />
        <FeaturedWeddingFilmSection />
        <section
          aria-labelledby="wedding-stories-intro-title"
          className="bg-[#FAF9F6] px-6 py-9 text-center sm:py-11"
        >
          <h2
            id="wedding-stories-intro-title"
            className="font-silk text-[24px] leading-tight text-[#2B2A28] sm:text-[27px]"
          >
            Stories shaped by the moments between
          </h2>
          <p className="mx-auto mt-3 max-w-[760px] font-sans text-[13px] leading-relaxed text-[#77736D] sm:text-[14px]">
            From heartfelt traditions to unguarded laughter, discover celebrations remembered
            with honesty and care.
          </p>
          <a
            href="#stories"
            className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#A8927B] px-7 py-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAF9F6] transition-colors hover:bg-[#2B2A28] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
          >
            Explore wedding stories
          </a>
        </section>
        <div className="relative">
          <PinnedInterludeSection />
          <div className="relative z-10">
            <PhotographyFilmsSection
              spreadIndex={spreadIndex}
              onPrevSpread={() =>
                setSpreadIndex((prev) => stepIndex(prev, -1, COLLAGE_SPREADS.length))
              }
              onNextSpread={() =>
                setSpreadIndex((prev) => stepIndex(prev, 1, COLLAGE_SPREADS.length))
              }
              onSelectPhoto={handleSelectPhoto}
            />
          </div>
        </div>
        <MomentsInBetweenSection onSelectPhoto={handleSelectPhoto} />
        <TheLittleThingsSection onSelectPhoto={handleSelectPhoto} />
        <div className="relative z-20">
          <div className="absolute left-1/2 top-0 z-20 hidden w-[200px] -translate-x-1/2 -translate-y-1/2 sm:block md:w-[220px]">
            <Reveal>
              <button
                type="button"
                onClick={() => handleSelectPhoto(LITTLE_THINGS_CENTER_PHOTO)}
                aria-label={`View photograph: ${LITTLE_THINGS_CENTER_PHOTO.title}`}
                className="group block w-full overflow-hidden bg-[#F1ECE7] aspect-[3/4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                <img
                  src={LITTLE_THINGS_CENTER_PHOTO.src}
                  alt={LITTLE_THINGS_CENTER_PHOTO.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
                />
              </button>
            </Reveal>
          </div>
          <FinalEnquirySection onOpenInquiry={() => setInquiryOpen(true)} />
        </div>
        <InstagramSection onSelectPhoto={handleSelectPhoto} />
      </main>

      <FooterSection onOpenInquiry={() => setInquiryOpen(true)} />

      {showFloatingContact && (
        <nav
          aria-label="Quick contact links"
          className="fixed bottom-[calc(env(safe-area-inset-bottom)+4.5rem)] right-4 z-40 flex w-[109.15625px] items-center justify-center gap-2 sm:right-7"
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Oscar Wedding Company on WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A8927B]/50 bg-[#FAF9F6] text-[#2B2A28] transition-colors hover:border-[#A8927B] hover:text-[#A8927B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8927B]"
          >
            <img
              src="/icons/whatsapp.png"
              alt=""
              width="32"
              height="32"
              className="h-5 w-5 object-contain"
            />
          </a>
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Oscar Wedding Company on Instagram"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A8927B]/50 bg-[#FAF9F6] text-[#2B2A28] transition-colors hover:border-[#A8927B] hover:text-[#A8927B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8927B]"
          >
            <Instagram className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
          </a>
        </nav>
      )}

      {showFloatingContact && (
        <button
          type="button"
          onClick={() => setInquiryOpen(true)}
          aria-haspopup="dialog"
          className="contact-us-button fixed bottom-[calc(env(safe-area-inset-bottom)+1.25rem)] right-4 z-40 w-[109.15625px] justify-center px-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B] sm:right-7"
        >
          <span className="contact-us-button__text">Enquire Now</span>
        </button>
      )}

      <LightboxModal
        photos={allPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : stepIndex(prev, -1, allPhotos.length)
          )
        }
        onNext={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : stepIndex(prev, 1, allPhotos.length)
          )
        }
      />

      <InquiryModal isOpen={inquiryOpen} onClose={closeInquiry} />
    </div>
  );
}
