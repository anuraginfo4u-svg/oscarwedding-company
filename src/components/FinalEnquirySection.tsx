import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface FinalEnquirySectionProps {
  onOpenInquiry: () => void;
}

export function FinalEnquirySection({ onOpenInquiry }: FinalEnquirySectionProps) {
  return (
    <section
      aria-labelledby="final-enquiry-heading"
      className="bg-[#FAF9F6] pt-12 pb-10 text-[#2B2A28] sm:pb-12 sm:pt-36 md:pb-16 md:pt-38"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 -translate-y-3 sm:gap-10 sm:-translate-y-4 lg:-translate-x-[clamp(0px,calc(20vw_-_240px),90px)] lg:grid-cols-[1.25fr_0.95fr_0.8fr] lg:gap-10">
            <img
              src="/Couplesimg/image%20copy.png"
              alt="Bride and groom sharing a quiet moment behind rain-streaked glass"
              loading="lazy"
              decoding="async"
              className="mx-auto block aspect-[3/2] w-full max-w-[540px] object-cover object-[center_42%]"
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

            <img
              src="/Couplesimg/image.png"
              alt="Veiled bride holding a bouquet of pale roses beneath green leaves"
              loading="lazy"
              decoding="async"
              className="mx-auto block aspect-[2/3] w-full max-w-[320px] object-cover object-center"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
