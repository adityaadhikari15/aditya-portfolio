import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { Gallery } from "@/components/my-projects/gallery";
import { Project, Projects } from "@/components/my-projects/projects-list";
import { ProjectFlow } from "@/components/project-flow/project-flow";
import GalleryStyles from "@/components/my-projects/my-projects.module.scss";
import PageStyles from "./project.module.scss";

export default function ProjectPage({ project }: { project: Project }) {
  const stack = project.stack ?? [{ group: "Stack", items: project.techs }];

  return (
    <div className={PageStyles.project}>
      <Head>
        <title>{`${project.name} - Aditya Adhikari`}</title>
      </Head>
      <Link href="/#my_projects" className={PageStyles.back}>
        ← All projects
      </Link>
      <p className={PageStyles.company}>{project.company}</p>
      <h1>{project.name}</h1>
      <p>{project.description}</p>
      {project.link && (
        <a
          className="button--primary d-inline-block"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit site ↗
        </a>
      )}

      <div className={`${GalleryStyles.my_projects} ${PageStyles.gallery}`}>
        <Gallery key={project.slug} project={project} />
      </div>

      {project.flow && (
        <>
          <h2>How I built it</h2>
          <p>{project.flow.text}</p>
          <ProjectFlow key={project.slug} flow={project.flow} />
        </>
      )}

      {project.myPart && (
        <>
          <h2>My part</h2>
          {project.role && <p className={PageStyles.role}>{project.role}</p>}
          <ul className={PageStyles.built}>
            {project.myPart.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      )}

      {project.parts && (
        <>
          <h2>What we built</h2>
          <div className={PageStyles.parts}>
            {project.parts.map((part) => (
              <section key={part.name}>
                <h3>{part.name}</h3>
                <p>{part.what}</p>
                <ul>
                  {part.techs.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </>
      )}

      <h2>Stack and services</h2>
      <dl className={PageStyles.stack}>
        {stack.map(({ group, items }) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: Projects.map(({ slug }) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => {
  const project = Projects.find(({ slug }) => slug === params?.slug);
  return project ? { props: { project } } : { notFound: true };
};
