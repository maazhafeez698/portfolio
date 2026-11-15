"use client";

import { useEffect } from "react";

const activeIcon = "/favicon-color.png";
const inactiveIcon = "/favicon-gray.png";

export function TabIcon() {
  useEffect(() => {
    const icons = document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]');
    if (!icons.length) return;

    const updateIcon = () => {
      const href = document.visibilityState === "visible" ? activeIcon : inactiveIcon;
      icons.forEach((icon) => {
        icon.href = href;
      });
    };

    updateIcon();
    document.addEventListener("visibilitychange", updateIcon);
    return () => {
      document.removeEventListener("visibilitychange", updateIcon);
      icons.forEach((icon) => {
        icon.href = inactiveIcon;
      });
    };
  }, []);

  return null;
}
