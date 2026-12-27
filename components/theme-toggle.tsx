"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";


// For a reason not known, the theme toggle button does not work
// in development on iOS safari (tested on iPhone 11, iOS 26.26.2). 
// It works fine in production and on other browsers.
export function ThemeToggle() {
  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-9 shrink-0 rounded-full text-muted-foreground cursor-pointer"
      onClick={toggleTheme}
    >
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:block">Switch to light mode</span>
    </Button>
  );
}
