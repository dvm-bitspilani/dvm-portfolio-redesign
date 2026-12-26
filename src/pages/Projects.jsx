import { useState } from "react";
import { useParams } from "react-router-dom";
import FilteredPage from "../components/FilteredPage";
import projects from "../components/Project/projectsData";
import ProjectGrid from "../components/Project/ProjectGrid";
import ProjectPage from "../components/Project/ProjectPage";

const categories = ["Design", "Frontend", "Backend", "Video", "AppDev"];

export default function Projects() {
  const { name } = useParams();
  const [active, setActive] = useState(categories[0]);
  const filtered = projects.filter(p => p.categories.includes(active));

  return (
    <FilteredPage title="PROJECTS" categories={categories} active={active} onChange={setActive}>
      <ProjectGrid projects={filtered} />
      {name && <ProjectPage id={name} projects={filtered.some(p => p.id === name) ? filtered : projects} />}
    </FilteredPage>
  );
}
