import { useEffect, useState } from 'react';

const MINIMUM_DISPLAY_MS = 1800;
const MAXIMUM_DISPLAY_MS = 5000;
const EXIT_ANIMATION_MS = 900;

export function IntroLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const startedAt = Date.now();
    let exitTimer = 0;
    let hideTimer = 0;
    let safetyTimer = 0;
    let hasStartedExiting = false;

    document.body.style.overflow = 'hidden';

    const hideLoader = () => {
      if (hasStartedExiting) return;
      hasStartedExiting = true;
      window.clearTimeout(hideTimer);
      window.clearTimeout(safetyTimer);
      setIsExiting(true);
      exitTimer = window.setTimeout(
        () => {
          document.body.style.overflow = previousOverflow;
          setIsVisible(false);
        },
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : EXIT_ANIMATION_MS
      );
    };

    const hideAfterMinimum = () => {
      const remainingTime = Math.max(0, MINIMUM_DISPLAY_MS - (Date.now() - startedAt));
      hideTimer = window.setTimeout(hideLoader, remainingTime);
    };

    const onPageLoad = () => {
      window.removeEventListener('load', onPageLoad);
      hideAfterMinimum();
    };

    if (document.readyState === 'complete') {
      hideAfterMinimum();
    } else {
      window.addEventListener('load', onPageLoad, { once: true });
    }

    safetyTimer = window.setTimeout(hideLoader, MAXIMUM_DISPLAY_MS);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('load', onPageLoad);
      window.clearTimeout(hideTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`intro-loader${isExiting ? ' intro-loader--exiting' : ''}`}
      role="status"
      aria-label="Loading Oscar Wedding Company"
    >
      <div className="intro-loader__content">
        <svg
          viewBox="0 0 420 180"
          xmlns="http://www.w3.org/2000/svg"
          className="intro-loader__wordmark"
          aria-hidden="true"
        >
          <text
            x="210"
            y="85"
            textAnchor="middle"
            className="intro-loader__oscar-text"
            pathLength={100}
          >
            OSCAR
          </text>
          <text x="347" y="49" className="intro-loader__trademark">
            TM
          </text>
          <text
            x="210"
            y="125"
            textAnchor="middle"
            className="intro-loader__wedding-text"
            pathLength={100}
          >
            WEDDING COMPANY
          </text>
        </svg>
      </div>
    </div>
  );
}
