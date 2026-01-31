import { ThemeProvider } from "@/contexts/ThemeContext";
import { useLenisScroll } from "@/hooks/useLenisScroll";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";

function AppContent() {
  useLenisScroll();

  return (
    <div className="bg-white dark:bg-slate-950 text-slate-900 dark:text-white">
      <ThemeToggle />

      {/* Main Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />

      {/* Footer */}
      <footer className="py-8 px-4 text-center border-t border-slate-200 dark:border-slate-800">
        <p className="text-slate-600 dark:text-slate-400">
          © 2026 Abhishek Dayal. Crafted with React, Three.js, and Framer
          Motion.
        </p>
      </footer>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
