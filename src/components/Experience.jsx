const experience = [
  {
    id: "js-web-designs",
    role: "Freelance Web Design — JS Web Designs",
    period: "Self-employed, 2026 to present",
    description:
      "Founded a small freelance web design practice while completing coursework. Authored a full client proposal for a Macon County, NC government website redesign, covering scope of work, timeline, and cost estimate, then executed the design using HTML5, CSS3, and Bootstrap 5.",
  },
  {
    id: "coursework",
    role: "Full-Stack Web Development Coursework — Wake Technical Community College",
    period: "WEB 210 / WEB 215, 2026",
    description:
      "Completed hands-on coursework spanning both frontend and backend development, including responsive multi-page website design, RESTful API architecture, MongoDB database integration, and JWT based authentication. Built and deployed multiple independent projects including a task management API and a full site redesign.",
  },
];

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <span className="badge">Experience</span>
      <h2 className="section-heading">Where I've worked</h2>

      <div className="experience-list">
        {experience.map((item) => (
          <div className="experience-item" key={item.id}>
            <h3>{item.role}</h3>
            <p className="experience-period">{item.period}</p>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
