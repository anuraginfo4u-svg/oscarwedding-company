import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import {
  useEffect,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type TouchEvent,
} from 'react';
import type { PhotoItem } from '../utils/gallery';
import { ResponsiveImage } from './ResponsiveImage';

interface LightboxModalProps {
  photos: PhotoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxModalProps) {
  const touchStartX = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const onPrevRef = useRef(onPrev);
  const onNextRef = useRef(onNext);
  const isOpen = activeIndex !== null;

  onCloseRef.current = onClose;
  onPrevRef.current = onPrev;
  onNextRef.current = onNext;

  useEffect(() => {
    if (!isOpen) {
      returnFocusRef.current?.focus();
      return;
    }
    returnFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current();
      if (event.key === 'ArrowLeft') onPrevRef.current();
      if (event.key === 'ArrowRight') onNextRef.current();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (activeIndex === null || !photos[activeIndex]) {
    return null;
  }

  const photo = photos[activeIndex];
  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
    photos.length
  ).padStart(2, '0')}`;

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX === 'number') {
      const deltaX = endX - touchStartX.current;
      if (deltaX <= -45) onNext();
      else if (deltaX >= 45) onPrev();
    }
    touchStartX.current = null;
  };

  const handleDialogKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
    );
    if (!focusableElements?.length) {
      event.preventDefault();
      dialogRef.current?.focus();
      return;
    }

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialogRef.current)) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph: ${photo.title}`}
      tabIndex={-1}
      className="fixed inset-0 z-50 bg-[#2B2A28]/95 text-[#FAF9F6] flex flex-col justify-between p-5 sm:p-8 animate-hero-fade"
      onClick={onClose}
      onKeyDown={handleDialogKeyDown}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between max-w-[1320px] w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-[11px] font-subheading font-medium uppercase tracking-[0.22em] text-[#FAF9F6]">
          OSCAR WEDDING COMPANY
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close photograph viewer"
          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-end text-[#FAF9F6] hover:text-[#FAF9F6] transition-colors"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>
      </div>

      {/* Main Image */}
      <div
        className="flex-1 flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="max-w-[1040px] max-h-[72vh] sm:max-h-[75vh] w-full flex items-center justify-center">
          <ResponsiveImage
            key={photo.id}
            src={photo.src}
            alt={photo.alt}
            decoding="async"
            sizes="(max-width: 640px) 90vw, 1040px"
            className="max-w-full max-h-[72vh] sm:max-h-[75vh] w-auto h-auto object-contain animate-hero-fade"
          />
        </div>
      </div>

      {/* Bottom Controls & Caption */}
      <div
        className="max-w-[1320px] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 border-t border-[#FAF9F6]/15 pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center sm:text-left">
          <p className="font-subheading font-normal text-[20px] sm:text-[22px] text-[#FAF9F6] leading-tight">{photo.title}</p>
          <p className="text-[10.5px] sm:text-[11px] font-sans font-normal uppercase tracking-[0.18em] text-[#FAF9F6] mt-1">
            {photo.location}
          </p>
        </div>

        <div className="flex items-center gap-3 sm:gap-5 text-[12px] font-sans tracking-[0.2em] tabular-nums">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous photograph"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center hover:text-[#FAF9F6] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.25]" />
          </button>
          <span>{counterText}</span>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next photograph"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center hover:text-[#FAF9F6] transition-colors"
          >
            <ArrowRight className="w-4 h-4 stroke-[1.25]" />
          </button>
        </div>
      </div>
    </div>
  );
}
