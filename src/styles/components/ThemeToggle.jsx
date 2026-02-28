import { useEffect } from "react";
import { useStore } from "../store/store";

export default function ThemeToggle() {
  const theme = useStore((s) => s.theme);
  const toggleTheme = useStore((s) => s.toggleTheme);

  // Apply theme to <html>
  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <button
      data-testid="theme-toggle-button"
      onClick={toggleTheme}
      style={{
        padding: "6px 12px",
        margin: "6px",
        cursor: "pointer"
      }}
    >
      Toggle Theme
    </button>
  );
}