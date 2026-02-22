import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";

export default function Home() {
    return (
        <div id="home" className="min-h-screen pt-24 flex items-center justify-center px-6">

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

                {/* LEFT SIDE */}
                <div>

                    <motion.h1
                        initial={{ opacity: 0, y: -40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-6xl font-bold leading-tight"
                    >
                        Hi, I'm <span className="bg-gradient-to-r from-purple-400 via-cyan-500 to-cyan-500 
                                                 bg-clip-text text-transparent animate-gradient">
                            Karbhari
                        </span>
                        <span> </span>
                        <span className="bg-gradient-to-r from-purple-400 via-cyan-500 to-cyan-500 
                                         bg-clip-text text-transparent animate-gradient">
                            Bajrang
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="mt-6 text-lg text-gray-300"
                    >
                        Full Stack Developer building scalable backend systems
                        and modern interactive web applications.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="mt-8 flex flex-wrap gap-4"
                    >
                        <a
                            href="#projects"
                            className="px-6 py-3 bg-primary rounded-lg hover:scale-105 transition duration-300"
                        >
                            View Projects
                        </a>

                        <a
                            href="#contact"
                            className="px-6 py-3 border border-primary rounded-lg hover:bg-primary hover:text-white transition duration-300"
                        >
                            Contact Me
                        </a>

                        <a
                            href="/Resume_26.pdf" 
                            download
                            className="px-6 py-3 flex items-center gap-2 border border-primary rounded-lg hover:bg-primary hover:text-white transition duration-300"
                        >
                            <FiDownload className="text-lg" />Resume
                        </a>
                    </motion.div>
                </div>

                {/* RIGHT SIDE - PHOTO */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="flex justify-center"
                >
                    <img
                        src="/developer.png"
                        alt="Karbhari Bajrang"
                        className="w-72 h-72 object-cover border-4 border-primary 
                                   shadow-[0_0_50px_5px_rgba(168,85,247,0.25)] shadow-purple-500/30 
                                   transition duration-500 hover:scale-105"
                        style={{ borderRadius: "69% 40% 84% 42% / 53% 48% 77% 76%" }}
                    />
                </motion.div>

            </div>
        </div>

    );
}