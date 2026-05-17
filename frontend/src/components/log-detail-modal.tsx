import type { LogEntry } from "../api/logs";

interface Props {
  log: LogEntry;
  onClose: () => void;
}

export function LogDetailModal({ log, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="mx-4 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone-200 bg-[#fbf8f3] p-8 shadow-[0_20px_60px_rgba(88,72,53,0.15)] dark:border-stone-700 dark:bg-stone-800/95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 text-sm text-stone-500 dark:text-stone-400">
            <span className="rounded-full border border-stone-200 bg-[#f8f3eb] px-3 py-1 text-xs dark:border-stone-600 dark:bg-stone-700/50 dark:text-stone-300">
              {log.category}
            </span>
            <time>{new Date(log.date).toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" })}</time>
          </div>
          <h2 className="mt-4 text-2xl font-semibold text-stone-900 dark:text-stone-100">{log.title}</h2>
        </div>

        {/* Summary */}
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c46b38] dark:text-amber-400">摘要</h3>
            <p className="mt-2 text-sm leading-7 text-stone-600 dark:text-stone-400">{log.summary}</p>
          </div>

          {log.tags.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c46b38] dark:text-amber-400">标签</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {log.tags.map((tag) => (
                  <span key={tag}
                    className="rounded-full border border-stone-200 bg-[#f8f3eb] px-3 py-1 text-xs text-stone-600 dark:border-stone-600 dark:bg-stone-700/50 dark:text-stone-300">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <button onClick={onClose}
          className="mt-8 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-600 transition hover:bg-stone-50 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-400 dark:hover:bg-stone-700">
          关闭
        </button>
      </div>
    </div>
  );
}
