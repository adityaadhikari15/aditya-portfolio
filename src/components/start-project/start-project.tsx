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

const upworkProfile = "https://www.upwork.com/freelancers/adityaadhikari";

// Nothing is sent from this page: it writes a message for the visitor to copy
// and send on Upwork. No direct contact details are shown, per Upwork's terms.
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
  const [copied, setCopied] = useState(false);

  const message = [
    `Hi Aditya${name ? `, this is ${name}` : ""}.`,
    need && `I need: ${need}`,
    stage && `Where I am: ${stage}`,
    timing && `Timing: ${timing}`,
    details,
  ]
    .filter(Boolean)
    .join("\n");

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <SectionHeading
        title="Start your project"
        text="Answer three quick questions, copy the message and send it to me on Upwork."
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
            href={upworkProfile}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="pi pi-external-link mr-8px" aria-hidden="true" />
            Hire me on Upwork
          </a>
          <button
            type="button"
            className="button--primary"
            onClick={copyMessage}
            aria-live="polite"
          >
            <i
              className={`pi ${copied ? "pi-check" : "pi-copy"} mr-8px`}
              aria-hidden="true"
            />
            {copied ? "Copied" : "Copy my message"}
          </button>
        </div>
        <p className={ComponentStyles.other}>
          Contracts on Upwork come with payment protection for both of us.
        </p>
        <p className={ComponentStyles.other}>
          <span className="pulse"></span>&nbsp;&nbsp;Available for work · New
          Delhi, India (IST)
        </p>
      </div>
    </div>
  );
};
