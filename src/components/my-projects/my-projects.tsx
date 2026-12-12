import { SectionHeading } from "@/components/section-heading/section-heading";
import Link from "next/link";
import ComponentStyles from "./my-projects.module.scss";
import { Gallery } from "./gallery";
import { LiveSite } from "./live-site";
import { Project, Projects } from "./projects-list";

const Details = ({ project }: { project: Project }) => (
  <>
    <p className={ComponentStyles.company}>{project.company}</p>
    <h3>
      <Link href={`/projects/${project.slug}`}>{project.name}</Link>
    </h3>
    <p className={ComponentStyles.description}>{project.description}</p>
    <ul className={ComponentStyles.techs}>
      {project.techs.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>
    <Link
      className={ComponentStyles.more_link}
      href={`/projects/${project.slug}`}
      aria-label={`View project and stack: ${project.name}`}
    >
      View project and stack →
    </Link>
  </>
);

export const MyProjects = () => (
  <div className={ComponentStyles.my_projects}>
    <SectionHeading title="Work I have shipped" />

    {Projects.filter((project) => project.featured).map((project) => (
      <article key={project.name} className={ComponentStyles.featured}>
        <Gallery project={project} />
        <Details project={project} />
      </article>
    ))}

    <h4 className={ComponentStyles.more_heading}>More work</h4>
    <div className={ComponentStyles.grid}>
      {Projects.filter((project) => !project.featured).map((project) => (
        <article key={project.name} className={ComponentStyles.card}>
          {project.livePreview && project.link ? (
            <LiveSite url={project.link} title={project.name} />
          ) : (
            <div
              className={`${ComponentStyles.thumb} ${
                project.logo ? ComponentStyles.logo : ""
              }`}
            >
              <img src={project.image} alt="" loading="lazy" />
            </div>
          )}
          <div className={ComponentStyles.card_body}>
            <Details project={project} />
          </div>
        </article>
      ))}
    </div>
  </div>
);
