import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lenis } from "./Navbar";

/**
 * Reset window/Lenis scroll on every route change so home GSAP
 * timelines don't start mid-scrub (which breaks character placement).
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reset = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      lenis?.scrollTo(0, { immediate: true });
      ScrollTrigger.refresh();
    };

    reset();
    // After home remounts, Lenis may init a tick later
    const t = window.setTimeout(reset, 80);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return null;
}

/** Kill home-page scroll animations + clear leftover GSAP inline styles */
export function cleanupHomeScroll() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  gsap.killTweensOf(
    ".character-model, .landing-container, .about-me, .about-section, .character-rim, .career-section, .career-timeline, .career-info-box, .career-dot, .work-flex, .what-box-in"
  );
  gsap.set(
    ".character-model, .landing-container, .about-me, .about-section, .character-rim, .career-section",
    { clearProps: "all" }
  );
}
