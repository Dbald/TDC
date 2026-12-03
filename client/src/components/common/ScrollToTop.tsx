import { useEffect } from "react";
import { useLocation } from "wouter";

/** Wouter keeps scroll position across routes; this resets it on navigation. */
const ScrollToTop = () => {
  const [location] = useLocation();

  useEffect(() => {
    // A link to a spot on the page (#workshops) is scrolled by that page
    if (window.location.hash) return;
    window.scrollTo(0, 0);
  }, [location]);

  return null;
};

export default ScrollToTop;
