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
    eyebrow: 'OSCAR WEDDING COMPANY',
    headingLine1: "'Timeless,",
    headingLine2: "in every frame.'",
    subtitle: 'We capture the beauty, emotion and quiet moments that make every wedding uniquely yours.',
    photo: {
      id: 'hero-couple',
      src: '/images/Hero1.web.jpg',
      alt: 'Bride in a red sari and groom walking through a traditional tiled courtyard, viewed from above',
      title: 'Artistry & Romance',
      location: 'Kerala, India',
      objectPosition: 'center center',
    },
  },
  {
    id: 'hero-slide-2',
    eyebrow: 'BEFORE THE CEREMONY',
    headingLine1: 'The quiet before',
    headingLine2: 'it all begins.',
    subtitle: 'A tender pause before the day unfolds, where every quiet gesture carries its own meaning.',
    photo: {
      id: 'hero-bride-jasmine',
      src: '/images/Hero2.web.jpg',
      alt: 'Bride and groom holding hands beneath a traditional Kerala temple roof',
      title: 'Grace & Stillness',
      location: 'Thrissur, Kerala',
      objectPosition: 'center 25%',
    },
  },
  {
    id: 'hero-slide-3',
    eyebrow: 'ROOTED IN TRADITION',
    headingLine1: 'Held by tradition',
    headingLine2: 'and shaped by love.',
    subtitle: 'Honouring the rituals, familiar faces and family stories that make your celebration your own.',
    photo: {
      id: 'hero-devika-arjun',
      src: '/images/Hero3.web.jpg',
      alt: 'Couple reclining together in a flowered meadow',
      title: 'Devika & Arjun',
      location: 'Thrissur, Kerala',
      objectPosition: 'center 22%',
    },
  },
  {
    id: 'hero-slide-4',
    eyebrow: 'BY THE COASTAL HORIZON',
    headingLine1: 'A tender pause',
    headingLine2: 'before the kiss.',
    subtitle: 'Intimate portraits by the water, held in the soft light and calm of the coastal horizon.',
    photo: {
      id: 'hero-meera-daniel',
      src: '/images/Hero5.web.jpg',
      alt: 'Bride and groom sharing a close moment during a wedding ritual',
      title: 'Meera & Daniel',
      location: 'Varkala, Kerala',
      objectPosition: '54% 35%',
    },
  },
  {
    id: 'hero-slide-5',
    eyebrow: 'SACRED COURTYARDS',
    headingLine1: 'Where sea and sky',
    headingLine2: 'meet your story.',
    subtitle: 'Modern love finds its place among storied halls, carved wood and the grace of a shared walk.',
    photo: {
      id: 'hero-shruti-rohan',
      src: '/images/Hero4.web.jpg',
      alt: 'Couple embracing at the beach with the sea behind them',
      title: 'Shruti & Rohan',
      location: 'Alappuzha, Kerala',
      objectPosition: '46% 22%',
    },
  },
];

