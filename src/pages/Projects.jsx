import { motion } from "framer-motion";

export default function Projects() {
    return (
        <div
            id="projects"
            className="min-h-screen pt-32 px-6 flex items-center justify-center"
        >
            <div className="max-w-6xl w-full">

                {/* Section Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: -40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold text-center mb-16"
                >
                    My Projects
                </motion.h1>

                {/* Project Grid */}
                <div className="grid md:grid-cols-2 gap-10">

                    {/* Project Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-500"
                    >
                        {/* Screenshot */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

                            {/* Image 1 */}
                            <div className="relative group">
                                <img
                                    src="/unitconverter_ss.png"
                                    alt="Unit Converter"
                                    className="h-48 w-full object-cover rounded-lg cursor-pointer"
                                />

                                {/* Hover Popup */}
                                <div className="absolute hidden group-hover:block z-50 -top-10 left-1/2 -translate-x-1/2 w-[400px] max-w-[70vw]">
                                    <img
                                        src="/unitconverter_ss.png"
                                        alt="Preview"
                                        className="rounded-xl shadow-2xl border border-white/20"
                                    />
                                </div>
                            </div>

                            {/* Image 2 */}
                            <div className="relative group">
                                <img
                                    src="/unitconverter2_ss.png"
                                    alt="Unit Converter"
                                    className="h-48 w-full object-cover rounded-lg cursor-pointer"
                                />

                                <div className="absolute hidden group-hover:block z-50 -top-10 left-1/2 -translate-x-1/2 w-[400px] max-w-[70vw]">
                                    <img
                                        src="/unitconverter2_ss.png"
                                        alt="Preview"
                                        className="rounded-xl shadow-2xl border border-white/20"
                                    />
                                </div>
                            </div>

                        </div>

                        <h3 className="text-2xl font-semibold mb-3 text-primary">
                            Unit Converter App
                        </h3>

                        <p className="text-gray-300 mb-4">
                            A full-stack application that allows users to convert different
                            measurement units with secure authentication and scalable backend.
                        </p>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-3 mb-6">
                            {["React", "Spring Boot", "PostgreSQL", "JWT"].map(
                                (tech, index) => (
                                    <span
                                        key={index}
                                        className="px-3 py-1 bg-primary/20 border border-primary/30 rounded-lg text-sm"
                                    >
                                        {tech}
                                    </span>
                                )
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-4">
                            <a
                                href="https://unitconverter-frontend.onrender.com"
                                target="_blank"
                                className="px-4 py-2 bg-primary rounded-lg hover:scale-105 transition"
                            >
                                Live Demo
                            </a>

                            <a
                                href="https://github.com/bajrang25"
                                target="_blank"
                                className="px-4 py-2 border border-primary rounded-lg hover:bg-primary hover:text-white transition"
                            >
                                GitHub
                            </a>
                        </div>

                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-500"
                    >
                        {/* Screenshot */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

                            {/* Image 1 */}
                            <div className="relative group">
                                <img
                                    src="/DI1.jpeg"
                                    alt="Unit Converter"
                                    className="h-48 w-full object-cover rounded-lg cursor-pointer"
                                />

                                {/* Hover Popup */}
                                <div className="absolute hidden group-hover:block z-50 -top-10 left-1/2 -translate-x-1/2 w-[400px] max-w-[70vw]">
                                    <img
                                        src="/DI1.jpeg"
                                        alt="Preview"
                                        className="rounded-xl shadow-2xl border border-white/20"
                                    />
                                </div>
                            </div>

                            {/* Image 2 */}
                            <div className="relative group">
                                <img
                                    src="/DI2.jpeg"
                                    alt="Unit Converter"
                                    className="h-48 w-full object-cover rounded-lg cursor-pointer"
                                />

                                <div className="absolute hidden group-hover:block z-50 -top-10 left-1/2 -translate-x-1/2 w-[400px] max-w-[70vw]">
                                    <img
                                        src="/DI2.jpeg"
                                        alt="Preview"
                                        className="rounded-xl shadow-2xl border border-white/20"
                                    />
                                </div>
                            </div>

                        </div>

                        <h3 className="text-2xl font-semibold mb-3 text-primary">
                            Web Page
                        </h3>

                        <p className="text-gray-300 mb-4">
                            Developed a dynamic and responsive web application for Digit Institute as part of
                            my internship using HTML, CSS, and JavaScript.
                        </p>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-3 mb-6">
                            {["React", "Spring Boot", "PostgreSQL", "JWT"].map(
                                (tech, index) => (
                                    <span
                                        key={index}
                                        className="px-3 py-1 bg-primary/20 border border-primary/30 rounded-lg text-sm"
                                    >
                                        {tech}
                                    </span>
                                )
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-4">
                            <a
                                href="https://bajrang25.github.io/Digit-Institute/"
                                target="_blank"
                                className="px-4 py-2 bg-primary rounded-lg hover:scale-105 transition"
                            >
                                Live Demo
                            </a>

                            <a
                                href="https://github.com/bajrang25"
                                target="_blank"
                                className="px-4 py-2 border border-primary rounded-lg hover:bg-primary hover:text-white transition"
                            >
                                GitHub
                            </a>
                        </div>

                    </motion.div>

                </div>



            </div>

        </div>
    );
}