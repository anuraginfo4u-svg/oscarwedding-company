import { ArrowLeft } from 'lucide-react';
import type { PhotoItem } from '../utils/gallery';
import { BeautyStoriesGallery } from './PhotographyFilmsSection';
import { FooterSection } from './FooterSection';
import { ResponsiveImage } from './ResponsiveImage';

interface BeautyStoriesPageProps {
  onSelectPhoto: (photo: PhotoItem) => void;
  onOpenInquiry: () => void;
  onBack: () => void;
}

export function BeautyStoriesPage({
  onSelectPhoto,
  onOpenInquiry,
  onBack,
}: BeautyStoriesPageProps) {
  return (
    <>
      <main className="min-h-screen bg-[#FAF9F6] text-[#2B2A28]">
        <header className="border-b border-[#2B2A28]/10 px-5 py-5 sm:px-8 sm:py-7 lg:px-[6.5vw]">
          <div className="mx-auto flex max-w-[1500px] items-center justify-between">
            <a
              href="/"
              aria-label="Oscar Wedding Company Home"
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                  return;
                }
                event.preventDefault();
                onBack();
              }}
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
            >
              <ResponsiveImage
                src="/images/oscar-logo.png"
                alt="Oscar Wedding Company"
                width="180"
                height="60"
                sizes="140px"
                className="h-auto w-[140px] object-contain sm:w-[160px]"
              />
            </a>
            <a
              href="/"
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                  return;
                }
                event.preventDefault();
                onBack();
              }}
              className="inline-flex min-h-11 items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#2B2A28] transition-colors hover:text-[#A8927B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
            >
              <ArrowLeft className="h-4 w-4 stroke-[1.25]" aria-hidden="true" />
              Back to home
            </a>
          </div>
        </header>

        <BeautyStoriesGallery onSelectPhoto={onSelectPhoto} />
      </main>
      <FooterSection onOpenInquiry={onOpenInquiry} />
    </>
  );
}
