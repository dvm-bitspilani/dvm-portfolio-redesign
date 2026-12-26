import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./LandingBackground.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function LandingBackground({ children }) {
  const root = useRef(null);
  const backdrop = useRef(null);

  useLayoutEffect(() => {
    const page = root.current;
    const layer = backdrop.current;
    const sections = [...page.querySelectorAll("[data-light-x]")];
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Measure only on refresh. Each section's top marks a turn in the path.
      let stops;
      function measure() {
        const top = page.getBoundingClientRect().top;
        stops = sections.map(section => ({
          offset: section.getBoundingClientRect().top - top,
          x: Number(section.dataset.lightX),
        }));
      }
      measure();

      const scroll = { distance: 0 };
      function draw() {
        const index = stops.findLastIndex(stop => stop.offset <= scroll.distance);
        const from = stops[index] ?? stops[0];
        const to = index < 0 ? null : stops[index + 1];
        const t = to ? (scroll.distance - from.offset) / (to.offset - from.offset) : 0;
        const turn = Math.PI * t;
        const x = to ? from.x + (to.x - from.x) * (1 - Math.cos(turn)) / 2 : from.x;
        // Offset the vertical arc so the light keeps moving through each turn.
        const y = 38 - 16 * Math.cos(2 * turn + 0.5);
        layer.style.setProperty("--light", `${x}% ${y}%`);
      }
      draw();
      if (sections.length === 1) return;

      gsap.fromTo(scroll, { distance: 0 }, {
        distance: () => page.offsetHeight - window.innerHeight,
        ease: "none",
        onUpdate: draw,
        scrollTrigger: {
          trigger: page,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.35,
          invalidateOnRefresh: true,
          onRefreshInit: measure,
        },
      });
    });
    return () => media.revert();
  }, [children]);

  return (
    <div className={styles.page} ref={root}>
      <div ref={backdrop} className={styles.backdrop} aria-hidden="true" />
      {children}
    </div>
  );
}
