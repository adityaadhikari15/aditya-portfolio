import ComponentStyles from "./skills-carousel.module.scss";

// Official brand logos from Simple Icons (cdn.simpleicons.org).
const Skills: { name: string; icon?: string }[] = [
  { name: "Angular", icon: "angular" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "RxJS", icon: "reactivex" },
  { name: "Redux", icon: "redux" },
  { name: "Tailwind", icon: "tailwindcss" },
  { name: "Sass", icon: "sass" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "NestJS", icon: "nestjs" },
  { name: "Express", icon: "express" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "BigQuery", icon: "googlebigquery" },
  { name: "Redis", icon: "redis" },
  { name: "Gemini (Vertex AI)", icon: "googlegemini" },
  { name: "Claude API", icon: "anthropic" },
  { name: "Claude Code", icon: "claude" },
  { name: "Automation flows" },
  { name: "Google Cloud", icon: "googlecloud" },
  { name: "Cloudflare", icon: "cloudflare" },
  { name: "Vercel", icon: "vercel" },
  { name: "Razorpay", icon: "razorpay" },
  { name: "Stripe", icon: "stripe" },
];

// The list is drawn twice so the row can loop without a gap.
const Row = ({ copy = false }: { copy?: boolean }) => (
  <ul aria-hidden={copy || undefined}>
    {Skills.map((skill) => (
      <li key={skill.name}>
        <span className={ComponentStyles.tile}>
          {skill.icon ? (
            <img
              src={`https://cdn.simpleicons.org/${skill.icon}`}
              alt=""
              width={32}
              height={32}
            />
          ) : (
            <i className="pi pi-sync" aria-hidden="true" />
          )}
        </span>
        {skill.name}
      </li>
    ))}
  </ul>
);

export const SkillsCarousel = () => (
  <div className={ComponentStyles.carousel}>
    <div className={ComponentStyles.track}>
      <Row />
      <Row copy />
    </div>
  </div>
);
