import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  COUPLE_STORIES,
  getCoupleStoryFromPath,
} from './coupleStories';
import {
  COLLAGE_SPREADS,
  GATHERED_IN_LOVE_PHOTOS,
  HERO_SLIDES,
  INSTAGRAM_FEED_PHOTOS,
  LITTLE_THINGS_CENTER_PHOTO,
  LITTLE_THINGS_PHOTOS,
  computeParallaxOffset,
  formatSpreadCounter,
  stepIndex,
  validateInquiryForm,
} from './gallery';

test('Hero slider defines exactly 5 distinct wedding slides with complete text content', () => {
  assert.equal(HERO_SLIDES.length, 5);
  assert.deepEqual(
    HERO_SLIDES.map((slide) => slide.photo.src),
    [
      '/images/newonoe1img.png',
      '/images/newhero2.png',
      '/images/0.jpg',
      '/images/newhero4.png',
      '/images/5.png',
    ],
  );
  const uniqueIds = new Set(HERO_SLIDES.map((s) => s.id));
  assert.equal(uniqueIds.size, 5);
  for (const slide of HERO_SLIDES) {
    assert.ok(slide.eyebrow.length > 0);
    assert.ok(slide.headingLine1.length > 0);
    assert.ok(slide.headingLine2.length > 0);
    assert.ok(slide.subtitle.length > 0);
    assert.ok(slide.photo.src.startsWith('/images/'));
    assert.ok(slide.photo.alt.trim().length > 0);
    assert.ok(slide.photo.title.trim().length > 0);
  }
});

test('Gathered in Love collection contains exactly 9 couple photographs with names', () => {
  assert.equal(GATHERED_IN_LOVE_PHOTOS.length, 9);
  for (const item of GATHERED_IN_LOVE_PHOTOS) {
    assert.ok(item.title.trim().length > 0);
  }
  assert.equal(new Set(GATHERED_IN_LOVE_PHOTOS.map((item) => item.src)).size, 9);
});

test('Couple stories include every photograph from each existing folder exactly once', () => {
  const couplesRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../public/Couplesimg');
  const folders = readdirSync(couplesRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  assert.equal(COUPLE_STORIES.length, 9);
  assert.deepEqual(COUPLE_STORIES.map((story) => story.name).sort(), folders);

  const listFiles = (directory: string, prefix = ''): string[] =>
    readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
      const relativePath = prefix ? `${prefix}/${entry.name}` : entry.name;
      return entry.isDirectory()
        ? listFiles(resolve(directory, entry.name), relativePath)
        : [relativePath];
    });

  let photoCount = 0;
  for (const story of COUPLE_STORIES) {
    const actualFiles = listFiles(resolve(couplesRoot, story.name)).sort();
    const storyFiles = [story.cover.file, ...story.photos.map((photo) => photo.file)].sort();
    assert.deepEqual(storyFiles, actualFiles, story.name);
    assert.equal(new Set(storyFiles).size, storyFiles.length, story.name);
    const coverPath = [story.name, ...story.cover.file.split('/')]
      .map(encodeURI)
      .join('/');
    assert.equal(story.cover.src, `/Couplesimg/${coverPath}`);
    photoCount += storyFiles.length;
  }
  assert.equal(photoCount, 155);
});

test('Couple story feature captions are complete and unique to each couple', () => {
  for (const story of COUPLE_STORIES) {
    assert.ok(story.featureTitle.trim().length > 0, story.name);
    assert.ok(story.featureSubtitle.trim().length > 0, story.name);
    assert.ok(story.featureDescription.trim().length > 0, story.name);
  }
  assert.equal(new Set(COUPLE_STORIES.map((story) => story.featureTitle)).size, COUPLE_STORIES.length);
  assert.equal(new Set(COUPLE_STORIES.map((story) => story.featureSubtitle)).size, COUPLE_STORIES.length);
  assert.equal(new Set(COUPLE_STORIES.map((story) => story.featureDescription)).size, COUPLE_STORIES.length);
});

test('Couple story paths resolve only known story slugs', () => {
  assert.equal(getCoupleStoryFromPath('/stories/albin-thara')?.name, 'Albin & Thara');
  assert.equal(getCoupleStoryFromPath('/stories/albin-thara/')?.name, 'Albin & Thara');
  assert.equal(getCoupleStoryFromPath('/stories/not-a-couple'), undefined);
});

test('Collage spreads contain 2 spreads for 01 / 02 pagination', () => {
  assert.equal(COLLAGE_SPREADS.length, 2);
});

