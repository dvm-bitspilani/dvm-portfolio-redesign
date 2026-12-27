import styles from "./Blog.module.css";
import arrow from "../assests/arrow.png";
import Card from "./blogs/BlogCard";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useEffect, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const MOBILE_BREAKPOINT = 768;

const Blog = () => {
  const logoRef = useRef(null);
  const blog_out = useRef(null);
  const blog = useRef(null);
  const blogsRef = useRef(null);
  const [clickedCard, setClickedCard] = useState(null);

  // Track viewport width so we can show fewer cards on phones.
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= MOBILE_BREAKPOINT : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cardLimit = isMobile ? 2 : 3;

  useEffect(() => {
    gsap.from(blog.current, {
      y: 100,
      x: -20,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        start: "top 85%",
        trigger: blog.current,
      },
    });
  }, []);

  useEffect(() => {
    gsap.from(blog_out.current, {
      y: -100,
      x: 20,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        start: "top 85%",
        trigger: blog.current,
      },
    });
  }, []);

  useEffect(() => {
    const cards = blogsRef.current.children;

    const animations = [
      {
        x: -window.innerWidth * 0.2,
        y: window.innerHeight * 0.1,
        rotate: -20,
      },
      {
        y: window.innerHeight * 0.2,
        scale: 0.7,
        rotate: 0,
      },
      {
        x: window.innerWidth * 0.2,
        y: window.innerHeight * 0.1,
        rotate: 20,
      },
    ];

    [...cards].forEach((card, i) => {
      gsap.from(card, {
        ...(animations[i] || animations[animations.length - 1]),
        opacity: 0,
        duration: 0.6,

        scrollTrigger: {
          trigger: blogsRef.current,
          start: "top 105%",
          end: "top 50%",
          scrub: 0.75,
        },
      });
    });
  }, [cardLimit]);

  return (
    <div data-light-x="88" className={styles.container}>
        <div className={styles.imageContainer}>
          <div ref={blog} className={styles.image}>BLOGS</div>
          <div ref={blog_out} className={styles.image1}>BLOGS</div>
        </div>

        <div
          className={`${styles.contentColumn} ${
            clickedCard ? styles.contentColumnActive : ""
          }`}
        >
        <div className={styles.blogsWrapper}>
          <div
            ref={blogsRef}
            className={clickedCard ? styles.blogs : styles.blogsShifted}
          >
            <Card
              limit={cardLimit}
              clickedCard={clickedCard}
              setClickedCard={setClickedCard}
            />
          </div>
        </div>

        <Link
          to="/blog"
          className={styles.button}
          state={{ selectedCard: clickedCard }}
        >
          <span>See All Posts</span>
          <img src={arrow} alt="Arrow" className={styles.arrow} />
        </Link>
      </div>
{/* 
      <div className={styles.footer}>
        <div ref={dvmRef} className={styles.text}>
          <div>DEPARTMENT OF</div>
          <div className={styles.visualMedia}>VISUAL MEDIA</div>
        </div>
      </div> */}
    </div>
  );
};

export default Blog;
