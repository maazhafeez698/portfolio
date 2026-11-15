"use client";
import { useSyncExternalStore } from "react";
import { labels } from "@/content/labels";
import { toggleTheme } from "@/lib/theme";

const subscribeToTheme = (onChange: () => void) => {
  window.addEventListener("theme-change", onChange);
  return () => window.removeEventListener("theme-change", onChange);
};

const getTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const getServerTheme = () => "dark";

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, getServerTheme);
  const switchToLight = theme === "dark";
  const label = switchToLight ? labels.theme.toLight : labels.theme.toDark;

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      role="switch"
      aria-checked={theme === "light"}
      aria-label={label}
      title={label}
    >
      <span className="theme-toggle-thumb" aria-hidden="true">
        {switchToLight ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
          </svg>
        )}
      </span>
    </button>
  );
}
