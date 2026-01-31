import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code2, Zap, Palette, Database, GitBranch, Cloud } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

const skillCategories = [
  {
    icon: Code2,
    title: "Frontend",
    skills: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
    ],
    description: "Creating stunning user interfaces and interactions",
  },
  {
    icon: Zap,
    title: "Backend",
    skills: ["Node.js", "Express", "GraphQL", "REST APIs", "PostgreSQL"],
    description: "Building scalable and efficient server solutions",
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Firebase", "Redis", "Prisma"],
    description: "Managing data with optimized queries and schemas",
  },
  {
    icon: Palette,
    title: "Design",
    skills: [
      "Figma",
      "UI/UX Design",
      "Animation",
      "Accessibility",
      "Responsive",
    ],
    description: "Designing experiences that users love",
  },
  {
    icon: Cloud,
    title: "DevOps",
    skills: ["Docker", "AWS", "Vercel", "CI/CD", "Git"],
    description: "Deploying and maintaining production applications",
  },
  {
    icon: GitBranch,
    title: "Tools",
    skills: ["Vite", "Webpack", "ESLint", "Vitest", "Git"],
    description: "Leveraging modern development tools",
  },
];

interface SkillCardProps {
  icon: React.ComponentType<any>;
  title: string;
  skills: string[];
  description: string;
}

function SkillCard({ icon: Icon, title, skills, description }: SkillCardProps) {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      <div className="h-full p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-cyan-500 transition-all duration-300">
        {/* Animated Border Gradient */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600/0 to-cyan-500/0 group-hover:from-blue-600/10 group-hover:to-cyan-500/10 transition-all duration-300" />

        <div className="relative">
          {/* Icon */}
          <div className="mb-6 inline-block p-3 rounded-lg bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
            <Icon size={28} className="" />
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            {title}
          </h3>

          {/* Description */}
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            {description}
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <motion.span
                key={i}
                whileHover={{ scale: 1.05 }}
                className="px-3 py-1 text-sm rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 font-medium border border-transparent hover:border-blue-500 dark:hover:border-cyan-500 transition-all cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Skills() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      id="skills"
      className="min-h-screen py-20 px-4 md:px-8 dark:bg-slate-950 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-20">
            <span className="text-sm font-medium text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">
              Skills & Expertise
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mt-4 text-slate-900 dark:text-white">
              What I Can Do
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mt-6 max-w-2xl">
              A diverse skillset spanning frontend, backend, design, and DevOps.
              Constantly learning and adapting to new technologies.
            </p>
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {skillCategories.map((category, idx) => (
              <SkillCard
                key={idx}
                icon={category.icon}
                title={category.title}
                skills={category.skills}
                description={category.description}
              />
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            variants={itemVariants}
            className="mt-20 p-8 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-600 dark:to-cyan-600 text-white text-center"
          >
            <h3 className="text-3xl font-bold mb-4">
              Interested in learning more?
            </h3>
            <p className="mb-6 text-lg opacity-90">
              Check out my projects to see these skills in action.
            </p>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-3 rounded-lg bg-white text-blue-600 dark:text-cyan-600 font-bold hover:bg-slate-100 transition-colors"
            >
              View Projects
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
