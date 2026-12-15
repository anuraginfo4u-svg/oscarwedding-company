import type {CoupleStory} from './coupleStories';

export const SITE_ORIGIN = 'https://oscarweddingcompany.com';
export const HOME_IMAGE = '/images/Hero1.web.jpg';
export const HOME_IMAGE_ALT = 'Bride and groom walking through a traditional tiled courtyard, seen from above';

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
}

export const HOME_PAGE_SEO: PageSeo = {
  title: 'Wedding Photography & Films in Kerala | Oscar Wedding Company',
  description:
    'Wedding photography and cinematic films in Kerala, Kochi, Coimbatore and Bengaluru. Oscar Wedding Company preserves heartfelt celebrations through timeless storytelling.',
  path: '/',
  image: HOME_IMAGE,
  imageAlt: HOME_IMAGE_ALT,
};

export const BEAUTY_STORIES_PAGE_SEO: PageSeo = {
  title: 'Beauty in Between | Oscar Wedding Company',
  description:
    'Explore the candid photographs, quiet details and joyful moments that make each wedding story personal.',
  path: '/beauty-stories',
  image: HOME_IMAGE,
  imageAlt: HOME_IMAGE_ALT,
};

export const LOCATIONS_PAGE_SEO: PageSeo = {
  title: 'Wedding Photography Studios | Oscar Wedding Company',
  description:
    'Find Oscar Wedding Company studio locations in Bengaluru, Aluva in Kerala and Coimbatore, and explore wedding photography and films.',
  path: '/locations',
  image: '/images/oscar-logo.png',
  imageAlt: 'Oscar Wedding Company logo',
};

export function getCoupleStoryPageSeo(
  story: Pick<CoupleStory, 'name' | 'slug' | 'featureDescription' | 'cover'>,
): PageSeo {
  return {
    title: `${story.name} Wedding Story | Oscar Wedding Company`,
    description: `${story.featureDescription} View ${story.name}'s wedding photography story by Oscar Wedding Company.`,
    path: `/stories/${story.slug}`,
    image: story.cover.src,
    imageAlt: story.cover.alt,
  };
}

export function createWebPageStructuredData(page: PageSeo) {
  const canonicalUrl = new URL(page.path, SITE_ORIGIN).href;
  const imageUrl = new URL(page.image, SITE_ORIGIN).href;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    about: { '@id': `${SITE_ORIGIN}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: imageUrl,
      caption: page.imageAlt,
    },
    inLanguage: 'en-IN',
  };
}
