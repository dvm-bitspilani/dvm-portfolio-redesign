import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import "./ProjectCard.css";

export default function ProjectCard({ project }) {
  const thumb = project.youtubeId
    ? `https://img.youtube.com/vi/${project.youtubeId}/hqdefault.jpg`
    : project.heroImage || project.mockup || project.gallery[0];

  return (
    <Link to={`/projects/${project.id}`} state={{ fromGrid: true }} className="project-card">
      {thumb && <img src={thumb} alt="" loading="lazy" />}
      {project.youtubeId && <Play aria-hidden="true" />}
      <span className="project-card__meta">
        <strong>{project.name}</strong>
        <span>Know More →</span>
      </span>
    </Link>
  );
}
