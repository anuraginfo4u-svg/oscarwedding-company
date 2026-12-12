import { useRef, useState } from 'react';
import { ExternalLink, Volume2, VolumeX } from 'lucide-react';
import type { PhotoItem } from '../utils/gallery';
import { Reveal } from './Reveal';

interface MomentsInBetweenSectionProps {
  onSelectPhoto?: (photo: PhotoItem) => void;
}

export const MOMENTS_BRIDE_PHOTO: PhotoItem = {
  id: 'moments-bride',
  src: '/images/HD%20(13).jpg',
  alt: 'Bride and groom sharing a quiet moment as flowers are arranged in her hair',
  title: 'The Unseen Moments',
  location: 'Kerala, India',
  objectPosition: 'center 30%',
};

const YOUTUBE_VIDEO_ID = 'Vr-WvoInbu4';
export function MomentsInBetweenSection({
  onSelectPhoto: _onSelectPhoto,
}: MomentsInBetweenSectionProps) {
  const videoRef = useRef<HTMLIFrameElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [prefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const playerParams = new URLSearchParams({
    autoplay: prefersReducedMotion ? '0' : '1',
    mute: '1',
    loop: '1',
    playlist: YOUTUBE_VIDEO_ID,
    controls: '1',
    rel: '0',
    modestbranding: '1',
    iv_load_policy: '3',
    disablekb: '0',
    fs: '1',
    playsinline: '1',
    enablejsapi: '1',
    cc_load_policy: '0',
  });
  if (typeof window !== 'undefined') {
    playerParams.set('origin', window.location.origin);
  }
  const embedSrc = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?${playerParams.toString()}`;

  const sendPlayerCommand = (func: 'mute' | 'unMute') => {
    videoRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args: [] }),
      'https://www.youtube.com',
    );
  };

  const handleMuteToggle = () => {
    if (isMuted) {
      sendPlayerCommand('unMute');
      setIsMuted(false);
    } else {
      sendPlayerCommand('mute');
      setIsMuted(true);
    }
  };

  const handleOpenYouTube = () => {
    if (window.confirm('Would you like to open this film on YouTube?')) {
      window.open(`https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      id="blog"
      className="relative mt-10 bg-[#F1ECE7] text-[#2B2A28] pt-12 pb-10 sm:mt-0 sm:pt-14 md:pt-20 md:pb-14 lg:pt-6 overflow-hidden"
    >
      {/* Lower ivory band slicing behind the lower third of the centered video */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#FAF9F6]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Centered Header */}
        <Reveal className="text-center max-w-[780px] mx-auto mb-5 sm:mb-6 md:mb-7">
          <p className="text-[10px] md:text-[11px] font-subheading font-medium uppercase tracking-[0.26em] text-[#2B2A28]">
            OSCAR WEDDING COMPANY
          </p>
          <h2 className="mt-2 font-silk font-extralight uppercase not-italic text-[28px] leading-[1.05] tracking-[0.02em] text-[#2B2A28] sm:mt-0 sm:text-[38px] lg:text-[44px]">
            THE MOMENTS IN BETWEEN.
          </h2>
        </Reveal>

        {/* Symmetric 3-Zone Editorial Layout — Media Perfectly Centered */}
        <Reveal delayMs={80}>
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_minmax(0,740px)_1fr] items-center gap-6">
            {/* Left Short Paragraph + Thin Line */}
            <div className="flex flex-col justify-center items-center xl:items-start text-center xl:text-left xl:pb-24 xl:translate-y-6">
              <p className="font-sans font-normal text-[13px] leading-[1.72] text-[#2B2A28]/90 max-w-[340px] xl:max-w-[186px]">
                Beyond the ceremonies and grand celebrations, it&rsquo;s the quieter moments that often
                stay with you forever.
              </p>
              <div className="w-10 h-px bg-[#E8E2DA] mt-5 xl:mt-6" aria-hidden="true" />
            </div>

            {/* Perfectly Centered Responsive Cinematic YouTube Video */}
            <div className="w-full max-w-[740px] mx-auto">
              <div className="relative w-full aspect-video overflow-hidden bg-[#F1ECE7]">
                <iframe
                  ref={videoRef}
                  src={embedSrc}
                  title="The Moments in Between — Oscar Wedding Company Film"
                  loading="lazy"
                  onLoad={() => setIsPlayerReady(true)}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="origin"
                  className="absolute inset-0 w-full h-full border-0 scale-[1.02]"
                />
                <button
                  type="button"
                  onClick={handleOpenYouTube}
                  className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-2 rounded-full bg-[#FAF9F6]/95 px-3 py-2 text-xs text-[#2B2A28] shadow-sm backdrop-blur-sm"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  Watch on YouTube
                </button>
                <button
                  type="button"
                  onClick={handleMuteToggle}
                  disabled={!isPlayerReady}
                  aria-label={isMuted ? 'Turn video sound on' : 'Mute video'}
                  aria-pressed={!isMuted}
                  className="pointer-events-auto absolute bottom-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF9F6]/95 text-[#2B2A28] shadow-sm backdrop-blur-sm disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isMuted ? (
                    <VolumeX size={17} aria-hidden="true" />
                  ) : (
                    <Volume2 size={17} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Right Vertical Label */}
            <div className="flex justify-center xl:justify-end items-center xl:pr-3 xl:pb-24">
              <span className="xl:vertical-label text-[10px] md:text-[10.5px] font-subheading font-medium uppercase tracking-[0.28em] text-[#2B2A28] whitespace-nowrap select-none">
                THE UNSEEN MOMENTS
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
