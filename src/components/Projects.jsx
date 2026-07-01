import ProjectCard from "./ProjectCard";
import taskTrackerImg from "../assets/images/project-tasktracker.jpg";
import maconImg from "../assets/images/project-macon.jpg";
import luigisImg from "../assets/images/project-luigis.jpg";

const projects = [
  {
    id: "task-tracker",
    title: "Task Tracker API",
    description:
      "A backend REST API for managing tasks with JWT based user authentication. Users can register, log in, and manage their own tasks securely, with all task routes protected by JWT middleware.",
    image: taskTrackerImg,
    technologies: ["Node.js", "Express", "MongoDB", "JWT"],
    liveLink: "",
    repoLink: "https://github.com/FVZ06/task-tracker-api",
  },
  {
    id: "macon-county",
    title: "Macon County, NC Website Redesign",
    description:
      "A full redesign of a county government website, rebuilt from scratch with a fully responsive layout, consistent navigation, photo headers, and accessibility improvements across six linked pages.",
    image: maconImg,
    technologies: ["HTML5", "CSS3", "Bootstrap 5"],
    liveLink: "https://wcet.waketech.edu/fvanzandt/WEB210/FinalProject/maconnc-website/",
    repoLink: "https://github.com/FVZ06/WEB210-FinalProject",
  },
  {
    id: "luigis",
    title: "Luigi's Italian Restaurant",
    description:
      "A single page restaurant landing site featuring a custom hero section, a fully responsive mobile navigation menu built with pure CSS, and a styled image gallery showcasing menu items.",
    image: luigisImg,
    technologies: ["HTML5", "CSS3", "Responsive Design"],
    liveLink: "https://fvz06.github.io/WEB210-Module07/",
    repoLink: "https://github.com/FVZ06/WEB210-Module07",
  },
];

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <span className="badge">Projects</span>
      <h2 className="section-heading">What I've built</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            image={project.image}
            technologies={project.technologies}
            liveLink={project.liveLink}
            repoLink={project.repoLink}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
