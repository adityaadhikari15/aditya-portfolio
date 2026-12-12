import { useState } from "react";
import ComponentStyles from "./my-projects.module.scss";
import { LiveSite } from "./live-site";
import { Project } from "./projects-list";

export const Gallery = ({ project }: { project: Project }) => {
  const [selected, setSelected] = useState(0);
  const shot = project.gallery?.[selected];
  const src = shot?.src ?? project.image;

  if (project.livePreview && project.link) {
    return <LiveSite url={project.link} title={project.name} interactive />;
  }

  return (
    <>
      <a
        className={`${ComponentStyles.shot} ${
          project.logo ? ComponentStyles.logo : ""
        }`}
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        title="Open full size"
      >
        <img
          src={src}
          alt={shot ? `${project.name}: ${shot.label}` : project.name}
        />
      </a>
      {project.gallery && (
        <div className={ComponentStyles.thumbnails}>
          {project.gallery.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Show ${item.label}`}
              aria-pressed={index === selected}
              title={item.label}
              onClick={() => setSelected(index)}
            >
              <img src={item.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </>
  );
};
