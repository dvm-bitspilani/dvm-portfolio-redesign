import { useLayoutEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Ham from "../components/Ham";
import projects from "../components/Project/projectsData";
import Tabs from "../components/Project/Tabs";
import ProjectGrid from "../components/Project/ProjectGrid";
import ProjectPage from "../components/Project/ProjectPage";
import logo from "../assests/img/DVM-Logo.svg";
import ham from "../assests/hamBtn.png";
import "../components/Project/Projects.css";

gsap.registerPlugin(ScrollTrigger);
const categories = ["Design", "Frontend", "Backend", "Video", "AppDev"];

export default function Projects() {
  const { name } = useParams();
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState(categories[0]);
  const page = useRef(null);
  const texture = useRef(null);
  const filtered = projects.filter(p => p.categories.includes(active));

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
      <h1 className="proj-heading">PROJECTS</h1>
      <Tabs categories={categories} active={active} onChange={setActive} />
      <ProjectGrid projects={filtered} />
      {name && <ProjectPage id={name} projects={filtered.some(p => p.id === name) ? filtered : projects} />}
      {menu && <Ham onClose={() => setMenu(false)} />}
    </main>
  );
}
