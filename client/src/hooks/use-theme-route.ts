import { useLocation } from "wouter";

/**
 * Which routes have been converted to the paper design.
 * Add routes here as each one is redesigned; everything else keeps the
 * previous dark theme so the site stays coherent mid-rollout.
 */
const PAPER_ROUTES = ["/", "/about"];

export function useIsPaper() {
  const [location] = useLocation();
  return PAPER_ROUTES.includes(location);
}
