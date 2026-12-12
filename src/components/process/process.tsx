import { SectionHeading } from "@/components/section-heading/section-heading";
import ComponentStyles from "./process.module.scss";

const Steps = [
  { title: "Talk", text: "You tell me the problem and who it is for." },
  { title: "Plan", text: "I send you the scope and an estimate." },
  { title: "Build", text: "You see working versions as I go and steer them." },
  { title: "Launch", text: "I put it live and hand it over to you." },
];

const Reasons = [
  {
    title: "One person, the whole product",
    text: "Interface, API, database and cloud. You do not manage a team or repeat yourself.",
  },
  {
    title: "Faster with AI, checked by me",
    text: "I build with Claude Code, and I review and test what ships.",
  },
  {
    title: "A track record",
    text: "100% Job Success on Upwork, and 10+ years as a developer.",
  },
];

export const Process = () => (
  <div>
    <SectionHeading title="How we work together" />
    <ol className={ComponentStyles.steps}>
      {Steps.map((step, index) => (
        <li key={step.title}>
          <span>{index + 1}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
    <ul className={ComponentStyles.reasons}>
      {Reasons.map((reason) => (
        <li key={reason.title}>
          <h3>{reason.title}</h3>
          <p>{reason.text}</p>
        </li>
      ))}
    </ul>
  </div>
);