test('Each collage spread uses its assigned local photographs', () => {
  assert.deepEqual(
    [
      COLLAGE_SPREADS[0].overlayLeftBw.src,
      COLLAGE_SPREADS[0].tallLeft.src,
      COLLAGE_SPREADS[0].centerLamp.src,
      COLLAGE_SPREADS[0].rightPortraitBw.src,
    ],
    ['/images/a5.png', '/images/a62.png', '/images/a7.png', '/images/a8.png'],
  );
  assert.deepEqual(
    [
      COLLAGE_SPREADS[1].overlayLeftBw.src,
      COLLAGE_SPREADS[1].tallLeft.src,
      COLLAGE_SPREADS[1].centerLamp.src,
      COLLAGE_SPREADS[1].rightPortraitBw.src,
    ],
    [
      '/images/a1.png',
      '/images/a2.png',
      '/images/a3.png',
      '/images/a4.png',
    ],
  );
});

test('Instagram feed defines at least 8 distinct wedding photographs from local assets', () => {
  assert.ok(INSTAGRAM_FEED_PHOTOS.length >= 8);
  const uniqueIds = new Set(INSTAGRAM_FEED_PHOTOS.map((item) => item.id));
  assert.equal(uniqueIds.size, INSTAGRAM_FEED_PHOTOS.length);
  for (const item of INSTAGRAM_FEED_PHOTOS) {
    assert.ok(item.src.startsWith('/images/'));
    assert.ok(item.alt.trim().length > 0);
  }
  assert.equal(new Set(INSTAGRAM_FEED_PHOTOS.map((item) => item.src)).size, INSTAGRAM_FEED_PHOTOS.length);
});

test('The Little Things defines exactly 4 distinct local wedding photographs', () => {
  assert.equal(LITTLE_THINGS_PHOTOS.length, 4);
  assert.deepEqual(
    LITTLE_THINGS_PHOTOS.map((item) => item.src),
    [
      '/morethanimages/image.png',
      '/morethanimages/image copy.png',
      '/morethanimages/image copy 2.png',
      '/morethanimages/image copy 3.png',
    ]
  );
  assert.equal(LITTLE_THINGS_CENTER_PHOTO.src, '/images/kissend.png');
  const uniqueIds = new Set(LITTLE_THINGS_PHOTOS.map((item) => item.id));
  assert.equal(uniqueIds.size, 4);
  for (const item of LITTLE_THINGS_PHOTOS) {
    assert.ok(item.src.startsWith('/morethanimages/'));
    assert.ok(item.alt.trim().length > 0);
  }
  assert.equal(new Set(LITTLE_THINGS_PHOTOS.map((item) => item.src)).size, LITTLE_THINGS_PHOTOS.length);
});

test('formatSpreadCounter formats zero-padded pagination label', () => {
  assert.equal(formatSpreadCounter(0, 2), '01 / 02');
  assert.equal(formatSpreadCounter(1, 2), '02 / 02');
  assert.equal(formatSpreadCounter(2, 2), '01 / 02');
  assert.equal(formatSpreadCounter(-1, 2), '02 / 02');
});

test('stepIndex wraps cleanly across bounds', () => {
  assert.equal(stepIndex(0, 1, 2), 1);
  assert.equal(stepIndex(1, 1, 2), 0);
  assert.equal(stepIndex(0, -1, 2), 1);
  assert.equal(stepIndex(0, -1, 9), 8);
});

test('computeParallaxOffset interpolates smoothly and clamps across viewport travel', () => {
  const vh = 900;
  const banner = 310;
  const maxShift = banner * 0.16;

  // Entering from bottom of viewport -> clamped at -maxShift
  assert.ok(Math.abs(computeParallaxOffset(1000, vh, banner) - -maxShift) < 0.001);
  // Centered in viewport -> 0 offset
  const midTop = (vh - banner) / 2;
  assert.ok(Math.abs(computeParallaxOffset(midTop, vh, banner)) < 0.001);
  // Continuing past sticky lock (0 -> -banner) stays monotonic and smooth
  const atPin = computeParallaxOffset(0, vh, banner);
  const atCovered = computeParallaxOffset(-banner, vh, banner);
  assert.ok(atPin > 0 && atPin < maxShift);
  assert.ok(Math.abs(atCovered - maxShift) < 0.001);
});

test('validateInquiryForm rejects empty required fields and accepts valid submissions', () => {
  const invalid = validateInquiryForm({
    names: '',
    email: 'invalid-email',
    date: '',
    location: '',
    message: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.names);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.location);
  assert.ok(invalid.errors.message);

  const valid = validateInquiryForm({
    names: 'Ananya & Siddharth',
    email: 'ananya@example.com',
    date: '2026-12-18',
    location: 'Kochi, Kerala',
    message: 'We are celebrating our intimate heritage wedding in Fort Kochi this December.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
