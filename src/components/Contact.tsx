import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Linkedin, Github, Twitter, ArrowRight } from "lucide-react";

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

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "dayalbhi2018@gmail.com",
    href: "mailto:dayalbhi2018@gmail.com",
    color: "text-blue-600 dark:text-cyan-400",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "@abhishekdayal",
    href: "https://linkedin.com/in/abhishekdayal",
    color: "text-blue-700 dark:text-blue-400",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "@abhishekdayal",
    href: "https://github.com/abhishekdayal",
    color: "text-slate-900 dark:text-slate-300",
  },
  {
    icon: Twitter,
    label: "Twitter",
    value: "@abhishekdayal",
    href: "https://twitter.com/abhishekdayal",
    color: "text-cyan-500 dark:text-cyan-400",
  },
];

export function Contact() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      id="contact"
      className="min-h-screen py-20 px-4 md:px-8 dark:bg-slate-900/50 bg-slate-50"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Main CTA */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <span className="text-sm font-medium text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">
              Get in Touch
            </span>
            <h2 className="text-5xl md:text-7xl font-bold mt-4 text-slate-900 dark:text-white">
              Let's Build <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Something Great
              </span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mt-6 max-w-2xl mx-auto">
              Whether you have a project in mind, want to collaborate, or just
              want to chat about web technologies, I'm always happy to hear from
              you.
            </p>
          </motion.div>

          {/* Contact Methods Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid md:grid-cols-2 gap-6 mb-16"
          >
            {contactMethods.map((method) => {
              const Icon = method.icon;
              return (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-cyan-500 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <Icon
                      className={`${method.color} group-hover:scale-110 transition-transform`}
                      size={32}
                    />
                    <ArrowRight className="text-slate-400 group-hover:text-blue-600 dark:group-hover:text-cyan-400 opacity-0 group-hover:opacity-100 transition-all transform -translate-x-2 group-hover:translate-x-0" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {method.label}
                  </h3>
                  <p className={`${method.color} font-semibold`}>
                    {method.value}
                  </p>
                </motion.a>
              );
            })}
          </motion.div>

          {/* Email CTA */}
          <motion.div variants={itemVariants} className="text-center">
            <motion.a
              href="mailto:dayalbhi2018@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all text-lg"
            >
              Send Me an Email
            </motion.a>
          </motion.div>

          {/* Footer Message */}
          <motion.div
            variants={itemVariants}
            className="mt-20 pt-12 border-t border-slate-200 dark:border-slate-700 text-center"
          >
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Ready for your next big project?
            </p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              Let's create something extraordinary together.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
