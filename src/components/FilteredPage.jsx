import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Ham from "./Ham";
import Tabs from "./Project/Tabs";
import logo from "../assests/img/DVM-Logo.svg";
import ham from "../assests/hamBtn.png";
import "./Project/Projects.css";

gsap.registerPlugin(ScrollTrigger);

export default function FilteredPage({ title, categories, active, onChange, children }) {
  const [menu, setMenu] = useState(false);
  const page = useRef(null);
  const texture = useRef(null);

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(texture.current, {
        "--spot-x": "10%",
        "--spot-y": "85%",
        ease: "none",
        scrollTrigger: {
          trigger: page.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => motion.revert();
  }, [active]);

  return (
    <main ref={page} className="proj-page">
      <div className="proj-texture" ref={texture} aria-hidden="true" />
      <header className="proj-header">
        <Link to="/"><ChevronLeft /> Back to Portfolio</Link>
        <img className="proj-logo" src={logo} alt="DVM" />
        <button aria-label="Open menu" onClick={() => setMenu(true)}>
          <img src={ham} alt="" />
        </button>
      </header>
      <h1 className="proj-heading" data-title={title} aria-label={title}>{title}</h1>
      <Tabs categories={categories} active={active} onChange={onChange} />
      {children}
      {menu && <Ham onClose={() => setMenu(false)} />}
    </main>
  );
}
