import { COUPLE_STORIES, type CoupleStory } from '../utils/coupleStories';
import { Reveal } from './Reveal';
import { ResponsiveImage } from './ResponsiveImage';

interface StoryInEveryFrameSectionProps {
  onSelectCouple: (story: CoupleStory) => void;
}

const storyFrames = [
  {
    story: COUPLE_STORIES[0],
    photo: COUPLE_STORIES[0].photos[0],
    alt: 'Albin and Thara sharing a quiet kiss',
  },
  {
    story: COUPLE_STORIES[4],
    photo: COUPLE_STORIES[4].photos[0],
    alt: 'Nithin and Aleena sharing a kiss beside the shore',
  },
  {
    story: COUPLE_STORIES[6],
    photo: COUPLE_STORIES[6].photos[0],
    alt: 'Meghna seated in her wedding attire',
  },
];

export function StoryInEveryFrameSection({
  onSelectCouple,
}: StoryInEveryFrameSectionProps) {
  return (
    <section
      aria-labelledby="story-in-every-frame-title"
      className="section-spacing page-gutter bg-white text-[#4B4640]"
    >
      <div className="mx-auto w-full max-w-[1320px]">
        <Reveal className="mx-auto max-w-[790px] text-center lg:max-w-[1120px]">
          <h2
            id="story-in-every-frame-title"
            className="font-silk text-[26px] font-extralight uppercase leading-[1.1] tracking-[0.02em] text-[#4B4640] sm:text-[32px] lg:text-[38px]"
          >
            A STORY IN EVERY FRAME.
          </h2>
          <p className="mt-4 font-sans text-[13px] font-normal leading-[1.75] text-[#77736D] sm:text-[14px] lg:text-[16px]">
            At Oscar Wedding Company, we believe every wedding has a story of its own. We capture
            the emotions, people and little moments that make each celebration special, turning
            them into memories to be cherished for a lifetime.
          </p>
          <p className="mt-3 font-sans text-[13px] font-normal leading-[1.75] text-[#77736D] sm:text-[14px] lg:mt-6 lg:text-[16px]">
            Through thoughtful photography and cinematic films, we preserve not just how your day
            looked, but how it felt.
          </p>
        </Reveal>

        <Reveal className="mt-8 grid grid-cols-2 items-start gap-x-3 gap-y-4 sm:mt-10 sm:gap-x-5 md:grid-cols-[1fr_1.25fr_1fr] md:items-center md:gap-x-8 lg:mt-14">
          {storyFrames.map(({ story, photo, alt }, index) => (
            <a
              key={`${story.slug}-${photo.file}`}
              href={`/stories/${story.slug}`}
              onClick={(event) => {
                if (
                  event.button !== 0 ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                ) {
                  return;
                }
                event.preventDefault();
                onSelectCouple(story);
              }}
              aria-label={`View ${story.name}'s wedding story`}
              className={[
                'group block w-full overflow-hidden bg-[#F1ECE7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]',
                index === 1 ? 'order-3 col-span-2 md:order-2 md:col-span-1 md:mt-0' : '',
                index === 2 ? 'order-2 md:order-3 md:mt-12' : '',
                index === 0 ? 'order-1 md:mt-12' : '',
              ].join(' ')}
            >
              <ResponsiveImage
                src={photo.src}
                alt={alt}
                loading="lazy"
                decoding="async"
                sizes={
                  index === 1
                    ? '(max-width: 767px) 100vw, 40vw'
                    : '(max-width: 767px) 48vw, 30vw'
                }
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
              />
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
