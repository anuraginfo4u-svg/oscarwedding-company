export interface CouplePhoto {
  file: string;
  src: string;
  alt: string;
}

export interface CoupleStory {
  slug: string;
  name: string;
  cover: CouplePhoto;
  photos: CouplePhoto[];
  featureTitle: string;
  featureSubtitle: string;
  featureDescription: string;
}

const coupleCollections = [
  {
    slug: 'albin-thara',
    name: 'Albin & Thara',
    featureTitle: 'Making Memories',
    featureSubtitle: 'in the little moments',
    featureDescription:
      'In the warmth of a shared project and the joy of making something together, small gestures become the heart of their story.',
    coverFile: 'PHOTO/20.jpg',
    files:
      'PHOTO/1.jpg|PHOTO/11.jpg|PHOTO/12.jpg|PHOTO/13.jpg|PHOTO/14.jpg|PHOTO/15.jpg|PHOTO/17.jpg|PHOTO/2.jpg|PHOTO/20.jpg|PHOTO/25.jpg|PHOTO/26.jpg|PHOTO/3.jpg|PHOTO/4.jpg|PHOTO/7.jpg|PHOTO/9.jpg|PHOTO/A.JPG|PHOTO/B.JPG|PHOTO/C.JPG|PHOTO/D.JPG|PHOTO/E.jpg|PHOTO/F.jpg|PHOTO/G.jpg|PHOTO/H.jpg|PHOTO/J.jpg|PHOTO/K.jpg|PHOTO/L.jpg|PHOTO/M.jpg|PHOTO/O.jpg|PHOTO/p.JPG',
  },
  {
    slug: 'delvin-denina',
    name: 'Delvin & Denina',
    featureTitle: 'A Promise in Bloom',
    featureSubtitle: 'held close, held forever',
    featureDescription:
      'A tender portrait and the quiet moments around it hold the anticipation and emotion of their wedding day.',
    coverFile: 'PHOTO/WEDDING/VSK03314.JPG',
    files:
      'PHOTO/PRE WED/1.jpg|PHOTO/PRE WED/2.jpg|PHOTO/PRE WED/3.jpg|PHOTO/PRE WED/4.jpg|PHOTO/PRE WED/5.jpg|PHOTO/PRE WED/6.jpg|PHOTO/PRE WED/7.jpg|PHOTO/PRE WED/8.jpg|PHOTO/WEDDING/DSC01364.JPG|PHOTO/WEDDING/DSC01379.JPG|PHOTO/WEDDING/DSC01579.JPG|PHOTO/WEDDING/DSC01582.JPG|PHOTO/WEDDING/VSK03058.JPG|PHOTO/WEDDING/VSK03060.JPG|PHOTO/WEDDING/VSK03067.JPG|PHOTO/WEDDING/VSK03084.JPG|PHOTO/WEDDING/VSK03086.JPG|PHOTO/WEDDING/VSK03129.JPG|PHOTO/WEDDING/VSK03133.JPG|PHOTO/WEDDING/VSK03185.JPG|PHOTO/WEDDING/VSK03314.JPG|PHOTO/WEDDING/VSK03323.JPG|PHOTO/WEDDING/VSK03325.JPG|PHOTO/WEDDING/VSK03327.JPG|PHOTO/WEDDING/VSK03340.JPG',
  },
  {
    slug: 'dev-harani',
    name: 'DEV & HARANI',
    featureTitle: 'A Sacred Beginning',
    featureSubtitle: 'woven with tradition',
    featureDescription:
      'The anticipation of the ceremony, the closeness of family and every joyful ritual shape a day filled with meaning.',
    coverFile: 'DEV & HARANI/HD  (1).jpg',
    files:
      'DEV & HARANI/HD  (1).jpg|DEV & HARANI/HD  (2).jpg|DEV & HARANI/HD  (3).jpg|DEV & HARANI/HD  (4).jpg|DEV & HARANI/HD  (5).jpg|DEV & HARANI/HD  (6).jpg|DEV & HARANI/HD  (7).jpg|DEV & HARANI/HD  (8).jpg|DEV & HARANI/HD  (9).jpg',
  },
  {
    slug: 'jibin-lizabeth',
    name: 'Jibin & Lizabeth',
    featureTitle: 'Where We Bloom',
    featureSubtitle: 'beneath open skies',
    featureDescription:
      'By the water, unhurried moments and bright laughter come together in a story shaped by nature and the ease of being close.',
    coverFile: 'pre wed/01/08 insta_.jpg',
    files:
      'pre wed/01/01 insta_.jpg|pre wed/01/02 insta_.jpg|pre wed/01/02 insta_a.jpg|pre wed/01/03 insta_.jpg|pre wed/01/04 insta_.jpg|pre wed/01/05 insta_.jpg|pre wed/01/08 insta_.jpg|pre wed/02/insta_09.jpg|pre wed/02/insta_10.jpg|pre wed/02/insta_11.jpg|pre wed/02/insta_12.jpg|pre wed/02/insta_13.jpg|pre wed/02/insta_14.jpg|pre wed/02/insta_15.jpg|pre wed/02/insta_16.jpg|pre wed/02/insta_17.jpg|pre wed/02/insta_18.jpg|pre wed/02/insta_19.jpg|pre wed/02/insta_20.jpg|pre wed/02/insta_21.jpg|pre wed/02/insta_22.jpg|pre wed/02/insta_23.jpg|pre wed/02/insta_24.jpg|pre wed/02/insta_25.jpg|pre wed/02/insta_26.jpg',
  },
  {
    slug: 'nithin-aleena',
    name: 'Nithin & Aleena',
    featureTitle: 'Close to Forever',
    featureSubtitle: 'a day held gently',
    featureDescription:
      'From quiet anticipation to the moments shared beneath open skies, these photographs preserve the feeling of their day.',
    coverFile: 'WED/1 (2).jpg',
    files:
      'WED/01.jpg|WED/1 (1).jpg|WED/1 (10).jpg|WED/1 (11).jpg|WED/1 (2).jpg|WED/1 (3).jpg|WED/1 (4).jpg|WED/1 (5).jpg|WED/1 (6).jpg|WED/1 (7).jpg|WED/1 (8).jpg|WED/1 (9).jpg',
  },
  {
    slug: 'piyush-akshara',
    name: 'PIYUSH & AKSHARA',
    featureTitle: 'Rooted in Romance',
    featureSubtitle: 'a story through time',
    featureDescription:
      'Heritage architecture and tender portraits meet in a celebration that feels timeless, intimate and deeply their own.',
    coverFile: 'PIYUSH & AKSHARA/oscar (6).jpg',
    files:
      'PIYUSH & AKSHARA/oscar (1).jpg|PIYUSH & AKSHARA/oscar (2).jpg|PIYUSH & AKSHARA/oscar (3).jpg|PIYUSH & AKSHARA/oscar (4).jpg|PIYUSH & AKSHARA/oscar (5).jpg|PIYUSH & AKSHARA/oscar (6).jpg|PIYUSH & AKSHARA/oscar (7).jpg|PIYUSH & AKSHARA/oscar (8).jpg|PIYUSH & AKSHARA/oscar (9).jpg',
  },
  {
    slug: 'rengith-meghna',
    name: 'Rengith & Meghna',
    featureTitle: 'A Day in Full Bloom',
    featureSubtitle: 'love in every ritual',
    featureDescription:
      'Warm family traditions, graceful portraits and quiet glances gather into a celebration filled with tenderness.',
    coverFile: 'WEDDING/a.jpg',
    files:
      'WEDDING/00 (3).jpg|WEDDING/00 (4).jpg|WEDDING/00 (5).jpg|WEDDING/00 (6).jpg|WEDDING/00 (7).jpg|WEDDING/a.jpg|WEDDING/b.jpg|WEDDING/c.jpg|WEDDING/d.jpg|WEDDING/e.jpg|WEDDING/f.jpg|WEDDING/g.jpg|WEDDING/ga.jpg|WEDDING/h.jpg|WEDDING/i.jpg|WEDDING/j.jpg|WEDDING/k.jpg|WEDDING/l.jpg|WEDDING/m.jpg',
  },
  {
    slug: 'suresh-samurthi',
    name: 'SURESH & SAMURTHI',
    featureTitle: 'Celebrating',
    featureSubtitle: 'love in full bloom',
    featureDescription:
      'A celebration of the traditions, tenderness and close family moments that make their wedding story entirely their own.',
    coverFile: 'SURESH & SAMURTHI/HD (9).jpg',
    files:
      'SURESH & SAMURTHI/01 instagram story.jpg|SURESH & SAMURTHI/HD (1).jpg|SURESH & SAMURTHI/HD (13).jpg|SURESH & SAMURTHI/HD (2).jpg|SURESH & SAMURTHI/HD (3).jpg|SURESH & SAMURTHI/HD (4).jpg|SURESH & SAMURTHI/HD (5).jpg|SURESH & SAMURTHI/HD (7).jpg|SURESH & SAMURTHI/HD (8).jpg|SURESH & SAMURTHI/HD (9).jpg',
  },
  {
    slug: 'vivek-sreelakshmi',
    name: 'Vivek & Sreelakshmi',
    featureTitle: 'A Promise Kept',
    featureSubtitle: 'together through it all',
    featureDescription:
      'Traditional details and the smallest exchanged glances give this collection its gentle rhythm, preserving the feeling of their day.',
    coverFile: 'wed/75.JPG',
    files:
      'wed/11.JPG|wed/12.JPG|wed/13.JPG|wed/14.JPG|wed/15.JPG|wed/17.JPG|wed/21.JPG|wed/22.JPG|wed/23.JPG|wed/62.JPG|wed/64.JPG|wed/65.JPG|wed/75.JPG|wed/80.JPG|wed/81.JPG|wed/82.JPG|wed/9.JPG',
  },
] as const;

