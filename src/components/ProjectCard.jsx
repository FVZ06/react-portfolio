function ProjectCard({ title, description, image, technologies, liveLink, repoLink }) {
  return (
    <article className="project-card">
      <img src={image} alt={`Screenshot of ${title}`} className="project-image" />

      <div className="project-body">
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="tech-tags">
          {technologies.map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>

        <div className="project-links">
          {liveLink && (
            <a href={liveLink} target="_blank" rel="noreferrer" className="project-link">
              Live site
            </a>
          )}
          {repoLink && (
            <a href={repoLink} target="_blank" rel="noreferrer" className="project-link secondary">
              Source code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
