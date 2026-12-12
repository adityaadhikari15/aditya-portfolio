import ComponentStyles from "./my-projects.module.scss";

// Shows the real site, scaled down to fit its box. The site must allow being
// framed. Without `interactive` it is a picture only, so clicks reach the card.
export const LiveSite = ({
  url,
  title,
  interactive = false,
}: {
  url: string;
  title: string;
  interactive?: boolean;
}) => (
  <div
    className={`${ComponentStyles.live} ${
      interactive ? ComponentStyles.interactive : ""
    }`}
  >
    <iframe
      src={url}
      title={`Live preview of ${title}`}
      loading="lazy"
      sandbox="allow-scripts allow-same-origin"
      tabIndex={interactive ? 0 : -1}
    />
  </div>
);
