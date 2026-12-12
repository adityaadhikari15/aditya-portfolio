import { useState } from "react";
import { SectionHeading } from "@/components/section-heading/section-heading";
import { ServiceList } from "@/components/services/services";
import ComponentStyles from "./start-project.module.scss";

const needs = [
  ...ServiceList.map((service) => service.title),
  "Something else",
];
const stages = ["Just an idea", "I have designs", "I have a product"];
const timings = ["As soon as possible", "In 1-3 months", "Flexible"];

const Choice = ({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) => (
  <fieldset className={ComponentStyles.choice}>
    <legend>{legend}</legend>
    {options.map((option) => (
      <button
        key={option}
        type="button"
        aria-pressed={option === value}
        onClick={() => onChange(option)}
      >
        {option}
      </button>
    ))}
  </fieldset>
);

// Nothing is sent from this page: it writes a message for the visitor to send
// from their own WhatsApp or email.
export const StartProject = ({
  need,
  onNeedChange,
}: {
  need: string;
  onNeedChange: (need: string) => void;
}) => {
  const [stage, setStage] = useState("");
  const [timing, setTiming] = useState("");
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");

  const message = [
    `Hi Aditya${name ? `, this is ${name}` : ""}.`,
    need && `I need: ${need}`,
    stage && `Where I am: ${stage}`,
    timing && `Timing: ${timing}`,
    details,
  ]
    .filter(Boolean)
    .join("\n");

  const text = encodeURIComponent(message);

  return (
    <div>
      <SectionHeading
        title="Start your project"
        text="Answer three quick questions and send me the message."
      />
      <div className={ComponentStyles.form}>
        <Choice
          legend="1. What do you need?"
          options={needs}
          value={need}
          onChange={onNeedChange}
        />
        <Choice
          legend="2. Where are you now?"
          options={stages}
          value={stage}
          onChange={setStage}
        />
        <Choice
          legend="3. When do you want to start?"
          options={timings}
          value={timing}
          onChange={setTiming}
        />
        <label>
          Your name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label>
          Anything I should know?
          <textarea
            rows={3}
            value={details}
            onChange={(event) => setDetails(event.target.value)}
          />
        </label>
        <div className={ComponentStyles.send}>
          <a
            className="button--primary button-solid"
            href={`https://api.whatsapp.com/send?phone=919873978779&text=${text}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="pi pi-whatsapp mr-8px" aria-hidden="true" />
            Send on WhatsApp
          </a>
          <a
            className="button--primary"
            href={`mailto:adityaadhikari15@gmail.com?subject=${encodeURIComponent("Project enquiry")}&body=${text}`}
          >
            <i className="pi pi-envelope mr-8px" aria-hidden="true" />
            Send by email
          </a>
        </div>
        <p className={ComponentStyles.other}>
          Prefer a contract with payment protection?{" "}
          <a
            href="https://www.upwork.com/freelancers/adityaadhikari"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hire me on Upwork ↗
          </a>{" "}
          ·{" "}
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            Download my resume
          </a>
        </p>
        <p className={ComponentStyles.other}>
          <span className="pulse"></span>&nbsp;&nbsp;Available for work · New
          Delhi, India (IST)
        </p>
      </div>
    </div>
  );
};
