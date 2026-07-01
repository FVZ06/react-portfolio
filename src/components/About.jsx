import { useState } from "react";
import avatar from "../assets/images/about-photo.jpg";

function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="about" className="section about-section">
      <span className="badge">About</span>
      <h2 className="section-heading">Who I am</h2>

      <div className="about-content">
        <img
          src={avatar}
          alt="Portrait photo of Filiz Van Zandt"
          className="about-photo"
        />

        <div className="about-text">
          <p>
            I'm Filiz Van Zandt, a full-stack web development student at
            Wake Technical Community College, currently building my skills
            across the entire stack, from responsive frontend interfaces to
            secure, database backed APIs. I've worked with HTML5, CSS3,
            Bootstrap, and React on the frontend, and Node.js, Express,
            MongoDB, and JWT authentication on the backend.
          </p>

          <button
            className="toggle-btn"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "Show less" : "Show more"}
          </button>

          {showMore && (
            <p className="about-extra">
              Outside of coursework, I run a small freelance web design
              practice called JS Web Designs, where I've proposed and built
              real world redesign projects for clients, including a full
              government website redesign for Macon County, North Carolina.
              I'm continuing to grow as a developer with a focus on writing
              clean, accessible, and well organized code, and I'm especially
              interested in the moment where backend logic and frontend
              design come together into something people can actually use.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default About;
