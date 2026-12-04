import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop component
 * Automatically resets scroll position to top (0, 0) on route transitions,
 * while safely scrolling to specific anchor hashes (e.g. #consultation) when present.
 */
export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // If navigating to a specific hash on the page (e.g. #consultation)
    if (hash) {
      // Small timeout to allow DOM element rendering
      const timeoutId = setTimeout(() => {
        try {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        } catch {
          // Fallback if hash is invalid selector
        }
        window.scrollTo(0, 0);
      }, 50);

      return () => clearTimeout(timeoutId);
    }

    // Standard route transition: instantly reset scroll to the very top
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;

