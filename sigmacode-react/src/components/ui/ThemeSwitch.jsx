import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export function ThemeSwitch({ theme, onToggle }) {
  return (
    <button
      type="button"
      className="theme-switch"
      onClick={onToggle}
      aria-label="Ganti tema"
      title={theme === "dark" ? "Beralih ke Light Mode" : "Beralih ke Dark Mode"}
    >
      <span className={theme === "light" ? "switch-item active" : "switch-item"}>
        {theme === "light" && (
          <motion.span
            layoutId="themeThumb"
            className="switch-thumb"
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
        <span className="switch-fg">
          <Sun size={13} strokeWidth={1.75} />
        </span>
      </span>
      <span className={theme === "dark" ? "switch-item active" : "switch-item"}>
        {theme === "dark" && (
          <motion.span
            layoutId="themeThumb"
            className="switch-thumb"
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
        <span className="switch-fg">
          <Moon size={13} strokeWidth={1.75} />
        </span>
      </span>
    </button>
  );
}
