export const SectionHeading = ({
  title,
  text,
}: {
  title: string;
  text?: string;
}) => (
  <div className="section-heading">
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>
);
