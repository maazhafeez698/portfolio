export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* storage can be unavailable (private mode); the theme still switches */
  }
  window.dispatchEvent(new Event("theme-change"));
}
