"use client";

import { useEffect } from "react";

const activeIcon = "/favicon-color.png";

export function TabIcon() {
  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!icon) return;

    const defaultIcon = icon.href;
    const updateIcon = () => {
      icon.href = document.visibilityState === "visible" ? activeIcon : defaultIcon;
    };

    updateIcon();
    document.addEventListener("visibilitychange", updateIcon);
    return () => {
      document.removeEventListener("visibilitychange", updateIcon);
      icon.href = defaultIcon;
    };
  }, []);

  return null;
}
