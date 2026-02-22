import { motion } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaNodeJs,
  FaDocker,
  FaGitAlt,
  FaAws,
  FaHtml5,
  FaCss3Alt,
  FaServer,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiPostgresql,
  SiMysql,
  SiJavascript,
  SiJsonwebtokens,
  SiTailwindcss,
  SiGithubactions,
  SiPostman
} from "react-icons/si";

export default function Skills() {
  const skills = [
  { name: "Java", icon: <FaJava /> },
  { name: "Spring Boot", icon: <SiSpringboot /> },
  { name: "React", icon: <FaReact /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "Docker", icon: <FaDocker /> },
  { name: "Git", icon: <FaGitAlt /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "JWT", icon: <SiJsonwebtokens /> },
  { name: "REST APIs", icon: <SiPostman /> },
  { name: "AWS", icon: <FaAws /> },
  { name: "CI/CD", icon: <SiGithubactions /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
];

  return (
    <div
      id="skills"
      className="min-h-screen pt-32 px-6 flex flex-col items-center"
    >
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold mb-16"
      >
        Tech Stack
      </motion.h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 max-w-5xl w-full">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
            viewport={{ once: true }}
            animate={{ y: [0, -8, 0] }}
            className="relative group px-6 py-4 flex items-center gap-3 justify-center
                       rounded-2xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20
                       backdrop-blur-md border border-white/10
                       shadow-lg shadow-purple-500/20
                       hover:scale-105 transition duration-300 cursor-pointer"
          >
            <div className="absolute inset-0 rounded-2xl bg-primary opacity-0 group-hover:opacity-20 blur-xl transition duration-300"></div>

            <span className="relative text-xl text-primary">
              {skill.icon}
            </span>

            <span className="relative font-semibold text-sm md:text-base">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}