export interface CollageSpread {
  id: number;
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
    src: '/images/oscar-brand-portrait.png',
    alt: 'Bride with jasmine flowers and groom sharing an intimate smile outdoors',
    title: 'Ananya & Siddharth',
    location: 'Kochi, Kerala',
    objectPosition: '46% 20%',
  },
  {
    id: 'story-2',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Couple standing beside serene coastal waters beneath coastal trees',
    title: 'Meera & Daniel',
    location: 'Varkala, Kerala',
    objectPosition: '55% 32%',
  },
  {
    id: 'story-3',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Traditional Kerala couple gazing warmly at one another in ivory attire',
    title: 'Devika & Arjun',
    location: 'Thrissur, Kerala',
    objectPosition: '50% 20%',
  },
  {
    id: 'story-4',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Bride in red silk saree resting close to groom in ivory kurta indoors',
    title: 'Nandini & Karthik',
    location: 'Palakkad, Kerala',
    objectPosition: '50% 20%',
  },
  {
    id: 'story-5',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Black and white candid close-up of laughing bride and groom',
    title: 'Lakshmi & Vivek',
    location: 'Fort Kochi, Kerala',
    objectPosition: '54% 22%',
  },
  {
    id: 'story-6',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Couple standing together at a carved heritage wooden doorway with floral bouquet',
    title: 'Rhea & Thomas',
    location: 'Kottayam, Kerala',
    objectPosition: '62% 20%',
  },
  {
    id: 'story-7',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Radiant bride smiling as gold earrings are adjusted during wedding preparations',
    title: 'Gouri & Pranav',
    location: 'Kozhikode, Kerala',
    objectPosition: '48% 20%',
  },
  {
    id: 'story-8',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Couple walking side by side beneath carved heritage wooden pillars',
    title: 'Shruti & Rohan',
    location: 'Alappuzha, Kerala',
    objectPosition: '46% 20%',
  },
  {
    id: 'story-9',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Bride laughing upward in embrace with groom amid lush greenery',
    title: 'Aishwarya & Nithin',
    location: 'Munnar, Kerala',
    objectPosition: '50% 18%',
  },
];

export const COLLAGE_SPREADS: CollageSpread[] = [
  {
    id: 1,
    overlayLeftBw: {
      id: 'spread-1-bw-arch',
      src: '/images/collage-bw-arch.png',
      alt: 'Monochrome photograph of traditional Kerala tiled veranda roof and hanging brass lamp',
      title: 'Heritage Veranda',
      location: 'Thrissur, Kerala',
      objectPosition: 'center center',
    },
    tallLeft: {
      id: 'spread-1-walk',
      src: '/images/oscar-brand-portrait.png',
      alt: 'Couple in traditional ivory attire walking together beneath golden sunlit trees',
      title: 'Golden Hour Walk',
      location: 'Kochi, Kerala',
      objectPosition: 'center 30%',
    },
    centerLamp: {
      id: 'spread-1-lamp',
      src: '/images/collage-lamp.png',
      alt: 'Traditional Kerala brass nilavilakku oil lamp adorned with fresh jasmine garlands',
      title: 'Sacred Traditions',
      location: 'Guruvayur, Kerala',
      objectPosition: 'center center',
    },
    rightPortraitBw: {
      id: 'spread-1-bw-couple',
      src: '/images/oscar-brand-portrait.png',
      alt: 'Black and white intimate portrait of joyful bride and groom',
      title: 'Unscripted Joy',
      location: 'Fort Kochi, Kerala',
      objectPosition: 'center 25%',
    },
    caption:
      'We document weddings with a blend of candid emotion and cinematic storytelling, preserving the people, traditions, and moments that make your celebration uniquely yours.',
  },
  {
    id: 2,
    overlayLeftBw: {
      id: 'spread-2-bw-couple',
      src: '/images/oscar-brand-portrait.png',
      alt: 'Monochrome close-up of laughing couple sharing a quiet moment',
      title: 'Quiet Laughter',
      location: 'Fort Kochi, Kerala',
      objectPosition: 'center 25%',
    },
    tallLeft: {
      id: 'spread-2-arch',
      src: '/images/about-architecture.png',
      alt: 'Warm afternoon light and tree shadows across traditional Kerala heritage courtyard walls',
      title: 'Courtyard Light',
      location: 'Thrissur, Kerala',
      objectPosition: 'center center',
    },
    centerLamp: {
      id: 'spread-2-pillars',
      src: '/images/oscar-brand-portrait.png',
      alt: 'Couple framed by historic timber columns in warm ceremony light',
      title: 'Timeless Architecture',
      location: 'Alappuzha, Kerala',
      objectPosition: 'center 25%',
    },
    rightPortraitBw: {
      id: 'spread-2-saree',
      src: '/images/oscar-brand-portrait.png',
      alt: 'Bride in crimson silk saree and groom in quiet indoor portrait',
      title: 'Heirloom Grace',
      location: 'Palakkad, Kerala',
      objectPosition: 'center 22%',
    },
    caption:
      'From sunlit heritage courtyards to late-evening celebrations, every frame is crafted with patience, natural light, and an enduring respect for your story.',
  },
];

