import { Moon, Sun } from "lucide-react";
import useTheme from "./useTheme.js";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isNight = theme === "night";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isNight ? "Switch to day mode" : "Switch to night mode"}
      className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background/80 text-foreground transition-colors hover:border-primary hover:bg-accent"
    >
      {isNight ? <Sun className="h-4 w-4 text-primary" aria-hidden="true" /> : <Moon className="h-4 w-4 text-primary" aria-hidden="true" />}
    </button>
  );
}