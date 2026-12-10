import { forwardRef, useRef, type ImgHTMLAttributes, type SyntheticEvent } from 'react';
import { getMediaDimensions, getResponsiveImageSrcSet } from '../utils/responsiveImages';

type ResponsiveImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  sizes?: string;
};

const DEFAULT_SIZES = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw';

export const ResponsiveImage = forwardRef<HTMLImageElement, ResponsiveImageProps>(
  function ResponsiveImage({ src, sizes = DEFAULT_SIZES, onError, ...props }, forwardedRef) {
    const sourceRef = useRef<HTMLSourceElement>(null);
    const dimensions = typeof src === 'string' ? getMediaDimensions(src) : undefined;
    const srcSet = typeof src === 'string' ? getResponsiveImageSrcSet(src) : undefined;
    const handleError = (event: SyntheticEvent<HTMLImageElement>) => {
      const image = event.currentTarget;
      if (
        image.dataset.fallbackAttempted !== 'true' &&
        image.currentSrc !== src &&
        typeof src === 'string'
      ) {
        image.dataset.fallbackAttempted = 'true';
        sourceRef.current?.removeAttribute('srcset');
        image.src = src;
      }
      onError?.(event);
    };

    return (
      <picture className="contents">
        {srcSet && (
          <source
            ref={sourceRef}
            type="image/webp"
            srcSet={srcSet}
            sizes={sizes}
            className="hidden"
          />
        )}
        <img
          {...props}
          ref={forwardedRef}
          src={src}
          srcSet={undefined}
          sizes={sizes}
          width={props.width ?? dimensions?.width}
          height={props.height ?? dimensions?.height}
          onError={handleError}
        />
      </picture>
    );
  },
);
