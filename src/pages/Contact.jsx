import { motion } from "framer-motion";
import { FaPhoneAlt, FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Contact() {
  return (
    <div
      id="contact"
      className="min-h-screen pt-32 px-6 flex flex-col items-center"
    >
      <div className="max-w-5xl w-full">

        {/* CTA Heading */}
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-6"
        >
          Contact Me
        </motion.h2>

        {/* Strong CTA */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-4xl pb-2 md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent"
        >
          Let’s Build Something Together 🚀
        </motion.h1>

        {/* Professional Line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-gray-400 text-center mb-16 max-w-2xl mx-auto"
        >
          I’m currently open to full-time opportunities and exciting projects.
          If you have an idea or opportunity, let’s connect and make it happen.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-lg"
          >
            <form className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:border-primary"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:border-primary"
              />

              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:border-primary"
              ></textarea>

              <button
                type="submit"
                className="w-full py-3 bg-primary rounded-lg hover:scale-105 transition duration-300"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-6">

              {/* Email */}
              <div className="flex items-center gap-4">
                <MdEmail className="text-primary text-2xl" />
                <span className="text-gray-300">
                  <a href="mailto:bajrangkarbhari2500@gmail.com">
                    bajrangkarbhari2500@gmail.com
                  </a>
                </span>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-primary text-xl" />
                <span className="text-gray-300">
                  +91 9700644169
                </span>
              </div>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/karbhari-bajrang-98b720283"
                target="_blank"
                className="flex items-center gap-4 hover:text-primary transition"
              >
                <FaLinkedin className="text-2xl" />
                LinkedIn
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/bajrang25"
                target="_blank"
                className="flex items-center gap-4 hover:text-primary transition"
              >
                <FaGithub className="text-2xl" />
                GitHub
              </a>

            </div>

            {/* Resume Button */}
            <a
              href="/Resume_26.pdf"
              download
              className="mt-10 inline-block text-center px-6 py-3 border border-primary rounded-lg hover:bg-primary hover:text-white transition duration-300"
            >
              Download Resume
            </a>

          </motion.div>

        </div>
      </div>
    </div>
  );
}