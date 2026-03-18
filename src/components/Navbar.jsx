"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dark, setDark] = useState(() => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("theme") === "dark";
  }
  return false;
});
  useEffect(() => {
  if (dark) {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
}, [dark]);

  return (
    <nav
      className="
      sticky top-0 z-50
      bg-white/70 dark:bg-gray-900/70
      backdrop-blur-lg
      px-6 py-4
      flex justify-between items-center
      "
    >
      <h1 className="font-bold text-lg text-gray-900 dark:text-white">
        NextGen
      </h1>

      <div className="hidden md:flex items-center gap-6 text-gray-900 dark:text-white">
        <span className="cursor-pointer">Trang chủ</span>
        <span className="cursor-pointer">Tính năng</span>

        <button onClick={() => setDark(!dark)}>
          {dark ? "☀️" : "🌙"}
        </button>
      </div>

      <button
        className="md:hidden text-gray-900 dark:text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white dark:bg-gray-900 p-4 flex flex-col gap-4 md:hidden text-gray-900 dark:text-white">
          <span>Trang chủ</span>
          <span>Tính năng</span>

          <button onClick={() => setDark(!dark)}>
            {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      )}
    </nav>
  );
}