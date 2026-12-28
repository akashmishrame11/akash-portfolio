import "../styles/sidebar.css";

import {
    House,
    UserRound,
    Code2,
    FolderKanban,
    Mail
} from "lucide-react";

function Sidebar() {
    return  (
        <aside className="sidebar">
<div className="sidebar-logo">
    <div className="logo-icon">
        A </div> 
            <h2>akash mishra</h2>
            <p> frontend developer </p>
            </div>
   <nav className="sidebar-nav">

    <a href="#home" className="nav-link">
        <House size={18} />
        <span>Home</span>
        </a>

    <a href="#about" className="nav-link">
        <UserRound size={18} />
        <span>About</span>
    </a>

    <a href="#skills" className="nav-link">
        <Code2 size={18} />
        <span>Skills</span>
    </a>

    <a href="#projects" className="nav-link">
        <FolderKanban size={18} />
        <span>Projects</span>
    </a>

    <a href="#contact" className="nav-link">
        <Mail size={18} />
        <span>Contact</span>
    </a>

    </nav>

            </aside>
    );
}
export default Sidebar;