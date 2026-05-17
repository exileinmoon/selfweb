import { useCallback, useEffect, useState } from "react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  const handleScroll = useCallback(() => {
    setVisible(window.scrollY > 500);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      type="button"
      aria-label="回到顶部"
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-50 rounded-full border border-stone-200 bg-white/90 p-3 shadow-lg backdrop-blur transition-all duration-300 hover:border-[#d08a5a] hover:bg-[#f5ece2] hover:shadow-xl dark:border-stone-700 dark:bg-stone-800/90 dark:hover:border-amber-600 dark:hover:bg-stone-700 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-stone-600 dark:text-stone-300"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  );
}
