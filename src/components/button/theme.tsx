'use client';

import { MdOutlineDarkMode, MdOutlineLightMode } from 'react-icons/md';

export default function ThemeButton() {
  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className="hover:bg-light/15 active:bg-light/15 outline-light/60 relative size-10 rounded-full transition-colors duration-300 focus-visible:outline-2 lg:size-11"
    >
      <MdOutlineLightMode
        aria-hidden
        className="absolute inset-0 m-auto size-6.5 scale-50 rotate-90 opacity-0 transition duration-500 lg:size-7 dark:scale-100 dark:rotate-0 dark:opacity-100"
      />
      <MdOutlineDarkMode
        aria-hidden
        className="absolute inset-0 m-auto size-6.5 transition duration-500 lg:size-7 dark:scale-50 dark:-rotate-90 dark:opacity-0"
      />
    </button>
  );
}

function toggleTheme() {
  document.documentElement.classList.toggle('dark');
}
