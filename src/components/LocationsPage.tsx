import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { FooterSection } from './FooterSection';
import { ResponsiveImage } from './ResponsiveImage';

const LOCATIONS = [
  {
    id: 'bengaluru',
    number: '01',
    city: 'Bengaluru',
    state: 'Karnataka',
    address:
      'Flat, Sri Ramanjaneya Layout, Kudlu Main Road, VGP Layout, Bengaluru, Karnataka.',
  },
  {
    id: 'kerala',
    number: '02',
    city: 'Aluva',
    state: 'Kerala',
    address:
      '244 Mudaki Kapadu, Kunnathery Road, Ambattukavu, Choornikkara, Aluva, Kerala. Kadungalloor, Kerala – 683106, India.',
  },
  {
    id: 'tamil-nadu',
    number: '03',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    address:
      'IG Residency, Block 2, TVS Nagar, 11, Rajalakshmi Colony, TVS Nagar, Edayarpalayam, Coimbatore, Tamil Nadu – 641025.',
  },
] as const;

function getDirectionsUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

interface LocationsPageProps {
  onOpenInquiry: () => void;
}

export function LocationsPage({ onOpenInquiry }: LocationsPageProps) {
  return (
    <>
    <main className="min-h-screen bg-[#FAF9F6] text-[#2B2A28]">
      <header className="border-b border-[#2B2A28]/10 px-5 py-5 sm:px-8 sm:py-7 lg:px-[6.5vw]">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between">
          <a
            href="/"
            aria-label="Oscar Wedding Company Home"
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
          <nav aria-label="Locations page navigation">
            <a
              href="/"
              className="inline-flex min-h-11 items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#2B2A28] transition-colors hover:text-[#A8927B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
            >
              <ArrowLeft className="h-4 w-4 stroke-[1.25]" aria-hidden="true" />
              Back to home
            </a>
          </nav>
        </div>
      </header>

      <section className="px-5 pb-10 pt-10 text-center sm:px-8 sm:pb-12 sm:pt-14 lg:px-12 lg:pb-14 lg:pt-16">
        <div className="mx-auto max-w-[760px]">
          <p className="font-subheading text-[10px] font-medium uppercase tracking-[0.28em] text-[#77736D] sm:text-[11px]">
            Oscar Wedding Company
          </p>
          <h1 className="mt-4 font-silk text-[clamp(2.8rem,5vw,4.25rem)] font-extralight leading-[0.94] tracking-[-0.03em] text-[#2B2A28]">
            Our studios
          </h1>
          <p className="mx-auto mt-5 max-w-[570px] font-serif text-[14px] leading-[1.7] text-[#77736D] sm:text-[15px]">
            Three places to begin your story. Visit the studio closest to you and step into
            the world of Oscar.
          </p>
        </div>

        <nav
          aria-label="Choose a studio"
          className="mx-auto mt-7 flex max-w-[640px] flex-wrap justify-center gap-2"
        >
          {LOCATIONS.map((location) => (
            <a
              key={location.id}
              href={`#${location.id}`}
              className="inline-flex min-h-10 items-center border border-[#A8927B]/45 px-4 font-sans text-[9px] font-medium uppercase tracking-[0.16em] text-[#2B2A28] transition-colors hover:border-[#A8927B] hover:bg-[#F1ECE7] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#A8927B]"
            >
              {location.city}
            </a>
          ))}
        </nav>
      </section>

      <div className="mx-auto max-w-[1320px] px-5 pb-12 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="grid min-w-0 border-y border-[#2B2A28]/15 md:grid-cols-3">
        {LOCATIONS.map((location, index) => (
          <section
            key={location.number}
            id={location.id}
            aria-labelledby={`location-${location.number}`}
            className={`min-w-0 px-1 py-10 sm:px-6 sm:py-12 lg:px-8 ${
              index > 0 ? 'border-t border-[#2B2A28]/15 md:border-l md:border-t-0' : ''
            }`}
          >
            <div>
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#A8927B]">
                Studio {location.number}
              </p>
              <div className="mt-4 h-px w-10 bg-[#A8927B]/65" aria-hidden="true" />
            </div>

            <div className="mt-7">
              <p className="font-subheading text-[10px] font-medium uppercase tracking-[0.25em] text-[#77736D]">
                {location.state}
              </p>
              <h2
                id={`location-${location.number}`}
                className="mt-2 font-silk text-[clamp(2.2rem,3.2vw,3.25rem)] font-extralight leading-[1] tracking-[-0.025em] text-[#2B2A28]"
              >
                {location.city}
              </h2>

              <div className="mt-6 border-l border-[#A8927B]/55 pl-4">
                <address className="w-full break-words font-serif text-[14px] leading-[1.65] text-[#4D4841] not-italic">
                  {location.address}
                </address>

                <div className="mt-4 flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <a
                    href={getDirectionsUrl(location.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 border-b border-[#2B2A28]/45 pb-1 font-sans text-[9px] font-medium uppercase tracking-[0.18em] text-[#2B2A28] transition-colors hover:border-[#A8927B] hover:text-[#A8927B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
                  >
                    Get directions
                    <ArrowUpRight className="h-4 w-4 stroke-[1.25]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        ))}
        </div>
      </div>

    </main>
    <FooterSection onOpenInquiry={onOpenInquiry} />
    </>
  );
}
