import Sidebar from "./comopnents/sidebar";
import Home from "./sections/home";
import About from "./sections/about";
import Skills from "./sections/skills";
import Projects from "./sections/projects";

import "./index.css";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Home />
        <About />
        <Skills />
        <Projects />
      </main>
    </div>
  );
}

export default App;