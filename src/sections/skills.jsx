import {skills} from "../data/skills";
import "../styles/skills.css";

function Skills() {
    return (
        <section id="skills" className="skills-section">
            <div className="skills-container">
                <p className="section-tag"> WHAT I CAN DO</p>
                <h2 className="section-title"> MY <span>SKILLS</span></h2>

               <p className="skills-description">
          Technologies I'm currently learning and improving.
        </p>
          <div className="skills-grid">
            {skills.map((skill) => (
                <div className="skill-card" key={skill.name}>
                     <img
                src={skill.icon}
                alt={`${skill.name} icon`}
                className="skill-image"
              />
  <h3>{skill.name}</h3>
              <p>{skill.description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;