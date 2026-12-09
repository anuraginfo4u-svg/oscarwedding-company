import test from 'node:test';
import assert from 'node:assert/strict';
import { getMediaDimensions, getResponsiveImageSrcSet } from './responsiveImages';

test('Responsive hero image candidates use WebP widths bounded by the source image', () => {
  assert.equal(
    getResponsiveImageSrcSet('/images/M3.png'),
    '/images/M3.png.w480.webp 480w, /images/M3.png.w960.webp 960w, /images/M3.png.w1600.webp 1600w, /images/M3.png.w2400.webp 2400w',
  );
});

test('Encoded gallery paths resolve intrinsic dimensions and responsive URLs', () => {
  assert.deepEqual(getMediaDimensions('/images/HD%20%20(1).jpg'), {
    width: 2400,
    height: 1600,
  });
  assert.match(
    getResponsiveImageSrcSet('/images/HD%20%20(1).jpg') ?? '',
    /HD%20%20\(1\)\.jpg\.w960\.webp 960w/,
  );
});

test('Unknown image assets remain on their original source', () => {
  assert.equal(getMediaDimensions('/images/unknown.jpg'), undefined);
  assert.equal(getResponsiveImageSrcSet('/images/unknown.jpg'), undefined);
  assert.equal(getResponsiveImageSrcSet('/images/logo.svg'), undefined);
  assert.equal(getMediaDimensions('/images/%E0%A4%A.jpg'), undefined);
});