export const INSTAGRAM_FEED_PHOTOS: PhotoItem[] = [
  {
    id: 'ig-1',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Couple smiling warmly together in traditional ivory attire',
    title: 'Devika & Arjun',
    location: 'Thrissur, Kerala',
    objectPosition: 'center 22%',
  },
  {
    id: 'ig-2',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Bride smiling peacefully as fresh jasmine flowers are pinned into her hair',
    title: 'The Unseen Moments',
    location: 'Kerala, India',
    objectPosition: '56% 28%',
  },
  {
    id: 'ig-3',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Radiant bride smiling as gold earrings are adjusted before the ceremony',
    title: 'Gouri & Pranav',
    location: 'Kozhikode, Kerala',
    objectPosition: '48% 22%',
  },
  {
    id: 'ig-4',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Couple resting softly together at golden hour beneath sunlit leaves',
    title: 'Sunlit Stillness',
    location: 'Munnar, Kerala',
    objectPosition: '58% 40%',
  },
  {
    id: 'ig-5',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Bride in crimson silk saree resting gently beside groom',
    title: 'Nandini & Karthik',
    location: 'Palakkad, Kerala',
    objectPosition: 'center 22%',
  },
  {
    id: 'ig-6',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Bride adorned with jasmine flowers and groom sharing an intimate smile',
    title: 'Timeless Intimacy',
    location: 'Kerala, India',
    objectPosition: 'center 25%',
  },
  {
    id: 'ig-7',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Bride and groom embracing quietly before sandstone domes',
    title: 'Artistry & Romance',
    location: 'Kerala, India',
    objectPosition: 'center 45%',
  },
  {
    id: 'ig-8',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Monochrome portrait of bride laughing joyfully beside groom',
    title: 'Unscripted Joy',
    location: 'Fort Kochi, Kerala',
    objectPosition: 'center 25%',
  },
  {
    id: 'ig-9',
    src: '/images/collage-lamp.png',
    alt: 'Traditional Kerala brass nilavilakku oil lamp adorned with jasmine garlands',
    title: 'Sacred Traditions',
    location: 'Guruvayur, Kerala',
    objectPosition: 'center 45%',
  },
  {
    id: 'ig-10',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Bride and groom sharing a quiet moment outdoors',
    title: 'Ananya & Siddharth',
    location: 'Kochi, Kerala',
    objectPosition: '46% 22%',
  },
];

export const LITTLE_THINGS_PHOTOS: [PhotoItem, PhotoItem, PhotoItem, PhotoItem] = [
  {
    id: 'little-1',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Bride and groom walking hand in hand beneath warm sunlit trees',
    title: 'Golden Hour Walk',
    location: 'Kochi, Kerala',
    objectPosition: 'center 32%',
  },
  {
    id: 'little-2',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Bride adorned with fresh jasmine flowers laughing softly close to groom',
    title: 'Shared Laughter',
    location: 'Kerala, India',
    objectPosition: 'center 25%',
  },
  {
    id: 'little-3',
    src: '/images/collage-lamp.png',
    alt: 'Traditional Kerala brass nilavilakku oil lamp adorned with fresh jasmine garlands',
    title: 'Sacred Details',
    location: 'Guruvayur, Kerala',
    objectPosition: 'center center',
  },
  {
    id: 'little-4',
    src: '/images/oscar-brand-portrait.png',
    alt: 'Black and white intimate portrait of bride smiling against groom',
    title: 'Unplanned Moments',
    location: 'Fort Kochi, Kerala',
    objectPosition: 'center 24%',
  },
];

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
