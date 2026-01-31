import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, Calendar } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8 },
  },
};

const experiences = [
  {
    id: 1,
    company: "Tech Innovations Inc.",
    position: "Senior Full-Stack Developer",
    duration: "2022 - Present",
    description:
      "Leading development of scalable web applications serving 1M+ users. Architected microservices infrastructure and mentored junior developers.",
    highlights: ["React", "Node.js", "AWS", "TypeScript", "Team Leadership"],
  },
  {
    id: 2,
    company: "Digital Creative Studios",
    position: "Full-Stack Developer",
    duration: "2020 - 2022",
    description:
      "Built interactive web experiences and e-commerce platforms for Fortune 500 companies. Improved performance by 40% through optimization.",
    highlights: ["Next.js", "PostgreSQL", "GraphQL", "Three.js", "Performance"],
  },
  {
    id: 3,
    company: "StartupHub",
    position: "Junior Developer",
    duration: "2019 - 2020",
    description:
      "Contributed to founding and development of a SaaS platform. Handled both frontend and backend responsibilities in a fast-paced environment.",
    highlights: ["React", "Node.js", "MongoDB", "REST APIs", "Agile"],
  },
];

interface ExperienceCardProps {
  experience: (typeof experiences)[0];
  index: number;
}

function ExperienceCard({ experience, index }: ExperienceCardProps) {
  // `index` used for display only

  return (
    <motion.div
      variants={itemVariants}
      className="relative flex gap-6 md:gap-0"
    >
      {/* Timeline Marker */}
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold shadow-lg">
          {index + 1}
        </div>
        {index < experiences.length - 1 && (
          <div className="w-1 h-32 bg-gradient-to-b from-blue-500 to-transparent mt-2" />
        )}
      </div>

      {/* Content */}
      <motion.div
        whileHover={{ x: 10 }}
        className="flex-1 mb-12 pb-6 rounded-xl p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-cyan-500 transition-all"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              {experience.position}
            </h3>
            <p className="text-blue-600 dark:text-cyan-400 font-semibold mt-1">
              {experience.company}
            </p>
          </div>
          <Briefcase className="text-blue-600 dark:text-cyan-400" size={24} />
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mb-4">
          <Calendar size={16} />
          <span>{experience.duration}</span>
        </div>

        <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
          {experience.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {experience.highlights.map((highlight) => (
            <span
              key={highlight}
              className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300"
            >
              {highlight}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Experience() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      id="experience"
      className="min-h-screen py-20 px-4 md:px-8 dark:bg-slate-950 bg-white"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-20">
            <span className="text-sm font-medium text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">
              My Journey
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mt-4 text-slate-900 dark:text-white">
              Professional <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Experience
              </span>
            </h2>
          </motion.div>

          {/* Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {experiences.map((exp, idx) => (
              <ExperienceCard key={exp.id} experience={exp} index={idx} />
            ))}
          </motion.div>

          {/* Bottom Message */}
          <motion.div
            variants={itemVariants}
            className="mt-20 p-8 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 text-center"
          >
            <p className="text-lg text-slate-700 dark:text-slate-300">
              Every role has taught me something valuable about technology,
              teamwork, and creating products that matter. I'm excited to bring
              these experiences to my next challenge.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
