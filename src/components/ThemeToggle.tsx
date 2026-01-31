import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import clsx from "clsx";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  const base =
    "fixed top-8 right-8 z-50 p-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";

  // Use explicit, contrasting styles for light mode so the button remains visible
  const lightStyles =
    "bg-slate-100/80 border border-slate-200 text-slate-900 hover:border-slate-300 shadow-sm";

  // Styles optimized for dark mode
  const darkStyles =
    "bg-white/10 backdrop-blur-md border border-white/20 text-cyan-400 hover:border-white/40";

  const className = clsx(base, isLight ? lightStyles : darkStyles);

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className={className}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={!isLight}
      title={isLight ? "Switch to dark theme" : "Switch to light theme"}
    >
      {/* Show icon for the target theme: moon when light (switch to dark), sun when dark (switch to light) */}
      {isLight ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
    </motion.button>
  );
}
