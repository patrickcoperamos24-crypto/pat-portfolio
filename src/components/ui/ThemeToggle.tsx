"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage blocked: theme still changes for this visit */
    }
  };

  return (
    <button className="icon-btn" onClick={toggle} aria-label="Switch between light and dark mode">
      <span className="icon-moon">☾</span>
      <span className="icon-sun">☀</span>
    </button>
  );
}
