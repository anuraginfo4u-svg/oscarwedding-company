import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { ResponsiveImage } from './ResponsiveImage';

interface FinalEnquirySectionProps {
  onOpenInquiry: () => void;
}

export function FinalEnquirySection({ onOpenInquiry }: FinalEnquirySectionProps) {
  return (
    <section
      aria-labelledby="final-enquiry-heading"
      className="bg-[#FAF9F6] pt-6 pb-4 text-[#2B2A28] sm:pb-6 sm:pt-20 md:pb-8 md:pt-22"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:max-w-none lg:px-[4vw]">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 -translate-y-3 sm:gap-10 sm:-translate-y-4 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,380px)_minmax(0,1fr)] min-[900px]:gap-10">
            <ResponsiveImage
              src="/Couplesimg/image%20copy.png"
              alt="Bride and groom sharing a quiet moment behind rain-streaked glass"
              loading="lazy"
              decoding="async"
              sizes="(max-width: 639px) 100vw, 42vw"
              className="mx-auto block aspect-[3/2] w-full max-w-[540px] object-cover object-[center_42%] lg:max-w-[600px]"
            />

            <div className="mx-auto w-full max-w-[380px] py-2 text-center">
              <p className="font-subheading text-[10px] font-medium uppercase tracking-[0.28em] text-[#A8927B] sm:text-[11px]">
                LET&rsquo;S CAPTURE
              </p>
              <h2
                id="final-enquiry-heading"
                className="mt-4 font-silk text-[22px] font-extralight leading-[1.12] tracking-[0.02em] text-[#2B2A28] sm:text-[28px] lg:text-[30px]"
              >
                <span className="block whitespace-nowrap">YOUR WEDDING STORY,</span>
                <span className="block whitespace-nowrap">THROUGH OSCAR&rsquo;S LENS</span>
              </h2>
              <p className="mx-auto mt-5 max-w-[390px] font-sans text-[13px] leading-[1.75] text-[#77736D] sm:text-[14px]">
                Tell us when you&rsquo;re celebrating and what matters most to you. We&rsquo;d love
                to hear your plans and help preserve the moments that will make the day yours.
              </p>
              <button
                type="button"
                onClick={onOpenInquiry}
                aria-haspopup="dialog"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-4 bg-[#2B2A28] px-8 py-3 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF9F6] transition-colors hover:bg-[#A8927B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                <span>ENQUIRE NOW</span>
                <ArrowRight className="h-4 w-4 stroke-[1.25]" aria-hidden="true" />
              </button>
            </div>

            <ResponsiveImage
              src="/Couplesimg/image.png"
              alt="Veiled bride holding a bouquet of pale roses beneath green leaves"
              loading="lazy"
              decoding="async"
              sizes="(max-width: 639px) 100vw, 32vw"
              className="mx-auto block aspect-[2/3] w-full max-w-[320px] object-cover object-center lg:max-w-[460px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
