import "../styles/home.css";

function Home() {
    return (
        <section className="home" id="home">
            <div className="home-content">
                <p className="home-greeting">Hello, I'm Akash Mishra</p>
                <h1> AKASH MISHRA</h1>
                <h2> Aspiring Frontend Developer</h2>

                <p className="home-description">
                     I'm a BCA student passionate about building
          beautiful and responsive websites using
          HTML, CSS, JavaScript and React.</p>

          <div className="home-buttons">
            <a href="#projects" className="primary-button">View Projects</a>

            <a href="#contact" className="secondary-button">Contact Me</a>
            </div>
            </div>
            </section>
    );
}
export default Home;
