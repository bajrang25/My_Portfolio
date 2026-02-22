import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full backdrop-blur-md bg-white/5 border-b border-white/10 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo / Name */}
        <h1 className="text-xl font-bold text-primary">
          Karbhari Bajrang
        </h1>

        {/* Links */}
        <div className="space-x-6 hidden md:flex">
          <a href="#home" className="hover:text-primary transition duration-300">
            Home
          </a>
          <a href="#about" className="hover:text-primary transition duration-300">
            About
          </a>
          <a href="#work" className="hover:text-primary transition duration-300">Work</a>
          <a href="#projects" className="hover:text-primary transition duration-300">
            Projects
          </a>
          <a href="#skills" className="hover:text-primary transition duration-300">
            Skills
          </a>
          <a href="#contact" className="hover:text-primary transition duration-300">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}