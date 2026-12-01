"use client";

import React, { createContext, useState, useEffect } from "react";

const ThemeContext = createContext();

const readDocumentTheme = () =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

const applyTheme = (theme) => {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
};

export const ThemeProvider = ({ children }) => {
  // The inline head script has already applied the correct theme before paint.
  // Start with the server value, then sync state without a hydration mismatch.
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const initial = readDocumentTheme();
    setTheme(initial);
    document.documentElement.style.colorScheme = initial;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event) => {
      // A stored value is an explicit override; otherwise keep following the OS.
      if (localStorage.getItem("theme")) return;
      const next = event.matches ? "dark" : "light";
      applyTheme(next);
      setTheme(next);
    };

    media.addEventListener?.("change", onSystemChange);
    return () => media.removeEventListener?.("change", onSystemChange);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable in private browsing; the session still works.
    }
    setTheme(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
