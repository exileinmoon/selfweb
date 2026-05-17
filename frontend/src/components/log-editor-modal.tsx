import { useState, type FormEvent, type KeyboardEvent } from "react";
import { logsApi, type LogEntry } from "../api/logs";

interface Props {
  log: LogEntry | null;
  onClose: () => void;
  onSaved: () => void;
}

const baseInputClass =
  "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-[#d08a5a] dark:border-stone-600 dark:bg-stone-900/60 dark:text-stone-200 dark:placeholder:text-stone-500 dark:focus:border-amber-500";

const categories = ["产品思考", "经验复盘", "工程实践", "踩坑记录", "架构设计", "技术思考", "工具分享"];

function toDateValue(iso: string | undefined) {
  if (!iso) return "";
  try {
    return new Date(iso).toISOString().slice(0, 10);
  } catch {
    return "";
  }
}

export function LogEditorModal({ log, onClose, onSaved }: Props) {
  const [title, setTitle] = useState(log?.title ?? "");
  const [category, setCategory] = useState(log?.category ?? "工程实践");
  const [date, setDate] = useState(toDateValue(log?.date));
  const [summary, setSummary] = useState(log?.summary ?? "");
  const [tags, setTags] = useState<string[]>(log?.tags ?? []);
  const [tagInput, setTagInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function addTag(tag: string) {
    const trimmed = tag.trim().replace(/^#/, "");
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
    }
    setTagInput("");
  }

  function removeTag(index: number) {
    setTags(tags.filter((_, i) => i !== index));
  }

  function handleTagKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag(tagInput);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !date) return;
    setSubmitting(true);
    try {
      if (log) {
        await logsApi.update(log.id, { title: title.trim(), category, date: new Date(date).toISOString() as any, summary: summary.trim(), tags });
      } else {
        await logsApi.create({ title: title.trim(), category, date: new Date(date).toISOString() as any, summary: summary.trim(), tags });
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
          {log ? "编辑日志" : "添加日志"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">标题 *</label>
            <input className={baseInputClass} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="如：为什么个人网站要先做信息架构" required />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">分类</label>
              <select className={baseInputClass} value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">日期 *</label>
              <input className={baseInputClass} type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">摘要 *</label>
            <textarea className={baseInputClass} rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="用一两句话概括这篇文章的核心内容" required />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">标签</label>
            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-stone-200 bg-white px-3 py-2 dark:border-stone-600 dark:bg-stone-900/60">
              {tags.map((tag, i) => (
                <span key={`${tag}-${i}`}
                  className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-[#f8f3eb] px-2.5 py-1 text-xs text-stone-600 dark:border-stone-600 dark:bg-stone-700/50 dark:text-stone-300">
                  #{tag}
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
                placeholder={tags.length === 0 ? "输入标签，按 Enter 添加" : "继续添加..."}
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-600 transition hover:bg-stone-50 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-400 dark:hover:bg-stone-700">
              取消
            </button>
            <button type="submit" disabled={submitting}
              className="flex-1 rounded-2xl bg-[#c46b38] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#b65f2d] disabled:opacity-50 dark:bg-amber-600 dark:hover:bg-amber-500">
              {submitting ? "保存中..." : log ? "更新" : "添加"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
