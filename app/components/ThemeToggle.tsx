"use client";

import Icon from "./Icon";

export default function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Sem armazenamento disponível, a escolha vale só para esta visita.
    }
  }

  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="grid size-11 cursor-pointer place-items-center rounded-lg transition-colors hover:bg-soft">
      <Icon name="sun" className="size-5 dark:hidden" />
      <Icon name="moon" className="hidden size-5 dark:block" />
    </button>
  );
}
