import "../styles/about.css";
 function About() {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <p className="section-tag"> GET TO KNOW ME</p>
                <h2 className="section-title"> ABOUT <span>ME</span>
                </h2>

                <div className="about-cards">
                    <h3> Hello, I'm Akash 👋</h3>

                       <p>
            I'm a BCA student and an aspiring Frontend Developer.
            I enjoy creating modern, responsive and interactive
            websites using HTML, CSS, JavaScript and React.
          </p>

          <p>
            I'm currently improving my frontend development skills
            by building real-world projects and learning new concepts.
          </p>

          <div className="about-highlights">
          <div className="highlights-box">
             <h4>🎓 Education</h4>
              <p>BCA Student</p>
            </div>             
            
            <div className="highlights-box">
              <h4>💻 Focus</h4>
              <p>Frontend Development</p>
            </div>

            <div className="highlights-box">
                <h4>🌱 Learning</h4>
                <p>React, JavaScript, CSS</p>
            </div>
            </div>
            </div>
              </div>
              </section>

    );
}
export default About;
