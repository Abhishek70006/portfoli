import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export function About() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      id="about"
      className="min-h-screen py-20 px-4 md:px-8 dark:bg-slate-900/50 bg-slate-50"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="mb-16">
            <span className="text-sm font-medium text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">
              About Me
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mt-4 text-slate-900 dark:text-white">
              Crafting Digital <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Experiences
              </span>
            </h2>
          </motion.div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
            {/* Left Column - Story */}
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Hi, I'm Abhishek Dayal—a full-stack developer obsessed with
                creating beautiful, functional, and immersive digital
                experiences. What started as curiosity about how websites work
                has evolved into a passion for pushing the boundaries of what's
                possible on the web.
              </p>

              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                I believe great products come from understanding both the craft
                and the purpose. Every line of code, every animation, every
                interaction is intentional. I specialize in building scalable
                applications with React and Node.js, and bringing static designs
                to life with Three.js and cutting-edge web technologies.
              </p>

              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                When I'm not coding, you'll find me exploring emerging
                technologies, contributing to open-source projects, or
                experimenting with creative concepts at the intersection of
                design and technology.
              </p>
            </motion.div>

            {/* Right Column - Stats & Highlights */}
            <motion.div variants={itemVariants} className="space-y-6">
              {/* Stat Cards */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Years Building", value: "5+" },
                  { label: "Projects Shipped", value: "30+" },
                  { label: "Happy Clients", value: "20+" },
                  { label: "Technologies", value: "15+" },
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -5 }}
                    className="p-6 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-cyan-500 transition-colors"
                  >
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                      {stat.value}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Tech Stack Preview */}
              <div className="p-6 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
                  Core Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "TypeScript",
                    "Node.js",
                    "Three.js",
                    "Next.js",
                    "Vite",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 rounded-lg bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
