import { useState, type FormEvent } from "react";
import { skillsApi, type Skill } from "../api/skills";

interface Props {
  skill: Skill | null;
  onClose: () => void;
  onSaved: () => void;
}

const baseInputClass =
  "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-[#d08a5a] dark:border-stone-600 dark:bg-stone-900/60 dark:text-stone-200 dark:placeholder:text-stone-500 dark:focus:border-amber-500";

const categories = ["前端", "后端", "运维", "AI"];

export function SkillEditorModal({ skill, onClose, onSaved }: Props) {
  const [name, setName] = useState(skill?.name ?? "");
  const [category, setCategory] = useState(skill?.category ?? "前端");
  const [description, setDescription] = useState(skill?.description ?? "");
  const [sortOrder, setSortOrder] = useState(skill?.sortOrder?.toString() ?? "0");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !description.trim()) return;
    setSubmitting(true);
    try {
      if (skill) {
        await skillsApi.update(skill.id, { name: name.trim(), category, description: description.trim(), sortOrder: parseInt(sortOrder) || 0 });
      } else {
        await skillsApi.create({ name: name.trim(), category, description: description.trim(), sortOrder: parseInt(sortOrder) || 0 });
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
        className="mx-4 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-stone-200 bg-[#fbf8f3] p-6 shadow-[0_20px_60px_rgba(88,72,53,0.15)] dark:border-stone-700 dark:bg-stone-800/95"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="mb-6 text-xl font-semibold text-stone-900 dark:text-stone-100">
          {skill ? "编辑技能" : "添加技能"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">技术名称 *</label>
            <input className={baseInputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="如：TypeScript" required />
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
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">排序</label>
              <input className={baseInputClass} type="number" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">描述 *</label>
            <textarea className={baseInputClass} rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="描述你对这项技术的掌握程度和实践经验" required />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-600 transition hover:bg-stone-50 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-400 dark:hover:bg-stone-700">
              取消
            </button>
            <button type="submit" disabled={submitting}
              className="flex-1 rounded-2xl bg-[#c46b38] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#b65f2d] disabled:opacity-50 dark:bg-amber-600 dark:hover:bg-amber-500">
              {submitting ? "保存中..." : skill ? "更新" : "添加"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
