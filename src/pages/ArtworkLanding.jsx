import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import {
  NET_EASE, OUTER_RANGE, INNER_CROSS_AMPLITUDE, TOP_BOTTOM_AMPLIFY,
  INNER_V_MAIN_AMPLITUDE, clamp, lerp,
} from "../components/artworkGrid";
import artworks from "../data/artworks";
import arrow from "../assests/arrow.png";
import styles from "./ArtworkLanding.module.css";

const featured = artworks.filter(art => [1, 18].includes(art.id));

function netPath(x, y) {
  const edgeX = clamp(.5 + (x - .5) * TOP_BOTTOM_AMPLIFY, OUTER_RANGE.lo, OUTER_RANGE.hi) * 1000;
  const edgeY = clamp(y, OUTER_RANGE.lo, OUTER_RANGE.hi) * 400;
  const midX = 500 + (x - .5) * INNER_CROSS_AMPLITUDE * 1000;
  const midY = 200 + (y - .5) * INNER_V_MAIN_AMPLITUDE * 400;
  return `M0 0 Q${edgeX} 100 1000 0 Q890 ${edgeY} 1000 400 Q${edgeX} 350 0 400 Q110 ${edgeY} 0 0 Z M500 50 Q${midX} ${midY} 500 375`;
}

export default function ArtworkLanding() {
  const net = useRef(null);
  const path = useRef(null);
  const title = useRef(null);
  const more = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const area = net.current;
      const curve = path.current;
      let x = .5, y = .5, targetX = .5, targetY = .5, frame = 0;
      function draw() {
        x = lerp(x, targetX, NET_EASE);
        y = lerp(y, targetY, NET_EASE);
        curve.setAttribute("d", netPath(x, y));
        frame = Math.abs(x - targetX) + Math.abs(y - targetY) > .0005
          ? requestAnimationFrame(draw) : 0;
      }
      function move(event) {
        const rect = area.getBoundingClientRect();
        targetX = (event.clientX - rect.left) / rect.width;
        targetY = (event.clientY - rect.top) / rect.height;
        if (!frame) frame = requestAnimationFrame(draw);
      }
      function reset() {
        targetX = targetY = .5;
        if (!frame) frame = requestAnimationFrame(draw);
      }
      area.addEventListener("pointermove", move);
      area.addEventListener("pointerleave", reset);
      return () => {
        cancelAnimationFrame(frame);
        area.removeEventListener("pointermove", move);
        area.removeEventListener("pointerleave", reset);
        curve.setAttribute("d", netPath(.5, .5));
      };
    });
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const previews = gsap.utils.toArray(`.${styles.preview}`, net.current);
      const ctx = gsap.context(() => {
        gsap.from(title.current, {
          y: -100,
          x: 100,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: title.current, start: "top 85%", once: true },
        });
        gsap.from(previews, {
          y: 80,
          opacity: 0,
          duration: 0.9,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: { trigger: net.current, start: "top 82%", once: true },
        });
        gsap.from(more.current, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: more.current, start: "top 90%", once: true },
        });
      });
      return () => ctx.revert();
    });
    return () => media.revert();
  }, []);

  return (
    <section className={styles.section} data-light-x="50" aria-label="Artwork">
      <h2 ref={title} className={styles.title} aria-label="Artwork">ARTWORK</h2>
      <div className={styles.net} ref={net}>
        <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
          <path ref={path} d={netPath(.5, .5)} />
        </svg>
        {featured.map(art => (
          <article className={styles.preview} key={art.id}>
            <h3>{art.title}</h3>
            <div className={styles.body}>
              <img src={art.image} alt={art.title} loading="lazy" />
              <div>
                <p>{art.description}</p>
                <span>By {art.creatorName}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
      <Link ref={more} to="/artwork" className={`see-all-projects ${styles.more}`}>
        <span>Show More Artworks</span>
        <img src={arrow} alt="" className="projects-arrow" />
      </Link>
    </section>
  );
}
