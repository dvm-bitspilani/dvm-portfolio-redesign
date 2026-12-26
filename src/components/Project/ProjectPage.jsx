import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, ChevronsDown } from "lucide-react";
import "./ProjectPage.css";

export default function ProjectPage({ id, projects }) {
  const dialog = useRef(null);
  const navigate = useNavigate();
  const { state } = useLocation();
  const index = projects.findIndex(p => p.id === id);
  const project = projects[index];

  useLayoutEffect(() => {
    const modal = dialog.current;
    const gridScroll = window.scrollY;
    window.scrollTo({ top: 0, behavior: "instant" });
    modal.showModal();
    return () => {
      modal.close();
      window.scrollTo({ top: gridScroll, behavior: "instant" });
    };
  }, []);

  useLayoutEffect(() => {
    dialog.current.scrollTop = 0;
  }, [id]);

  function close() {
    if (state?.fromGrid) navigate(-1);
    else navigate("/projects", { replace: true });
  }

  function step(offset) {
    const next = projects[(index + offset + projects.length) % projects.length];
    navigate(`/projects/${next.id}`, { replace: true, state });
  }

  const images = [...new Set([project?.heroImage, ...(project?.gallery || []), project?.mockup].filter(Boolean))];

  return (
    <dialog
      className="proj-modal"
      ref={dialog}
      aria-label={project?.name || "Project unavailable"}
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={event => {
        if (!project || event.altKey || event.metaKey) return;
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
    >
      <button className="proj-close" onClick={close} aria-label="Close project">×</button>
      {project ? (
        <>
          <button className="proj-prev" aria-label="Previous project" onClick={() => step(-1)}><ChevronLeft /></button>
          <button className="proj-next" aria-label="Next project" onClick={() => step(1)}><ChevronRight /></button>
          <article className="proj-detail">
            {project.youtubeId ? (
              <iframe className="proj-hero" title={project.name}
                src={`https://www.youtube.com/embed/${project.youtubeId}`} allowFullScreen />
            ) : images.length ? (
              <img key={images[0]} className="proj-hero" src={images[0]} alt={project.name}
                onError={event => { event.currentTarget.style.visibility = "hidden"; }} />
            ) : <div className="proj-hero" aria-hidden="true" />}
            <section className="proj-info">
              <h2>{project.name}</h2>
              <div className="proj-columns">
                {project.text1 && <p>{project.text1}</p>}
                <div>
                  {project.text2 && <p>{project.text2}</p>}
                  {project.websiteLink && (
                    <a href={project.websiteLink} target="_blank" rel="noopener noreferrer">
                      {project.youtubeId ? "Watch on YouTube" : project.categories.includes("AppDev") ? "Open App" : "Launch Website"} →
                    </a>
                  )}
                  <div className="proj-facts">
                    Teams Involved - {project.categories.join(", ")}
                    {project.date && <div>Date - {project.date}</div>}
                  </div>
                </div>
              </div>
            </section>
            {images.length > 1 && <>
              <button className="proj-more" aria-label="Scroll to project images"
                onClick={event => event.currentTarget.nextElementSibling.scrollIntoView({ behavior: "smooth" })}>
                <ChevronsDown />
              </button>
              {images.slice(1).map((src, i) => (
                <img className="proj-extra" key={src} src={src} loading="lazy" alt={`${project.name} preview ${i + 2}`} />
              ))}
            </>}
          </article>
        </>
      ) : <p className="proj-detail">Project unavailable</p>}
    </dialog>
  );
}