function getImageSrc(coupleName: string, file: string): string {
  const encodedPath = [coupleName, ...file.split('/')].map(encodeURI).join('/');
  return `/Couplesimg/${encodedPath}`;
}

export const COUPLE_STORIES: CoupleStory[] = coupleCollections.map((collection) => {
  const files = collection.files.split('|');
  const coverFile = collection.coverFile;
  const cover: CouplePhoto = {
    file: coverFile,
    src: getImageSrc(collection.name, coverFile),
    alt: `${collection.name} wedding cover photograph`,
  };

  return {
    slug: collection.slug,
    name: collection.name,
    cover,
    photos: files
      .filter((file) => file !== coverFile)
      .map((file, index) => ({
        file,
        src: getImageSrc(collection.name, file),
        alt: `${collection.name} wedding photograph ${index + 1}`,
      })),
    featureTitle: collection.featureTitle,
    featureSubtitle: collection.featureSubtitle,
    featureDescription: collection.featureDescription,
  };
});

export function getCoupleStoryBySlug(slug: string): CoupleStory | undefined {
  return COUPLE_STORIES.find((story) => story.slug === slug);
}

export function getCoupleStoryFromPath(pathname: string): CoupleStory | undefined {
  const match = /^\/stories\/([^/]+)\/?$/.exec(pathname);
  return match ? getCoupleStoryBySlug(match[1]) : undefined;
}
