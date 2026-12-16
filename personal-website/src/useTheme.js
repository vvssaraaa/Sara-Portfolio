import { useEffect, useState } from "react";

export default function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "night"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  const toggle = () => {
    const root = document.documentElement;
    root.classList.add("theme-fade");
    setTheme((t) => (t === "night" ? "day" : "night"));
    setTimeout(() => root.classList.remove("theme-fade"), 700);
  };

  return { theme, toggle };
}