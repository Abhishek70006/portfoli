import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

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
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

const projects = [
  {
    id: 1,
    title: "AI-Powered Analytics Dashboard",
    description:
      "Real-time data visualization with AI-driven insights. Built with React, WebSockets, and D3.js for 100K+ daily users.",
    tags: ["React", "Node.js", "AI/ML", "WebSockets", "PostgreSQL"],
    color: "from-blue-600 to-cyan-500",
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description:
      "Full-stack marketplace with real-time inventory, payment processing, and multi-vendor support. Optimized for 10M+ products.",
    tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Redis"],
    color: "from-purple-600 to-pink-500",
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "3D Product Configurator",
    description:
      "Interactive 3D model viewer with real-time customization. Users can visualize products from every angle before purchase.",
    tags: ["Three.js", "React", "WebGL", "Vite", "TypeScript"],
    color: "from-orange-600 to-red-500",
    link: "#",
    github: "#",
  },
  {
    id: 4,
    title: "Real-time Collaboration Tool",
    description:
      "Figma-like collaboration platform with live cursors, comments, and version history. Supports 1000+ concurrent users.",
    tags: ["React", "Socket.io", "Canvas API", "Node.js", "MongoDB"],
    color: "from-green-600 to-emerald-500",
    link: "#",
    github: "#",
  },
  {
    id: 5,
    title: "Machine Learning Pipeline",
    description:
      "Automated data processing and model training pipeline. Includes monitoring, logging, and automated retraining capabilities.",
    tags: ["Python", "TensorFlow", "FastAPI", "PostgreSQL", "Docker"],
    color: "from-indigo-600 to-blue-500",
    link: "#",
    github: "#",
  },
  {
    id: 6,
    title: "Mobile AR Experience",
    description:
      "Augmented reality app for furniture visualization. Users can place furniture in their homes using their phone camera.",
    tags: ["React Native", "ARKit", "WebAR", "Three.js", "TypeScript"],
    color: "from-cyan-600 to-blue-500",
    link: "#",
    github: "#",
  },
];

interface ProjectCardProps {
  project: (typeof projects)[0];
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -8 }}
      className="group"
    >
      <div className="relative h-full rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-cyan-500 transition-all duration-300">
        {/* Gradient Background */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
        />

        {/* Content */}
        <div className="relative p-8 h-full flex flex-col">
          {/* Project Number */}
          <div className="text-sm font-bold text-slate-400 dark:text-slate-600 mb-4">
            0{project.id}
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r ${project.color} text-white opacity-80 group-hover:opacity-100 transition-opacity`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 5 }}
              className="flex items-center gap-2 text-slate-900 dark:text-cyan-400 font-semibold hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
            >
              View <ExternalLink size={16} />
            </motion.a>
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 5 }}
              className="flex items-center gap-2 text-slate-900 dark:text-cyan-400 font-semibold hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
            >
              Code <Github size={16} />
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      id="projects"
      className="min-h-screen py-20 px-4 md:px-8 dark:bg-slate-900/50 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="mb-20">
            <span className="text-sm font-medium text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">
              Featured Work
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mt-4 text-slate-900 dark:text-white">
              Projects That <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Made an Impact
              </span>
            </h2>
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
          >
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>

          {/* View All CTA */}
          <motion.div variants={itemVariants} className="text-center">
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-lg border-2 border-blue-600 dark:border-cyan-500 text-blue-600 dark:text-cyan-400 font-bold hover:bg-blue-600 hover:text-white dark:hover:bg-cyan-500 dark:hover:text-slate-900 transition-all"
            >
              View All Projects <ArrowRight size={20} />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
