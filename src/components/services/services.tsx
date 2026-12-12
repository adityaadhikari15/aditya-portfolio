import { useState } from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading/section-heading";
import ComponentStyles from "./services.module.scss";

export const ServiceList = [
  {
    title: "New web app or SaaS",
    promise: "Take your idea to a working product.",
    text: "One developer for the whole thing: the screens your users see, the API, the database, payments and cloud hosting.",
    points: [
      "First version or full product",
      "Admin panels and dashboards",
      "Sign-in, roles and permissions",
    ],
    work: [
      { slug: "yult", name: "Yult hotel software" },
      { slug: "jarvis-analytics", name: "Jarvis Analytics" },
    ],
  },
  {
    title: "AI features and automation",
    promise: "Cut the manual work out of your day.",
    text: "AI assistants and chat over your own data, and bots that do repetitive jobs for you.",
    points: [
      "AI chat and assistants",
      "Automated data pipelines",
      "Document and invoice bots",
    ],
    work: [
      { slug: "jarvis-analytics", name: "Jarvis Analytics" },
      { slug: "invoice-autopilot", name: "Invoice automation" },
    ],
  },
  {
    title: "Booking and payment systems",
    promise: "Get paid online, without the headaches.",
    text: "Booking engines, checkouts and payouts, connected to the payment provider you use.",
    points: [
      "Razorpay, Stripe and Tipalti",
      "Direct booking engines",
      "Revenue splits and payouts",
    ],
    work: [
      { slug: "yult-booking-engine", name: "Yult Booking Engine" },
      { slug: "payments-dashboard", name: "Mozaic Payments" },
    ],
  },
  {
    title: "Angular and front-end rescue",
    promise: "Make your existing app fast to work on again.",
    text: "Version upgrades, redesigns and clean-up of front ends that have become hard to change.",
    points: [
      "Angular version upgrades",
      "UI redesigns",
      "Large tables and dashboards",
    ],
    work: [
      { slug: "ecommify", name: "eCommify" },
      { slug: "bank-asset-auction", name: "BidBetty auctions" },
    ],
  },
];

export const Services = ({
  onChoose,
}: {
  onChoose: (need: string) => void;
}) => {
  const [selected, setSelected] = useState(0);
  const service = ServiceList[selected];

  return (
    <div>
      <SectionHeading
        title="What can I build for you?"
        text="Pick what sounds like your problem."
      />
      <div className={ComponentStyles.options}>
        {ServiceList.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className={ComponentStyles.detail} aria-live="polite">
        <h3>{service.promise}</h3>
        <p>{service.text}</p>
        <ul>
          {service.points.map((point) => (
            <li key={point}>
              <i className="pi pi-check" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <p className={ComponentStyles.proof}>
          Already built:{" "}
          {service.work.map((item) => (
            <Link key={item.slug} href={`/projects/${item.slug}`}>
              {item.name}
            </Link>
          ))}
        </p>
        <button
          type="button"
          className="button--primary button-solid"
          onClick={() => onChoose(service.title)}
        >
          I need this
        </button>
      </div>
    </div>
  );
};
