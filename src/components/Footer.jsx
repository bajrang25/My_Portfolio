import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-white/10 pt-10 pb-6 px-6">
      <div className="max-w-6xl mx-auto text-center space-y-6">

        {/* Name */}
        <h3 className="text-xl font-semibold text-primary">
          Karbhari Bajrang
        </h3>

        {/* Quick Links */}
        <div className="flex justify-center gap-8 text-gray-400 text-sm">
          <a href="#about" className="hover:text-primary transition">About</a>
          <a href="#work" className="hover:text-primary transition">Work</a>
          <a href="#projects" className="hover:text-primary transition">Projects</a>
          <a href="#skills" className="hover:text-primary transition">Skills</a>
          <a href="#contact" className="hover:text-primary transition">Contact</a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 text-xl text-gray-400">
          <a
            href="https://github.com/bajrang25"
            target="_blank"
            className="hover:text-primary hover:scale-110 transition duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            className="hover:text-primary hover:scale-110 transition duration-300"
          >
            <FaLinkedin />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-xs pt-4">
          © {new Date().getFullYear()} Karbhari Bajrang. All rights reserved.
        </p>

      </div>
    </footer>
  );
}