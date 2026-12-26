import Lenis from 'lenis';
import { ArrowRight, Instagram } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ABOUT_ARCH_PHOTO, ABOUT_COUPLE_PHOTO, AboutSection } from './components/AboutSection';
import { FooterSection } from './components/FooterSection';
import { FinalEnquirySection } from './components/FinalEnquirySection';
import { FeaturedWeddingFilmSection } from './components/FeaturedWeddingFilmSection';
import { CursorFollower } from './components/CursorFollower';
import { GatheredSection } from './components/GatheredSection';
import { HERO_PHOTO, HeroSection } from './components/HeroSection';
import { IntroLoader } from './components/IntroLoader';
import { InstagramSection } from './components/InstagramSection';
import { LocationsPage } from './components/LocationsPage';
import { MOMENTS_BRIDE_PHOTO, MomentsInBetweenSection } from './components/MomentsInBetweenSection';
import {
  BEAUTY_IN_BETWEEN_PHOTOS,
  PhotographyFilmsSection,
} from './components/PhotographyFilmsSection';
import { PinnedInterludeSection } from './components/PinnedInterludeSection';
import { StoryInEveryFrameSection } from './components/StoryInEveryFrameSection';
import { TheLittleThingsSection } from './components/TheLittleThingsSection';
import { COUPLE_STORIES, getCoupleStoryFromPath } from './utils/coupleStories';
import { SOCIAL_LINKS, WHATSAPP_LINK } from './utils/contact';
import {
  COLLAGE_SPREADS,
  GATHERED_IN_LOVE_PHOTOS,
  HERO_SLIDES,
  INSTAGRAM_FEED_PHOTOS,
  stepIndex,
  type PhotoItem,
} from './utils/gallery';
import {
  BEAUTY_STORIES_PAGE_SEO,
  createWebPageStructuredData,
  getCoupleStoryPageSeo,
  HOME_PAGE_SEO,
  LOCATIONS_PAGE_SEO,
  SITE_ORIGIN,
  type PageSeo,
} from './utils/pageSeo';

function updatePageSeo(page: PageSeo) {
  const canonicalUrl = new URL(page.path, SITE_ORIGIN).href;
  const imageUrl = new URL(page.image, SITE_ORIGIN).href;
  document.title = page.title;

  const setMetaContent = (selector: string, content: string) => {
    const meta = document.head.querySelector<HTMLMetaElement>(selector);
    if (!meta) throw new Error(`Missing SEO metadata element: ${selector}`);
    meta.content = content;
  };

  setMetaContent('meta[name="description"]', page.description);
  setMetaContent('meta[property="og:title"]', page.title);
  setMetaContent('meta[property="og:description"]', page.description);
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[property="og:image"]', imageUrl);
  setMetaContent('meta[property="og:image:alt"]', page.imageAlt);
  setMetaContent('meta[name="twitter:title"]', page.title);
  setMetaContent('meta[name="twitter:description"]', page.description);
  setMetaContent('meta[name="twitter:image"]', imageUrl);
  setMetaContent('meta[name="twitter:image:alt"]', page.imageAlt);
  setMetaContent('meta[name="twitter:url"]', canonicalUrl);

  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) throw new Error('Missing canonical link element.');
  canonical.href = canonicalUrl;

  let structuredData = document.head.querySelector<HTMLScriptElement>('#page-structured-data');
  if (!structuredData) {
    structuredData = document.createElement('script');
    structuredData.id = 'page-structured-data';
    structuredData.type = 'application/ld+json';
    document.head.append(structuredData);
  }
  structuredData.textContent = JSON.stringify(createWebPageStructuredData(page));
}

