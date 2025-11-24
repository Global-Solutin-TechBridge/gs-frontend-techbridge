import { useTheme } from "../context/themeContext";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button onClick={toggle} className="px-2 py-1 border rounded bg-white bg-opacity-10">
      {theme === "dark" ? "🌙" : "☀️"}
    </button>
  );
}
