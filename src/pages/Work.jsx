import { motion } from "framer-motion";

export default function Work() {
  return (
    <div id="work" className="min-h-screen pt-32 px-6 flex flex-col items-center">

      <div className="max-w-5xl w-full">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-20"
        >
          Work Experience
        </motion.h1>

        <div className="relative border-l-2 border-primary pl-10 space-y-20">

          {/* Shras IT Solutions */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -left-[22px] top-3 w-4 h-4 bg-primary rounded-full"></div>

            <div className="flex items-center gap-4 mb-3">
              <img src="/Shras_logo.png" alt="Shras IT" className="w-12 h-12 object-contain" />
              <div>
                <h3 className="text-xl font-semibold text-primary">
                  Full Stack Developer – Shras IT Solutions
                </h3>
                <p className="text-gray-400 text-sm">
                  May 2024 – Present
                </p>
              </div>
            </div>

            <p className="text-gray-300 mb-6">
              Joined as a fresher and actively contributing to full-stack
              enterprise applications using modern backend and frontend technologies.
            </p>

            {/* Skills Used */}
            <div className="flex flex-wrap gap-3 mb-6">
              {["Spring Boot", "Node.js", "React", "PostgreSQL", "Docker", "JWT", "REST APIs"].map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-primary/20 border border-primary/30 rounded-lg text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Key Achievements */}
            <ul className="space-y-2 text-gray-300 list-disc list-inside">
              <li>Designed and optimized database schemas for efficient data isolation and client management.</li>
              <li>Developed secure REST APIs with JWT authentication.</li>
              <li>Dockerized backend and database services for deployment.</li>
            </ul>
          </motion.div>

          {/* Digit Institute Internship */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -left-[22px] top-3 w-4 h-4 bg-primary rounded-full"></div>

            <div className="flex items-center gap-4 mb-3">
              <img src="/Digit_logo.webp" alt="Digit Institute" className="w-12 h-12 object-contain" />
              <div>
                <h3 className="text-xl font-semibold text-primary">
                  Web Development Intern – Digit Institute
                </h3>
                <p className="text-gray-400 text-sm">
                  November 2023 – March 2024
                </p>
              </div>
            </div>

            <p className="text-gray-300 mb-6">
              Built dynamic and responsive web pages while strengthening
              frontend fundamentals and UI design principles.
            </p>

            {/* Skills Used */}
            <div className="flex flex-wrap gap-3 mb-6">
              {["HTML", "CSS", "JavaScript", "Responsive Design"].map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-primary/20 border border-primary/30 rounded-lg text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Key Achievements */}
            <ul className="space-y-2 text-gray-300 list-disc list-inside">
              <li>Developed dynamic web pages with interactive UI components.</li>
              <li>Improved mobile responsiveness and user experience.</li>
              <li>Gained hands-on experience in real-world project workflow.</li>
            </ul>
          </motion.div>

        </div>

      </div>
    </div>
  );
}