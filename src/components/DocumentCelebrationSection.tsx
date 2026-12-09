import { Reveal } from './Reveal';
import { ResponsiveImage } from './ResponsiveImage';

interface DocumentCelebrationSectionProps {
  onOpenInquiry: () => void;
}

export function DocumentCelebrationSection({
  onOpenInquiry,
}: DocumentCelebrationSectionProps) {
  return (
    <section
      id="celebration"
      aria-labelledby="celebration-heading"
      className="relative bg-[#E8E2DA] text-[#2B2A28] overflow-hidden"
    >
      {/* Desktop Right-Bleed Sunlit Couple Photography + Soft Left Ivory Fade */}
      <div
        className="hidden xl:block pointer-events-none absolute inset-y-0 right-0 xl:w-[64%]"
        aria-hidden="true"
      >
        <ResponsiveImage
          src="/images/HD%20(13).jpg"
          alt=""
          loading="lazy"
          decoding="async"
          sizes="(max-width: 1279px) 100vw, 64vw"
          className="w-full h-full object-cover object-[center_bottom]"
        />
      </div>

      {/* Left-Aligned Editorial Content inside Shared Site Container */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-8 sm:pt-20 sm:pb-12 lg:py-20 xl:py-32">
        <Reveal className="max-w-[440px] xl:-ml-12">
          <p className="text-[10px] md:text-[11px] font-subheading font-medium uppercase tracking-[0.26em] text-[#2B2A28]/85">
            YOUR STORY STARTS HERE
          </p>

          <div className="w-7 h-px bg-[#A8927B]/70 my-5" aria-hidden="true" />

          <h2
            id="celebration-heading"
            className="font-silk font-extralight not-italic text-[36px] sm:text-[46px] lg:text-[54px] leading-[1.06] tracking-[-0.01em] text-[#2B2A28]"
          >
            Let&rsquo;s Document
            <br />
            Your Celebration.
          </h2>

          <p className="mt-5 font-sans font-normal text-[13.5px] md:text-[14.5px] leading-[1.68] text-[#2B2A28]/80 max-w-[360px]">
            Tell us about your plans and we&rsquo;ll get back to you with a personalised approach.
          </p>

          <div className="mt-7 sm:mt-8">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="group inline-flex items-center gap-3.5 rounded-full bg-[#2B2A28] hover:bg-[#2B2A28] text-[#FAF9F6] px-7 py-3.5 min-h-[44px] text-[12.5px] md:text-[13px] font-sans font-medium tracking-[0.04em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
            >
              <span>Get in Touch</span>
              <svg
                width="16"
                height="10"
                viewBox="0 0 16 10"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover:translate-x-1"
              >
                <line x1="1" y1="5" x2="14.5" y2="5" stroke="currentColor" strokeWidth="1.2" />
                <path
                  d="M11 1.5L14.75 5L11 8.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </Reveal>
      </div>

      {/* Mobile & Tablet Stacked Full-Bleed Couple Photography */}
      <div className="relative xl:hidden w-full">
        <ResponsiveImage
          src="/images/HD%20(13).jpg"
          alt="Bride with fresh jasmine flowers leaning softly against groom in warm golden sunlight"
          loading="lazy"
          decoding="async"
          sizes="(max-width: 639px) 100vw, 90vw"
          className="block w-full aspect-[16/11] sm:aspect-[1189/809] object-cover object-[56%_bottom]"
        />
      </div>
    </section>
  );
}
