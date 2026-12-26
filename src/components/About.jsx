import styles from "./About.module.css";
import { SplitText } from "gsap/SplitText";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, SplitText);

const About = () => {
  const containerRef = useRef(null);
  const about_outlineRef = useRef(null);
  const about_ref = useRef(null);
  const paraRef = useRef(null);
  const para1Ref = useRef(null);
  const para2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(about_ref.current, {
        y: 100,
        x: -100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: about_ref.current,
          start: "top 85%",
          end: "top",
        },
      });

      gsap.from(about_outlineRef.current, {
        y: -100,
        x: 100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: about_ref.current,
          start: "top 85%",
          end: "top",
        },
      });

      const refs = [paraRef, para1Ref, para2Ref];
      const splits = refs
        .filter((r) => r.current)
        .map(
          (ref) =>
            new SplitText(ref.current, {
              type: "words",
            }),
        );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: paraRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      splits.forEach((split) => {
        tl.from(split.words, {
          opacity: 0,
          rotate: 20,
          y: 20,
          duration: 0.1,
          stagger: 0.04,
          ease: "power2.out",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div data-light-x="12" id="about-container" ref={containerRef} className={styles.container}>
      <div className={styles.head}>
        <div className={styles.titleWrapper}>
          <div ref={about_ref} className={styles.image}>
            ABOUT US
          </div>

          <div ref={about_outlineRef} className={styles.image1}>
            ABOUT US
          </div>
        </div>
      </div>

      <div className={styles.paraGroup}>
        <p ref={paraRef} className={styles.paragraph}>
          The Department of Visual Media plays an instrumental role in building
          the software that is the backbone of all the three fests of BITS
          Pilani - Oasis and APOGEE.
        </p>
        <p ref={para1Ref} className={styles.paragraph}>
          DVM is responsible for creating and maintaining the Websites,
          Applications (iOS & Android), Teasers, Trailers & Promotional Videos
          of the three fests.
        </p>
        <p ref={para2Ref} className={styles.paragraph}>
          Despite generating traffic of over 5000 users on our apps and
          websites, we handle everything with ease.
        </p>
      </div>

      {/* <div ref={footerRef} className={styles.footer}>
        <div ref={dvmRef} className={styles.text}>
          <div>DEPARTMENT OF</div>
          <div className={styles.visualMedia}>VISUAL MEDIA</div>
        </div>
      </div> */}
    </div>
  );
};

export default About;