export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  location: string;
  objectPosition?: string;
}

export const OSCAR_BRAND_PHOTO: PhotoItem = {
  id: 'oscar-brand-portrait',
  src: '/images/oscar-brand-portrait.png',
  alt: 'Oscar Wedding Company brand portrait',
  title: 'Oscar Wedding Company',
  location: 'Kerala, India',
  objectPosition: 'center center',
};

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  subtitle: string;
  photo: PhotoItem;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-slide-1',
    eyebrow: 'A MOMENT TO REMEMBER',
    headingLine1: 'Love, in a',
    headingLine2: 'quiet embrace.',
    subtitle: 'A stolen kiss beneath the garden branches captures the warmth and closeness at the heart of their day.',
    photo: {
      id: 'hero-garden-kiss',
      src: '/images/newonoe1img.png',
      alt: 'Bride and groom sharing a tender kiss in a green garden, dressed for their wedding',
      title: 'A Stolen Kiss',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
  },
  {
    id: 'hero-slide-2',
    eyebrow: 'ROOTED IN TRADITION',
    headingLine1: 'Hand in hand,',
    headingLine2: 'heart to heart.',
    subtitle: 'A shared walk beneath a traditional temple roof, where heritage and a new beginning meet.',
    photo: {
      id: 'hero-traditional-walk',
      src: '/images/newhero2.png',
      alt: 'Bride and groom in traditional cream wedding attire walking hand in hand beneath a temple roof',
      title: 'Together in Tradition',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
  },
  {
    id: 'hero-slide-3',
    eyebrow: 'A RAIN-KISSED MOMENT',
    headingLine1: 'A little rain,',
    headingLine2: 'a lot of love.',
    subtitle: 'Caught beneath the garden canopy, their laughter turns a passing shower into a memory all their own.',
    photo: {
      id: 'hero-love-in-rain',
      src: '/images/0.jpg',
      alt: 'Bride and groom smiling together beneath leafy branches as rain falls around them',
      title: 'Love in the Rain',
      location: 'Kerala, India',
      objectPosition: 'center 68%',
    },
  },
  {
    id: 'hero-slide-4',
    eyebrow: 'A GRAND ENTRANCE',
    headingLine1: 'A story framed',
    headingLine2: 'in every detail.',
    subtitle: 'Against the warmth of a heritage doorway, a vivid bridal look and a shared smile make their own kind of magic.',
    photo: {
      id: 'hero-heritage-doorway',
      src: '/images/newhero4.png',
      alt: 'Bride in a red embroidered gown and groom in a dark sherwani standing in a heritage doorway',
      title: 'A Heritage Romance',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
  },
  {
    id: 'hero-slide-5',
    eyebrow: 'FRAMED IN BLOOM',
    headingLine1: 'A love in full',
    headingLine2: 'bloom.',
    subtitle: 'Beneath an arch of scarlet flowers, the newlyweds share a quiet moment against a graceful white chapel.',
    photo: {
      id: 'hero-floral-arch',
      src: '/images/5.png',
      alt: 'Bride and groom sharing a quiet moment beneath a red floral arch outside a white chapel',
      title: 'Under the Flower Arch',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
  },
];

export interface CollageSpread {
  id: number;
  heading: string;
  overlayLeftBw: PhotoItem;
  tallLeft: PhotoItem;
  centerLamp: PhotoItem;
  rightPortraitBw: PhotoItem;
  caption: string;
}

// Editable couple names (`title`) correspond directly to each portrait in Gathered in Love
export const GATHERED_IN_LOVE_PHOTOS: PhotoItem[] = [
  {
    id: 'story-1',
    src: '/images/HD%20%20(1).jpg',
    alt: 'Couple sharing a quiet moment together in a sunlit green field',
    title: 'Ananya & Siddharth',
    location: 'Kochi, Kerala',
    objectPosition: '46% 20%',
  },
  {
    id: 'story-2',
    src: '/images/Hero1.web.jpg',
    alt: 'Bride and groom walking through a traditional tiled courtyard, seen from above',
    title: 'Meera & Daniel',
    location: 'Varkala, Kerala',
    objectPosition: '55% 32%',
  },
  {
    id: 'story-3',
    src: '/images/Hero2.web.jpg',
    alt: 'Bride and groom holding hands beneath a traditional Kerala temple roof',
    title: 'Devika & Arjun',
    location: 'Thrissur, Kerala',
    objectPosition: '50% 20%',
  },
  {
    id: 'story-4',
    src: '/images/Hero3.web.jpg',
    alt: 'Couple sharing a relaxed moment together in a flowered meadow',
    title: 'Nandini & Karthik',
    location: 'Palakkad, Kerala',
    objectPosition: '50% 20%',
  },
  {
    id: 'story-5',
    src: '/images/Hero4.web.jpg',
    alt: 'Bride and groom embracing beside the sea',
    title: 'Lakshmi & Vivek',
    location: 'Fort Kochi, Kerala',
    objectPosition: '54% 22%',
  },
  {
    id: 'story-6',
    src: '/images/Hero5.web.jpg',
    alt: 'Bride and groom sharing a close moment during a wedding ritual',
    title: 'Rhea & Thomas',
    location: 'Kottayam, Kerala',
    objectPosition: '62% 20%',
  },
  {
    id: 'story-7',
    src: '/images/01%20insta_.jpg',
    alt: 'Bride holding a pink lotus bouquet beside the groom at a lotus pond',
    title: 'Gouri & Pranav',
    location: 'Kozhikode, Kerala',
    objectPosition: '48% 20%',
  },
  {
    id: 'story-8',
    src: '/images/03%20insta_.jpg',
    alt: 'Bride offering a lotus flower to the groom beside a lotus pond',
    title: 'Shruti & Rohan',
    location: 'Alappuzha, Kerala',
    objectPosition: '46% 20%',
  },
  {
    id: 'story-9',
    src: '/images/section2img.web.jpg',
    alt: 'Bride and groom sharing an intimate moment during a wedding ritual',
    title: 'Aishwarya & Nithin',
    location: 'Munnar, Kerala',
    objectPosition: '50% 18%',
  },
];

export const COLLAGE_SPREADS: CollageSpread[] = [
  {
    id: 1,
    heading: 'THE ART OF PRESERVING MOMENTS',
    overlayLeftBw: {
      id: 'spread-1-bougainvillea',
      src: '/images/a5.png',
      alt: 'Bride in purple beneath vivid bougainvillea blossoms',
      title: 'Bougainvillea',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
    tallLeft: {
      id: 'spread-1-bride',
      src: '/images/a62.png',
      alt: 'Bride in a pale pink gown seated with a bouquet',
      title: 'The Bride',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
    centerLamp: {
      id: 'spread-1-love-story',
      src: '/images/a7.png',
      alt: 'Couple reading together on a picnic blanket in a green meadow',
      title: 'Love Story',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
    rightPortraitBw: {
      id: 'spread-1-soulmates',
      src: '/images/a8.png',
      alt: 'Bride and groom touching foreheads in a close portrait',
      title: 'Soulmates',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
    caption:
      'From vivid blossoms and a bridal portrait to quiet picnics and close embraces, every frame preserves a distinct part of your love story.',
  },
  {
    id: 2,
    heading: 'A STORY IN EVERY DETAIL',
    overlayLeftBw: {
      id: 'spread-2-whispered-vows',
      src: '/images/a1.png',
      alt: 'Open book and small white flowers beside a wedding dress, with the words Whispered Vows',
      title: 'Whispered Vows',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
    tallLeft: {
      id: 'spread-2-holding-hands',
      src: '/images/a2.png',
      alt: 'Close-up of a bride holding a white rose bouquet while the couple hold hands',
      title: 'Holding Hands',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
    centerLamp: {
      id: 'spread-2-traditional',
      src: '/images/a3.png',
      alt: 'Bride and groom in traditional wedding attire holding hands outside a heritage home',
      title: 'A Traditional Beginning',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
    rightPortraitBw: {
      id: 'spread-2-amore',
      src: '/images/a4.png',
      alt: 'Veiled bride holding a bouquet beneath trees, with the word Amore above her',
      title: 'Amore',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
    caption:
      'Quiet promises, entwined hands and time-honoured rituals reveal the heart of this celebration. We hold onto the tender details that can so easily pass in a moment.',
  },
];

export const INSTAGRAM_FEED_PHOTOS: PhotoItem[] = [
  {
    id: 'ig-1',
    src: '/images/03%20insta_.jpg',
    alt: 'Bride offering a lotus flower to the groom beside a lotus pond',
    title: 'Devika & Arjun',
    location: 'Thrissur, Kerala',
    objectPosition: 'center 22%',
  },
  {
    id: 'ig-2',
    src: '/images/HD%20%20(1).jpg',
    alt: 'Couple sharing a quiet moment together in a sunlit green field',
    title: 'The Unseen Moments',
    location: 'Kerala, India',
    objectPosition: '56% 28%',
  },
  {
    id: 'ig-3',
    src: '/images/Hero5.web.jpg',
    alt: 'Bride and groom sharing a close moment during a wedding ritual',
    title: 'Gouri & Pranav',
    location: 'Kozhikode, Kerala',
    objectPosition: '48% 22%',
  },
  {
    id: 'ig-4',
    src: '/images/Hero3.web.jpg',
    alt: 'Couple sharing a relaxed moment together in a flowered meadow',
    title: 'Sunlit Stillness',
    location: 'Munnar, Kerala',
    objectPosition: '58% 40%',
  },
  {
    id: 'ig-5',
    src: '/images/section2img.web.jpg',
    alt: 'Bride and groom sharing an intimate moment during a wedding ritual',
    title: 'Nandini & Karthik',
    location: 'Palakkad, Kerala',
    objectPosition: 'center 22%',
  },
  {
    id: 'ig-6',
    src: '/images/01%20insta_.jpg',
    alt: 'Bride holding a pink lotus bouquet beside the groom at a lotus pond',
    title: 'Timeless Intimacy',
    location: 'Kerala, India',
    objectPosition: 'center 25%',
  },
  {
    id: 'ig-7',
    src: '/images/Hero4.web.jpg',
    alt: 'Bride and groom embracing beside the sea',
    title: 'Artistry & Romance',
    location: 'Kerala, India',
    objectPosition: 'center 45%',
  },
  {
    id: 'ig-8',
    src: '/images/Hero2.web.jpg',
    alt: 'Bride and groom holding hands beneath a traditional Kerala temple roof',
    title: 'Unscripted Joy',
    location: 'Fort Kochi, Kerala',
    objectPosition: 'center 25%',
  },
  {
    id: 'ig-9',
    src: '/images/Hero1.web.jpg',
    alt: 'Bride and groom walking through a traditional tiled courtyard, seen from above',
    title: 'Sacred Traditions',
    location: 'Guruvayur, Kerala',
    objectPosition: 'center 45%',
  },
  {
    id: 'ig-10',
    src: '/images/HD%20(13).jpg',
    alt: 'Bride and groom sharing a quiet moment as flowers are arranged in her hair',
    title: 'Ananya & Siddharth',
    location: 'Kochi, Kerala',
    objectPosition: '46% 22%',
  },
];

export const LITTLE_THINGS_PHOTOS: [PhotoItem, PhotoItem, PhotoItem, PhotoItem] = [
  {
    id: 'little-1',
    src: '/morethanimages/image.png',
    alt: 'Bride and groom seated together in elegant wedding attire',
    title: 'A Quiet Connection',
    location: 'Kochi, Kerala',
    objectPosition: 'center center',
  },
  {
    id: 'little-2',
    src: '/morethanimages/image copy.png',
    alt: 'Bride and groom sharing a joyful moment beneath green foliage',
    title: 'Joy Beneath the Leaves',
    location: 'Kerala, India',
    objectPosition: 'center center',
  },
  {
    id: 'little-3',
    src: '/morethanimages/image copy 2.png',
    alt: 'Bride and groom looking into each other eyes in a close portrait',
    title: 'A Look That Says It All',
    location: 'Guruvayur, Kerala',
    objectPosition: 'center center',
  },
  {
    id: 'little-4',
    src: '/morethanimages/image copy 3.png',
    alt: 'Newlyweds sharing a tender moment during their wedding ceremony',
    title: 'The Tender Moment',
    location: 'Fort Kochi, Kerala',
    objectPosition: 'center center',
  },
];

export const LITTLE_THINGS_CENTER_PHOTO: PhotoItem = {
  id: 'little-center-kiss',
  src: '/images/kissend.png',
  alt: 'Couple sharing a kiss in a close portrait with Endless Horizon lettering',
  title: 'Endless Horizon',
  location: 'Kerala, India',
};

export function formatSpreadCounter(index: number, total: number): string {
  const safeTotal = Math.max(1, total);
  const clamped = ((index % safeTotal) + safeTotal) % safeTotal;
  const current = String(clamped + 1).padStart(2, '0');
  const max = String(safeTotal).padStart(2, '0');
  return `${current} / ${max}`;
}

export function stepIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (((current + delta) % total) + total) % total;
}

export function computeParallaxOffset(
  sectionTop: number,
  viewportHeight: number,
  bannerHeight: number
): number {
  const travelSpan = viewportHeight + bannerHeight;
  if (travelSpan <= 0 || bannerHeight <= 0) return 0;
  const rawProgress = (viewportHeight - sectionTop) / travelSpan;
  const progress = Math.min(1, Math.max(0, rawProgress));
  const maxShift = bannerHeight * 0.16;
  return (progress - 0.5) * 2 * maxShift;
}

export interface InquiryFormData {
  names: string;
  email: string;
  date: string;
  location: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormData, string>>;
}

export function validateInquiryForm(data: InquiryFormData): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormData, string>> = {};
  if (!data.names.trim()) {
    errors.names = 'Please enter your names.';
  }
  const emailTrimmed = data.email.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.location.trim()) {
    errors.location = 'Please share your wedding city or venue.';
  }
  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Please tell us a little about your celebration.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
