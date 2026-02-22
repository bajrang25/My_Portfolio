import { motion } from "framer-motion";
import { FaPhoneAlt, FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import emailjs from "@emailjs/browser";
import { useRef } from "react";

export default function Contact() {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      import.meta.env.VITE_EMAIL_SERVICE,
      import.meta.env.VITE_EMAIL_TEMPLATE,
      form.current,
      import.meta.env.VITE_EMAIL_PUBLIC
    )
      .then(
        () => {
          alert("Message sent successfully 🚀");
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          alert("Failed to send message ❌");
        }
      );
  };

  return (
    <div
      id="contact"
      className="min-h-screen pt-32 px-6 flex flex-col items-center"
    >
      <div className="max-w-5xl w-full">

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

        {/* CTA */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-4xl pb-2 md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent"
        >
          Let’s Build Something Together 🚀
        </motion.h1>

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
            <form ref={form} onSubmit={sendEmail} className="space-y-6">

              <input
                type="text"
                name="from_name"
                placeholder="Your Name"
                required
                className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:border-primary"
              />

              <input
                type="email"
                name="from_email"
                placeholder="Your Email"
                required
                className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:border-primary"
              />

              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                required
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

              <div className="flex items-center gap-4">
                <MdEmail className="text-primary text-2xl" />
                <a
                  href="mailto:bajrangkarbhari2500@gmail.com"
                  className="text-gray-300"
                >
                  bajrangkarbhari2500@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-primary text-xl" />
                <span className="text-gray-300">
                  +91 9700644169
                </span>
              </div>

              <a
                href="https://linkedin.com/in/karbhari-bajrang-98b720283"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:text-primary transition"
              >
                <FaLinkedin className="text-2xl" />
                LinkedIn
              </a>

              <a
                href="https://github.com/bajrang25"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:text-primary transition"
              >
                <FaGithub className="text-2xl" />
                GitHub
              </a>

            </div>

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