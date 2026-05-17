import { useState, type FormEvent, type KeyboardEvent } from "react";
import { projectsApi, type Project } from "../api/projects";

interface Props {
  project: Project | null;
  onClose: () => void;
  onSaved: () => void;
}

const baseInputClass =
  "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-[#d08a5a] dark:border-stone-600 dark:bg-stone-900/60 dark:text-stone-200 dark:placeholder:text-stone-500 dark:focus:border-amber-500";

export function ProjectEditorModal({ project, onClose, onSaved }: Props) {
  const [title, setTitle] = useState(project?.title ?? "");
  const [summary, setSummary] = useState(project?.summary ?? "");
  const [stack, setStack] = useState<string[]>(project?.stack ?? []);
  const [tagInput, setTagInput] = useState("");
  const [outcome, setOutcome] = useState(project?.outcome ?? "");
  const [linkLabel, setLinkLabel] = useState(project?.linkLabel ?? "查看详情");
  const [linkHref, setLinkHref] = useState(project?.linkHref ?? "#");
  const [submitting, setSubmitting] = useState(false);

  function addTag(tag: string) {
    const trimmed = tag.trim();
    if (trimmed && !stack.includes(trimmed)) {
      setStack([...stack, trimmed]);
    }
    setTagInput("");
  }

  function removeTag(index: number) {
    setStack(stack.filter((_, i) => i !== index));
  }

  function handleTagKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag(tagInput);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    setSubmitting(true);
    try {
      if (project) {
        await projectsApi.update(project.id, { title: title.trim(), summary: summary.trim(), stack, outcome: outcome.trim(), linkLabel: linkLabel.trim(), linkHref: linkHref.trim() });
      } else {
        await projectsApi.create({ title: title.trim(), summary: summary.trim(), stack, outcome: outcome.trim(), linkLabel: linkLabel.trim(), linkHref: linkHref.trim() });
      }
      onSaved();
      onClose();
    } catch {
      alert("保存失败");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="mx-4 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-stone-200 bg-[#fbf8f3] p-6 shadow-[0_20px_60px_rgba(88,72,53,0.15)] dark:border-stone-700 dark:bg-stone-800/95"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="mb-6 text-xl font-semibold text-stone-900 dark:text-stone-100">
          {project ? "编辑项目" : "添加项目"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">项目名称 *</label>
            <input className={baseInputClass} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="如：个人品牌官网" required />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">项目简介 *</label>
            <textarea className={baseInputClass} rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="简要描述项目背景和目标" required />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">技术栈</label>
            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-stone-200 bg-white px-3 py-2 dark:border-stone-600 dark:bg-stone-900/60">
              {stack.map((tag, i) => (
                <span key={`${tag}-${i}`}
                  className="inline-flex items-center gap-1 rounded-full border border-[#ead7c5] bg-[#f7efe5] px-2.5 py-1 text-xs text-[#8b5a3d] dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400">
                  {tag}
                  <button type="button" onClick={() => removeTag(i)}
                    className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full text-stone-400 transition hover:bg-red-200 hover:text-red-500 dark:hover:bg-red-900/30 dark:hover:text-red-400">
                    ×
                  </button>
                </span>
              ))}
              <input
                className="min-w-[120px] flex-1 bg-transparent px-1 py-1 text-sm text-stone-800 outline-none placeholder:text-stone-400 dark:text-stone-200 dark:placeholder:text-stone-500"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                onBlur={() => { if (tagInput.trim()) addTag(tagInput); }}
                placeholder={stack.length === 0 ? "输入标签，按 Enter 添加" : "继续添加..."}
              />
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">项目成果</label>
            <textarea className={baseInputClass} rows={2} value={outcome} onChange={(e) => setOutcome(e.target.value)} placeholder="量化成果，如：页面加载速度提升 3 倍" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">链接文字</label>
              <input className={baseInputClass} value={linkLabel} onChange={(e) => setLinkLabel(e.target.value)} placeholder="查看详情" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">链接地址</label>
              <input className={baseInputClass} value={linkHref} onChange={(e) => setLinkHref(e.target.value)} placeholder="#projects" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-600 transition hover:bg-stone-50 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-400 dark:hover:bg-stone-700">
              取消
            </button>
            <button type="submit" disabled={submitting}
              className="flex-1 rounded-2xl bg-[#c46b38] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#b65f2d] disabled:opacity-50 dark:bg-amber-600 dark:hover:bg-amber-500">
              {submitting ? "保存中..." : project ? "更新" : "添加"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
