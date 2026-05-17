import { useCallback, useEffect, useState } from "react";

export function ActiveNav({ links }: { links: { label: string; href: string }[] }) {
  const [activeId, setActiveId] = useState("");

  const handleScroll = useCallback(() => {
    const sections = links
      .map((link) => {
        const id = link.href.replace("#", "");
        const el = document.getElementById(id);
        return { id, el };
      })
      .filter((item) => item.el !== null);

    for (let i = sections.length - 1; i >= 0; i--) {
      const { id, el } = sections[i];
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 150) {
          setActiveId(id);
          return;
        }
      }
    }
    setActiveId("");
  }, [links]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <nav className="flex flex-wrap gap-2 text-sm text-stone-600 dark:text-stone-400">
      {links.map((link) => {
        const id = link.href.replace("#", "");
        const isActive = activeId === id;
        return (
          <a
            key={link.href}
            href={link.href}
            className={`rounded-full border px-4 py-2 transition ${
              isActive
                ? "border-[#d08a5a] bg-[#f5ece2] text-stone-900 dark:border-amber-500 dark:bg-amber-500/10 dark:text-amber-400"
                : "border-stone-200 bg-white/70 hover:border-[#d08a5a] hover:bg-[#f5ece2] hover:text-stone-900 dark:border-stone-700 dark:bg-stone-800/70 dark:hover:border-amber-600 dark:hover:bg-stone-700 dark:hover:text-stone-100"
            }`}
          >
            {link.label}
          </a>
        );
      })}
    </nav>
  );
}
