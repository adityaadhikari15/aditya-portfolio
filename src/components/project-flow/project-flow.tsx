import { CSSProperties, useEffect, useRef, useState } from "react";
import type { Flow, FlowNode } from "@/components/my-projects/projects-list";
import Styles from "./project-flow.module.scss";

// Each item gets its position as --i, so CSS can stagger its animations.
const order = (index: number) => ({ "--i": index } as CSSProperties);

const NodeIcon = ({ node }: { node: FlowNode }) => (
  <span className={`${Styles.icon} ${node.logo ? Styles.logo : ""}`}>
    {node.logo ? (
      <img
        src={`https://cdn.simpleicons.org/${node.logo}`}
        alt=""
        width={20}
        height={20}
        loading="lazy"
      />
    ) : (
      <i className={`pi pi-${node.icon ?? "circle"}`} aria-hidden="true" />
    )}
  </span>
);

const Side = ({
  side,
  label,
  nodes,
}: {
  side: "left" | "right";
  label: string;
  nodes: FlowNode[];
}) => (
  <>
    <p className={`${Styles.label} ${Styles[`${side}_label`]}`}>{label}</p>
    <ul className={`${Styles.nodes} ${Styles[side]}`}>
      {nodes.map((node, index) => (
        <li key={node.name} style={order(index)}>
          <div className={Styles.node}>
            <NodeIcon node={node} />
            <span className={Styles.text}>
              <strong>{node.name}</strong>
              {node.detail && <small>{node.detail}</small>}
            </span>
          </div>
          <span className={Styles.wire} aria-hidden="true">
            <span className={Styles.pulse} />
          </span>
        </li>
      ))}
    </ul>
  </>
);

// The page is rendered with the diagram showing. Once it has loaded, the
// diagram is hidden until it scrolls into view, then animates in.
export const ProjectFlow = ({ flow }: { flow: Flow }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "waiting" | "shown">(
    "static"
  );

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    setState("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={Styles.flow} data-state={state}>
      <Side side="left" {...flow.left} />
      <span className={`${Styles.link} ${Styles.left_link}`} aria-hidden="true">
        <span className={Styles.pulse} />
      </span>
      <div className={Styles.core}>
        <p className={Styles.core_name}>
          <i className="pi pi-bolt" aria-hidden="true" />
          {flow.core}
        </p>
        <p className={Styles.core_role}>{flow.role}</p>
        {/* --count sets how long one round of tile highlights takes. */}
        <ul style={{ "--count": flow.built.length } as CSSProperties}>
          {flow.built.map((part, index) => (
            <li key={part.name} style={order(index)}>
              <strong>{part.name}</strong>
              <span className={Styles.techs}>
                {part.techs.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <span
        className={`${Styles.link} ${Styles.right_link}`}
        aria-hidden="true"
      >
        <span className={Styles.pulse} />
      </span>
      <Side side="right" {...flow.right} />
    </div>
  );
};
