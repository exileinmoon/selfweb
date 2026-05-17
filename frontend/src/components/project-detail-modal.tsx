import type { Project } from "../api/projects";

interface Props {
  project: Project;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="mx-4 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone-200 bg-[#fbf8f3] p-8 shadow-[0_20px_60px_rgba(88,72,53,0.15)] dark:border-stone-700 dark:bg-stone-800/95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">{project.title}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span key={item}
                className="rounded-full border border-[#ead7c5] bg-[#f7efe5] px-3 py-1 text-xs text-[#8b5a3d] dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Body sections */}
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c46b38] dark:text-amber-400">项目背景</h3>
            <p className="mt-2 text-sm leading-7 text-stone-600 dark:text-stone-400">{project.summary}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c46b38] dark:text-amber-400">成果与影响</h3>
            <p className="mt-2 text-sm leading-7 text-stone-600 dark:text-stone-400">{project.outcome}</p>
          </div>

          {project.linkHref && project.linkHref !== "#" && (
            <a href={project.linkHref} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-2xl bg-[#c46b38] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b65f2d] dark:bg-amber-600 dark:hover:bg-amber-500">
              {project.linkLabel} →
            </a>
          )}
        </div>

        {/* Close button */}
        <button onClick={onClose}
          className="mt-8 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-600 transition hover:bg-stone-50 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-400 dark:hover:bg-stone-700">
          关闭
        </button>
      </div>
    </div>
  );
}
