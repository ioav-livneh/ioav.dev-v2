import React from "react";
import "./ProjectCard.css";

// Links show only for what the project has: `site` (the live page), `repo`
// (its GitHub) and `href` ("How I built it", once that page exists)
const ProjectCard = ({
  title,
  description,
  stack = [],
  href,
  site,
  repo,
  image,
  imageLabel,
}) => (
  <article className="ProjectCard">
    {image ? (
      // The screenshot opens the live site too. It's a second link to the
      // same place as "Visit site", so keyboards and screen readers skip it.
      React.createElement(
        site ? "a" : "div",
        {
          className: "ProjectCard-shot",
          ...(site && { href: site, tabIndex: -1, "aria-hidden": true }),
        },
        <img
          className="ProjectCard-shot-image"
          src={image}
          alt={site ? "" : `Screenshot of ${title}`}
          width="1200"
          height="600"
          loading="lazy"
        />,
      )
    ) : (
      <div
        className="ProjectCard-image"
        role="img"
        aria-label={`Placeholder for a ${title} screenshot`}
      >
        {imageLabel}
      </div>
    )}
    <div className="ProjectCard-body">
      <h3 className="ProjectCard-title">{title}</h3>
      <p className="ProjectCard-description">{description}</p>
      <ul className="ProjectCard-stack" aria-label="Built with">
        {stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {(site || repo || href) && (
        <div className="ProjectCard-links">
          {site && (
            <a className="ProjectCard-link" href={site} aria-label={`Visit ${title}`}>
              Visit site ↗
            </a>
          )}
          {repo && (
            <a className="ProjectCard-link" href={repo} aria-label={`${title} on GitHub`}>
              GitHub ↗
            </a>
          )}
          {href && (
            <a className="ProjectCard-link" href={href}>
              How I built {title}
            </a>
          )}
        </div>
      )}
    </div>
  </article>
);

export default ProjectCard;
