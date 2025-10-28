"use client"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "./ThemeProvider"

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  const isDark = (() => {
    if (theme === "system" && typeof window !== "undefined") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
    }
    return theme === "dark"
  })()

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <div className="relative inline-block text-left">
      <button
        type="button"
        aria-label="Toggle theme"
        onClick={toggleTheme}
        className="relative flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-700 shadow-sm transition-all hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
        title={`Switch to ${isDark ? "light" : "dark"} mode`}
      >
        <Sun
          className={`h-[1.2rem] w-[1.2rem] transform transition-all duration-300 ${isDark ? "-rotate-90 scale-0" : "rotate-0 scale-100"}`}
        />
        <Moon
          className={`absolute h-[1.2rem] w-[1.2rem] transform transition-all duration-300 ${isDark ? "rotate-0 scale-100" : "rotate-90 scale-0"}`}
        />
      </button>
    </div>
  )
}
