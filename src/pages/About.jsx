import { motion } from "framer-motion";

export default function About() {
  return (
    <div id="about" className="min-h-screen pt-32 px-6 flex items-center justify-center">
      
      <div className="max-w-5xl w-full">
        
        {/* Animated Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12"
        >
          About Me
        </motion.h1>

        {/* Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-10 shadow-lg"
        >
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            I am a passionate Full Stack Developer who enjoys building scalable,
            secure and performance-driven applications. My journey into
            development started with curiosity — understanding how systems work,
            how backend logic powers real-world applications, and how frontend
            interfaces create meaningful user experiences.
          </p>

          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            Over time, I focused on mastering backend architecture using
            Spring Boot and designing modern, interactive frontends with React.
            I believe in writing clean, maintainable code and building systems
            that are production-ready and scalable.
          </p>

          <p className="text-lg text-gray-300 leading-relaxed">
            My goal is not just to write code — but to solve real business
            problems with efficient, reliable and secure solutions.
          </p>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-primary mb-4">
              Core Technologies
            </h3>

            <div className="flex flex-wrap gap-4">
              {[
                "Java",
                "Spring Boot",
                "React",
                "PostgreSQL",
                "Docker",
                "REST APIs",
                "JWT",
                "Git"
              ].map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-primary/20 border border-primary/30 rounded-lg hover:bg-primary hover:text-white transition duration-300 cursor-pointer"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </motion.div>

      </div>
    </div>
  );
}