import { CountUp } from "@/components/count-up/count-up";
import { useState } from "react";
import { Services } from "@/components/services/services";
import { Process } from "@/components/process/process";
import { StartProject } from "@/components/start-project/start-project";
import { SectionHeading } from "@/components/section-heading/section-heading";
import { SkillsCarousel } from "@/components/skills-carousel/skills-carousel";
import { ClientsSay } from "@/components/clients-say/clients-say";
import { MyProjects } from "@/components/my-projects/my-projects";
import MainStyles from "./main.module.scss";
import { MyPreviousWorks } from "@/components/my-previous-jobs/my-previous-jobs";
const Stats = [
  { years: 10, label: "years as a developer" },
  { years: 5, label: "years as a full-stack developer" },
  { years: 2, label: "years building with AI tools" },
];

export default function Home() {
  const scrollToDiv = function (element_id: string) {
    const element = document.getElementById(element_id);
    element?.scrollIntoView({
      behavior: "smooth",
      block: "start",
      inline: "nearest",
    });
  };

  const [need, setNeed] = useState("");

  const chooseNeed = (value: string) => {
    setNeed(value);
    scrollToDiv("hire_me");
  };

  return (
    <div className="">
      <div className={MainStyles.landing_page}>
        <div className={MainStyles.hero_section}>
          <img
            className={MainStyles.hero_photo}
            src="/assets/images/photo.jpeg"
            alt="Aditya Adhikari"
          />
          <div>
            <p className={MainStyles.hero_kicker}>Hi, my name is</p>
            <h1 className={MainStyles.hero_name}>Aditya Adhikari.</h1>
            <p className={MainStyles.hero_tagline}>
              I build web products, from idea to launch.
            </p>
            <p className={MainStyles.hero_text}>
              Hire one full-stack developer for the whole product: web apps,
              APIs, databases, payments and cloud. I build with{" "}
              <span className="text-primary">AI and Claude Code</span> to move
              faster, and set up{" "}
              <span className="text-primary">automation flows</span> that save
              you manual work.
            </p>
            <p className={MainStyles.hero_proof}>
              <span aria-hidden="true">★★★★★</span>{" "}
              <a
                href="https://www.upwork.com/freelancers/adityaadhikari"
                target="_blank"
                rel="noopener noreferrer"
              >
                100% Job Success on Upwork · 2,665 hours
              </a>
            </p>
            <p className={MainStyles.hero_note}>
              Away from code, you will find me on mountain expeditions.
            </p>
            <ul className={MainStyles.hero_stats}>
              {Stats.map((stat) => (
                <li key={stat.label}>
                  <strong>
                    <CountUp to={stat.years} />+
                  </strong>{" "}
                  {stat.label}
                </li>
              ))}
            </ul>
            <div className={MainStyles.hero_actions}>
              <button
                className="button--primary button-solid"
                onClick={() => scrollToDiv("hire_me")}
              >
                Start your project
              </button>
              <button
                className="button--primary"
                onClick={() => scrollToDiv("my_projects")}
              >
                See my work
              </button>
            </div>
          </div>
        </div>
        <section id="services">
          <Services onChoose={chooseNeed} />
        </section>
        <section id="my_projects">
          <MyProjects />
        </section>
        <section id="clients">
          <ClientsSay />
        </section>
        <section id="process">
          <Process />
        </section>
        <section id="experience">
          <MyPreviousWorks />
        </section>
        <section id="skills">
          <SectionHeading title="Skills and tools" />
          <SkillsCarousel />
        </section>
        <section id="hire_me">
          <StartProject need={need} onNeedChange={setNeed} />
        </section>
      </div>
    </div>
  );
}
