import styles from "./HomePage.module.css";
import dvm_text from "../assests/image.png";
import { useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import AboutPage from "./About";
import Logo from "./Logo";

const HomePage = () => {
  const dvm_textRef = useRef(null);
  const dvm_Ref = useRef(null);
  const code_ref = useRef(null);
  const lineRef = useRef(null);
  const line1Ref = useRef(null);
  const location = useLocation();

  useEffect(() => {
    gsap.set(dvm_textRef.current, {
      clipPath: "inset(0 100% 0 0)",
      webkitClipPath: "inset(0 100% 0 0)",
    });
    gsap.set(
      [lineRef.current, line1Ref.current],
      { autoAlpha: 0 },
    );

    const tl = gsap.timeline({ delay: 0.5 });

    tl.to(
      lineRef.current,
      { autoAlpha: 1, x: window.innerWidth * 1.5, ease: "none", duration: 1 },
      0.8,
    )
      .to(
        line1Ref.current,
        { autoAlpha: 1, y: window.innerHeight * 1.5, ease: "none", duration: 1 },
        "<",
      )
      .to(
        dvm_textRef.current,
        { clipPath: "inset(0 0% 0 0)", webkitClipPath: "inset(0 0% 0 0)", ease: "none", duration: 1 },
        "<",
      )
      .from(dvm_Ref.current, { x: -100, opacity: 0 })
      .from(code_ref.current.children, { x: -100, opacity: 0, duration: 0.6, stagger: 0.2 });

    return () => {
      tl.kill();
    };
  }, []);

  // If we navigated here from another page wanting to land on a specific
  // section (e.g. the hamburger menu's "about" link), scroll to it once
  // this page has mounted.
  useEffect(() => {
    if (location.state?.scrollTo) {
      const id = location.state.scrollTo;
      const el = document.getElementById(id);
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: "smooth" });
        });
      }
    }
  }, [location.state]);

  return (
    <div style={{ position: "relative" }}>
      <div data-light-x="60" id="hero-container" className={styles.container}>

        <img className={styles.dvm_text} src={dvm_text} ref={dvm_textRef} alt="dvm_text" />
        <div ref={lineRef} className={styles.line}></div>
        <div ref={line1Ref} className={styles.line1}></div>

        <div className={styles.text} ref={dvm_Ref}>
          <div>DEPARTMENT OF</div>
          <div className={styles.visualMedia}>VISUAL MEDIA</div>
        </div>
        <div className={styles.text_sub} ref={code_ref}>
          <div>CODE.</div>
          <div>DESIGN.</div>
          <div>ANIMATE.</div>
        </div>
      </div>

      <div id="about">
        <AboutPage />
      </div>

      <Logo triggerSelector="#hero-container" />
    </div>
  );
};

export default HomePage;
