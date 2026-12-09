import { MEDIA_DIMENSIONS } from './mediaDimensions';

const RESPONSIVE_WIDTHS = [480, 960, 1600, 2400];

export function getMediaDimensions(src: string) {
  let pathname = src.split(/[?#]/, 1)[0];
  try {
    pathname = decodeURIComponent(pathname);
  } catch {
    return undefined;
  }
  return MEDIA_DIMENSIONS[pathname];
}

export function getResponsiveImageSrcSet(src: string): string | undefined {
  const dimensions = getMediaDimensions(src);
  if (!dimensions || !/\.(?:jpe?g|png)$/i.test(src)) return undefined;

  const widths = [...new Set(RESPONSIVE_WIDTHS.map((width) => Math.min(width, dimensions.width)))];
  return widths
    .map((width) => `${src.replace(/\.(jpe?g|png)$/i, `.$1.w${width}.webp`)} ${width}w`)
    .join(', ');
}
