import type { PhotoItem } from '../utils/gallery';
import { Reveal } from './Reveal';

interface MomentsInBetweenSectionProps {
  onSelectPhoto?: (photo: PhotoItem) => void;
}

export const MOMENTS_BRIDE_PHOTO: PhotoItem = {
  id: 'moments-bride',
  src: '/images/oscar-brand-portrait.png',
  alt: 'Bride smiling peacefully in profile as fresh jasmine flowers are pinned into her hair',
  title: 'The Unseen Moments',
  location: 'Kerala, India',
  objectPosition: 'center 30%',
};

const YOUTUBE_VIDEO_ID = 'Vr-WvoInbu4';
const YOUTUBE_EMBED_SRC =
  `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}` +
  `?autoplay=1&mute=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}` +
  `&controls=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0&playsinline=1&showinfo=0`;

export function MomentsInBetweenSection({
  onSelectPhoto: _onSelectPhoto,
}: MomentsInBetweenSectionProps) {
  return (
    <section
      id="blog"
      className="relative bg-[#FAF9F6] text-[#2B2A28] pt-14 pb-10 md:pt-20 md:pb-14 overflow-hidden"
    >
      {/* Lower ivory band slicing behind the lower third of the centered video */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#E8E2DA]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Centered Header */}
        <Reveal className="text-center max-w-[780px] mx-auto mb-8 sm:mb-10 md:mb-12">
          <p className="text-[10px] md:text-[11px] font-subheading font-medium uppercase tracking-[0.26em] text-[#2B2A28]">
            OSCAR WEDDING COMPANY
          </p>
          <div className="w-8 h-px bg-[#E8E2DA] mx-auto my-4" aria-hidden="true" />
          <h2 className="font-serif font-light uppercase text-[30px] sm:text-[42px] lg:text-[50px] leading-[1.08] tracking-[0.02em] text-[#2B2A28]">
            THE MOMENTS IN BETWEEN.
          </h2>
        </Reveal>

        {/* Symmetric 3-Zone Editorial Layout — Media Perfectly Centered */}
        <Reveal delayMs={80}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,660px)_1fr] xl:grid-cols-[1fr_minmax(0,740px)_1fr] items-center gap-6 lg:gap-6">
            {/* Left Short Paragraph + Thin Line */}
            <div className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left lg:pb-24">
              <p className="font-sans font-normal text-[13px] leading-[1.72] text-[#2B2A28]/90 max-w-[340px] lg:max-w-[186px]">
                Beyond the ceremonies and grand celebrations, it&rsquo;s the quieter moments that often
                stay with you forever.
              </p>
              <div className="w-10 h-px bg-[#E8E2DA] mt-5 lg:mt-6" aria-hidden="true" />
            </div>

            {/* Perfectly Centered Responsive Cinematic YouTube Video */}
            <div className="w-full max-w-[740px] mx-auto">
              <div className="relative w-full aspect-video overflow-hidden bg-[#F1ECE7]">
                <iframe
                  src={YOUTUBE_EMBED_SRC}
                  title="The Moments in Between — Oscar Wedding Company Film"
                  loading="lazy"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  tabIndex={-1}
                  className="pointer-events-none absolute inset-0 w-full h-full border-0 scale-[1.02]"
                />
              </div>
            </div>

            {/* Right Vertical Label */}
            <div className="flex justify-center lg:justify-end items-center lg:pr-3 lg:pb-24">
              <span className="lg:vertical-label text-[10px] md:text-[10.5px] font-subheading font-medium uppercase tracking-[0.28em] text-[#2B2A28] whitespace-nowrap select-none">
                THE UNSEEN MOMENTS
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