const CoupleStoryPage = lazy(() =>
  import('./components/CoupleStoryPage').then((module) => ({ default: module.CoupleStoryPage })),
);
const InquiryModal = lazy(() =>
  import('./components/InquiryModal').then((module) => ({ default: module.InquiryModal })),
);
const LightboxModal = lazy(() =>
  import('./components/LightboxModal').then((module) => ({ default: module.LightboxModal })),
);
const BeautyStoriesPage = lazy(() =>
  import('./components/BeautyStoriesPage').then((module) => ({ default: module.BeautyStoriesPage })),
);

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeStory, setActiveStory] = useState(() =>
    getCoupleStoryFromPath(window.location.pathname),
  );
  const [isBeautyStoriesPage, setIsBeautyStoriesPage] = useState(
    () => window.location.pathname === '/beauty-stories',
  );
  const [isLocationsPage, setIsLocationsPage] = useState(
    () => window.location.pathname === '/locations',
  );
  const storyScrollPosition = useRef<{ x: number; y: number } | null>(null);
  const beautyScrollPosition = useRef<{ x: number; y: number } | null>(null);
  const shouldRestoreBeautyPosition = useRef(false);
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

  const openBeautyStories = useCallback(() => {
    shouldPlayIntro.current = false;
    beautyScrollPosition.current = { x: window.scrollX, y: window.scrollY };
    window.history.pushState(
      { beautyScrollPosition: beautyScrollPosition.current },
      '',
      '/beauty-stories',
    );
    setIsBeautyStoriesPage(true);
  }, []);

  const backFromBeautyStories = useCallback(() => {
    shouldRestoreBeautyPosition.current = true;
    window.history.replaceState(
      { beautyScrollPosition: beautyScrollPosition.current },
      '',
      '/',
    );
    setIsBeautyStoriesPage(false);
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
      setIsLocationsPage(window.location.pathname === '/locations');
      setIsBeautyStoriesPage(window.location.pathname === '/beauty-stories');
      if (window.location.pathname !== '/beauty-stories' && beautyScrollPosition.current) {
        shouldRestoreBeautyPosition.current = true;
      }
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
    if (isBeautyStoriesPage) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (shouldRestoreBeautyPosition.current && beautyScrollPosition.current) {
      const scrollPosition = beautyScrollPosition.current;
      shouldRestoreBeautyPosition.current = false;
      window.requestAnimationFrame(() => {
        window.scrollTo({ left: scrollPosition.x, top: scrollPosition.y, behavior: 'auto' });
        window.requestAnimationFrame(() => {
          window.scrollTo({ left: scrollPosition.x, top: scrollPosition.y, behavior: 'auto' });
        });
      });
      return;
    }

    if (isLocationsPage) {
      const hashTarget = window.location.hash.slice(1);
      if (hashTarget) {
        document.getElementById(hashTarget)?.scrollIntoView({ behavior: 'auto' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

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
  }, [activeStory, isBeautyStoriesPage, isLocationsPage]);

  const pageSeo = useMemo<PageSeo>(() => {
    if (isBeautyStoriesPage) {
      return BEAUTY_STORIES_PAGE_SEO;
    }

    if (isLocationsPage) {
      return LOCATIONS_PAGE_SEO;
    }

    if (activeStory) {
      return getCoupleStoryPageSeo(activeStory);
    }

    return HOME_PAGE_SEO;
  }, [activeStory, isBeautyStoriesPage, isLocationsPage]);

  useEffect(() => {
    updatePageSeo(pageSeo);
  }, [pageSeo]);

  useEffect(() => {
    const footer = document.getElementById('contact');
    if (!footer || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(([entry]) => {
      setShowFloatingContact(!entry.isIntersecting);
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, [activeStory, isBeautyStoriesPage, isLocationsPage]);

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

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
      ...INSTAGRAM_FEED_PHOTOS,
      ...BEAUTY_IN_BETWEEN_PHOTOS,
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

  if (isBeautyStoriesPage) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#4B4640]">
        <CursorFollower />
        <Suspense fallback={null}>
          <BeautyStoriesPage
            onSelectPhoto={handleSelectPhoto}
            onOpenInquiry={() => setInquiryOpen(true)}
            onBack={backFromBeautyStories}
          />
        </Suspense>
        {inquiryOpen && (
          <Suspense fallback={null}>
            <InquiryModal isOpen={inquiryOpen} onClose={closeInquiry} />
          </Suspense>
        )}
      </div>
    );
  }

  if (isLocationsPage) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#4B4640]">
        <CursorFollower />
        <LocationsPage onOpenInquiry={() => setInquiryOpen(true)} />
        {inquiryOpen && (
          <Suspense fallback={null}>
            <InquiryModal isOpen={inquiryOpen} onClose={closeInquiry} />
          </Suspense>
        )}
      </div>
    );
  }

  if (activeStory) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#4B4640]">
        <CursorFollower />
        <Suspense fallback={null}>
          <CoupleStoryPage story={activeStory} onBack={backToStories} />
        </Suspense>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#4B4640] flex flex-col">
      <CursorFollower />
      {shouldPlayIntro.current && <IntroLoader />}
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[100] bg-[#2B2A28] px-4 py-3 text-sm text-[#FAF9F6] focus:not-sr-only"
      >
        Skip to main content
      </a>
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection onSelectPhoto={handleSelectPhoto} />
        <StoryInEveryFrameSection onSelectCouple={openCoupleStory} />
        <GatheredSection
          onSelectCouple={openCoupleStory}
          onExploreMore={handleExploreMore}
        />
        <FeaturedWeddingFilmSection />
        <section
          aria-labelledby="wedding-stories-intro-title"
          className="page-gutter bg-[#FAF9F6] py-5 text-center sm:py-8 lg:pb-10 lg:pt-6"
        >
          <div>
            <h2
              id="wedding-stories-intro-title"
              className="font-silk text-[24px] leading-tight text-[#4B4640] sm:text-[27px]"
            >
              Stories shaped by the moments between
            </h2>
            <p className="mx-auto mt-3 max-w-[760px] text-center font-sans text-[13px] leading-relaxed text-[#77736D] sm:max-w-[960px] sm:text-justify sm:text-[15px] sm:[text-align-last:justify] lg:max-w-[1240px] lg:text-[16px]">
              From heartfelt traditions to unguarded laughter, discover celebrations remembered
              with honesty and care, alongside the small, personal moments that make every story
              their own. From the quiet anticipation before a ceremony to joyful gatherings with
              family and friends, each frame preserves the feeling of a day uniquely theirs.
            </p>
            <a
              href="#stories"
              className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#A8927B]/50 px-5 py-3 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#4B4640] transition-colors hover:border-[#A8927B] hover:bg-[#F1ECE7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
            >
              Explore wedding stories
              <ArrowRight className="h-4 w-4 stroke-[1.25]" aria-hidden="true" />
            </a>
          </div>
        </section>
        <PinnedInterludeSection />
        <PhotographyFilmsSection
          onSelectPhoto={handleSelectPhoto}
          onExploreStories={openBeautyStories}
        />
        <MomentsInBetweenSection onSelectPhoto={handleSelectPhoto} />
        <TheLittleThingsSection onSelectPhoto={handleSelectPhoto} />
        <FinalEnquirySection onOpenInquiry={() => setInquiryOpen(true)} />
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A8927B]/50 bg-[#FAF9F6] text-[#4B4640] transition-colors hover:border-[#A8927B] hover:text-[#A8927B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8927B]"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A8927B]/50 bg-[#FAF9F6] text-[#4B4640] transition-colors hover:border-[#A8927B] hover:text-[#A8927B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8927B]"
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

      {lightboxIndex !== null && (
        <Suspense fallback={null}>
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
        </Suspense>
      )}

      {inquiryOpen && (
        <Suspense fallback={null}>
          <InquiryModal isOpen={inquiryOpen} onClose={closeInquiry} />
        </Suspense>
      )}
    </div>
  );
}
