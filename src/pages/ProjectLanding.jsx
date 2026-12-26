import { useState, useRef, useEffect, useLayoutEffect } from "react";
import "../components/ProjectLanding.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import projects from "../components/Project/projectsData";
import apogee25 from "../assests/img/project-imgs/hero/apogee25-hero-min.png";
import appPreview from "../assests/img/project-imgs/hero/apogee22-hero-min.png";
import bg3 from "../assests/bg_3.png";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import arrow from "../assests/arrow.png";


gsap.registerPlugin(ScrollTrigger, SplitText);

const apogee22 = projects.find(project => project.id === "41");

const cards = [
  {
    name: "Apogee '25 Website",
    image: apogee25,
    paragraph: "This was the Official Website of the 43rd edition of APOGEE'25, based on the theme \"Revved-Up Rhapsody.\" It streamlined the registration process for outside participants. The website featured an Events Page that listed all the events conducted during the fest, as well as numerous miscellaneous sections and pages, including Contact Us Page, Sponsors' & Media Partners Page, Speakers' Page, and many others.",
    link: "",
  },
  {
    name: "Apogee '24 App",
    image: appPreview,
    paragraph: "This app was aimed to ease participation of students in the fest, comprising of many features such as events tracking, food ordering, QR based sign-ups and many more.",
    link: "/projects/47",
  },
  {
    name: "Apogee '22 Website",
    image: apogee22?.heroImage,
    paragraph: apogee22?.text2,
    link: "/projects/41",
  },
];

export default function ProjectLanding() {
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);
  const backgroundRef = useRef(null);
  const headingRef = useRef(null);
  const headingOutlineRef = useRef(null);
  const cardRef = useRef(null);
  const paraRef = useRef(null);
  const seeAllRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(backgroundRef.current, {
        "--spot-x": "0%",
        "--spot-y": "100%",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 50%",
          end: "bottom -100%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });


      gsap.from(headingRef.current, {
        y: -100,
        x: 100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
          end: "top",
        },
      });

      gsap.from(headingOutlineRef.current, {
        y: 100,
        x: -100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
          end: "top",
        },
      });

      gsap.from(cardRef.current, {
        y: 80,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          end: "top",
        },
      });

      gsap.from(seeAllRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: seeAllRef.current,
          start: "top 90%",
          end: "top",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const paragraph = paraRef.current;
    if (!paragraph || !cards[index].paragraph || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const split = SplitText.create(paragraph, {
      type: "lines",
      autoSplit: true,
      onSplit: ({ lines }) => gsap.from(lines, {
        opacity: 0,
        duration: 0.4,
        stagger: 0.12,
        ease: "power1.out",
        scrollTrigger: {
          trigger: paragraph,
          start: "top 90%",
          once: true,
        },
      }),
    });

    return () => split.revert();
  }, [index]);

  const goPrev = () => {
    setIndex((current) => (current - 1 + cards.length) % cards.length);
  };

  const goNext = () => {
    setIndex((current) => (current + 1) % cards.length);
  };

  const card = cards[index];

  return (
    <div ref={containerRef} className="project-landing">
      <div className="project-backdrop" ref={backgroundRef} aria-hidden="true">
        <div className="project-texture" style={{ backgroundImage: `url(${bg3})` }} />
      </div>

      <div className="project-landing-heading">
        <div ref={headingRef} className="project-heading-fill" >
          PROJECTS
        </div>
        <div ref={headingOutlineRef} className="project-heading-outline" aria-hidden="true">
          PROJECTS
        </div>
      </div>

      <div className="project-carousel">
        <div className="project-carousel-card" ref={cardRef}>
          <div className="project-carousel-image">
            <img src={card.image} alt={card.name} />

            <button
              type="button"
              className="project-carousel-nav project-carousel-nav-left"
              aria-label="Previous project"
              onClick={goPrev}
            >
              <ChevronLeft />
            </button>

            <button
              type="button"
              className="project-carousel-nav project-carousel-nav-right"
              aria-label="Next project"
              onClick={goNext}
            >
              <ChevronRight />
            </button>
            <div className="project-indicators">
              {cards.map((slide, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show ${slide.name || `project ${i + 1}`}`}
                  aria-current={index === i}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </div>

          <div className="project-carousel-content" aria-live="polite">
            <h3 className="project-carousel-name">{card.name}</h3>
            <p key={index} ref={paraRef} className="project-carousel-paragraph">
              {card.paragraph}
            </p>
            {card.link && (
              <Link className="project-know-more" to={card.link}>
                Know More <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="see-all-container" ref={seeAllRef}>
  <Link to="/projects" className="see-all-projects">
    <span>See All Projects</span>
    <img src={arrow} alt="Arrow" className="projects-arrow" />
  </Link>
</div>

    </div>
  );
}
