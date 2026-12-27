import { AtSign, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import {
  EMAIL_ADDRESS,
  EMAIL_LINK,
  PHONE_CONTACTS,
  SOCIAL_LINKS,
  WHATSAPP_LINK,
} from '../utils/contact';
import { Reveal } from './Reveal';
import { ResponsiveImage } from './ResponsiveImage';
import { getMediaDimensions, getResponsiveImageSrcSet } from '../utils/responsiveImages';

interface FooterSectionProps {
  onOpenInquiry: () => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Photography', href: '#stories' },
  { label: 'Films', href: '#films' },
  { label: 'Stories', href: '#stories' },
  { label: 'Contact', href: '#contact' },
];

export function FooterSection({ onOpenInquiry }: FooterSectionProps) {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#2B2A28] pt-8 pb-12 text-[#FAF9F6] md:pt-16 md:pb-16 lg:py-20"
    >
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <picture className="block h-full w-full">
          <source
            media="(max-width: 639px)"
            type="image/webp"
            srcSet={getResponsiveImageSrcSet('/images/footer-background-mobile.png')}
            sizes="100vw"
          />
          <source media="(max-width: 639px)" srcSet="/images/footer-background-mobile.png" />
          <source
            type="image/webp"
            srcSet={getResponsiveImageSrcSet('/images/footer-background.jpeg')}
            sizes="100vw"
          />
          <img
            src="/images/footer-background.jpeg"
            alt=""
            loading="lazy"
            decoding="async"
            width={getMediaDimensions('/images/footer-background.jpeg')?.width}
            height={getMediaDimensions('/images/footer-background.jpeg')?.height}
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-[#2B2A28]/25 sm:hidden" aria-hidden="true" />
      </div>

      <Reveal className="page-gutter relative z-10 mx-auto w-full max-w-[1280px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-8 items-start pb-14">
          {/* Column 1: Oscar Wedding Company Brand */}
          <div className="lg:col-span-3 flex flex-col items-center justify-center pt-0 text-center sm:items-start sm:pt-2 sm:text-left lg:-translate-y-6">
            <a href="#home" className="inline-block group">
              <ResponsiveImage
                src="/images/oscar-logo.png"
                alt="Oscar Wedding Company"
                sizes="230px"
                className="w-[230px] max-w-full h-auto object-contain brightness-0 invert transition-opacity duration-200 group-hover:opacity-80"
              />
            </a>
          </div>

          {/* Column 2: Vertical Divider + Brand Message */}
          <div className="lg:col-span-4 lg:border-l lg:border-[#FAF9F6]/20 lg:pl-10">
            <h2 className="footer-story-heading whitespace-normal text-center font-poppins font-extralight not-italic text-[20px] leading-[1.08] text-white md:text-[20px] lg:text-[clamp(18px,1.5vw,24px)]">
              <span className="block whitespace-nowrap">LET OSCAR BE PART</span>
              <span className="block whitespace-nowrap">OF YOUR STORY.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-[290px] text-center font-sans font-normal text-[12.5px] leading-[1.55] text-[#FAF9F6] md:mt-4 md:leading-[1.7]">
              The days may pass, but some moments stay with us forever. We capture them in
              photographs, so you can return to how it felt, whenever you wish.{' '}
              <button
                type="button"
                onClick={onOpenInquiry}
                className="font-sans font-medium text-[#FAF9F6] underline underline-offset-4 decoration-[#FAF9F6]/50 hover:decoration-[#FAF9F6] transition-colors"
              >
                Get in touch
              </button>{' '}
              and let&rsquo;s make those moments last.
            </p>
          </div>

          {/* Column 3: Navigation */}
          <div className="lg:col-span-2 lg:pl-4">
            <ul className="grid grid-cols-3 justify-items-center gap-x-0 gap-y-0 text-center font-sans font-medium text-[12.5px] text-[#FAF9F6] sm:flex sm:flex-col sm:items-start sm:gap-x-0 sm:gap-y-0 sm:space-y-1.5 sm:text-left">
              {FOOTER_LINKS.map((item, index) => (
                <li
                  key={item.label}
                  className={`w-full text-center sm:w-auto sm:text-left ${
                    index >= 3 ? 'border-t border-[#FAF9F6]/35 pt-1 sm:border-t-0 sm:pt-0' : ''
                  }`}
                >
                  {item.label === 'Contact' ? (
                    <button
                      type="button"
                      onClick={onOpenInquiry}
                      className="inline-block whitespace-nowrap py-0.5 hover:text-[#FAF9F6] transition-colors sm:py-1"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <a href={item.href} className="inline-block whitespace-nowrap py-0.5 hover:text-[#FAF9F6] transition-colors sm:py-1">
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get In Touch */}
          <div className="lg:col-span-3">
            <p className="mb-3 text-[10px] font-subheading font-medium uppercase tracking-[0.22em] text-[#FAF9F6] sm:mb-4">
              GET IN TOUCH
            </p>
            <div className="space-y-2 font-sans font-normal text-[12.5px] text-[#FAF9F6]">
              {PHONE_CONTACTS.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  aria-label={`Call Oscar Wedding Company at ${phone.display}`}
                  className="flex items-center gap-3 hover:text-[#FAF9F6] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FAF9F6]/80 shrink-0 stroke-[1.5]" />
                  <span className="tabular-nums">{phone.display}</span>
                </a>
              ))}
              <a
                href={EMAIL_LINK}
                className="flex items-center gap-3 hover:text-[#FAF9F6] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#FAF9F6]/80 shrink-0 stroke-[1.5]" />
                <span>{EMAIL_ADDRESS}</span>
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="w-3.5 h-3.5 text-[#FAF9F6]/80 shrink-0 stroke-[1.5]" />
                 <span>Kochi&nbsp; • &nbsp;Coimbatore&nbsp; • &nbsp;Bengaluru, India</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 lg:col-span-12 flex flex-col items-center text-center">
            <p className="mb-3 text-[10px] font-subheading font-medium uppercase tracking-[0.22em] text-[#FAF9F6]">
              FOLLOW US
            </p>
            <div className="mx-auto flex w-fit flex-nowrap items-center justify-center gap-5.5 sm:gap-4.5">
              {/* Instagram */}
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Oscar Wedding Company on Instagram"
                className="w-10 h-10 rounded-full border border-[#FAF9F6]/30 flex items-center justify-center text-[#FAF9F6] hover:border-[#FAF9F6] hover:bg-[#FAF9F6]/10 transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Oscar Wedding Company on YouTube"
                className="w-10 h-10 rounded-full border border-[#FAF9F6]/30 flex items-center justify-center text-[#FAF9F6] hover:border-[#FAF9F6] hover:bg-[#FAF9F6]/10 transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Oscar Wedding Company on Facebook"
                className="w-10 h-10 rounded-full border border-[#FAF9F6]/30 flex items-center justify-center text-[#FAF9F6] hover:border-[#FAF9F6] hover:bg-[#FAF9F6]/10 transition-colors"
              >
                <Facebook className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
              </a>

              {/* Threads */}
              <a
                href={SOCIAL_LINKS.threads}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Oscar Wedding Company on Threads"
                className="w-10 h-10 rounded-full border border-[#FAF9F6]/30 flex items-center justify-center text-[#FAF9F6] hover:border-[#FAF9F6] hover:bg-[#FAF9F6]/10 transition-colors"
              >
                <AtSign className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
              </a>

              {/* Pinterest */}
              <a
                href={SOCIAL_LINKS.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Oscar Wedding Company on Pinterest"
                className="w-10 h-10 rounded-full border border-[#FAF9F6]/30 flex items-center justify-center text-[#FAF9F6] hover:border-[#FAF9F6] hover:bg-[#FAF9F6]/10 transition-colors"
              >
                <span className="font-serif text-[17px] font-semibold" aria-hidden="true">P</span>
              </a>

              {/* WhatsApp */}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Oscar Wedding Company on WhatsApp"
                className="w-10 h-10 rounded-full border border-[#FAF9F6]/30 flex items-center justify-center text-[#FAF9F6] hover:border-[#FAF9F6] hover:bg-[#FAF9F6]/10 transition-colors"
              >
                <img
                  src="/icons/whatsapp.png"
                  alt=""
                  width="32"
                  height="32"
                  className="h-3.5 w-3.5 object-contain brightness-0 invert"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Utility Links */}
        <div className="border-t border-[#FAF9F6]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#FAF9F6]">
          <p>&copy; 2026 Oscar Wedding Company. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#stories" className="hover:text-[#FAF9F6] transition-colors">
              Photography
            </a>
            <span aria-hidden="true" className="text-[#FAF9F6]/30">
              |
            </span>
            <a href="#films" className="hover:text-[#FAF9F6] transition-colors">
              Films
            </a>
            <span aria-hidden="true" className="text-[#FAF9F6]/30">
              |
            </span>
            <a href="#stories" className="hover:text-[#FAF9F6] transition-colors">
              Stories
            </a>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
