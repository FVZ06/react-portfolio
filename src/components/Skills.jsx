const skills = [
  "JavaScript",
  "React",
  "Node.js / Express",
  "MongoDB",
  "Responsive Design (Bootstrap)",
];

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <span className="badge">Skills</span>
      <h2 className="section-heading">What I work with</h2>

      <ul className="skills-list">
        {skills.map((skill) => (
          <li key={skill} className="skill-pill">{skill}</li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
