import { useState, type FormEvent } from "react";
import { workExperienceApi, type WorkExperience } from "../api/work-experience";

interface Props {
  experience: WorkExperience | null;
  onClose: () => void;
  onSaved: () => void;
}

const baseInputClass =
  "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-[#d08a5a] dark:border-stone-600 dark:bg-stone-900/60 dark:text-stone-200 dark:placeholder:text-stone-500 dark:focus:border-amber-500";

export function WorkExperienceEditorModal({ experience, onClose, onSaved }: Props) {
  const [companyName, setCompanyName] = useState(experience?.companyName ?? "");
  const [position, setPosition] = useState(experience?.position ?? "");
  const [contentInput, setContentInput] = useState(experience?.content?.join("\n") ?? "");
  const [startYear, setStartYear] = useState(experience?.startYear?.toString() ?? "");
  const [endYear, setEndYear] = useState(experience?.endYear?.toString() ?? "");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!companyName.trim() || !position.trim()) return;
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("companyName", companyName.trim());
      fd.append("position", position.trim());
      fd.append("startYear", startYear);
      fd.append("endYear", endYear);
      const lines = contentInput
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      lines.forEach((c) => fd.append("content[]", c));
      if (logoFile) fd.append("companyLogo", logoFile);

      if (experience) {
        await workExperienceApi.update(experience.id, fd);
      } else {
        await workExperienceApi.create(fd);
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
          {experience ? "编辑工作经历" : "添加工作经历"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">公司 Logo</label>
            <div className="flex items-center gap-4">
              {(preview || experience?.companyLogo) && (
                <img src={preview ?? `/uploads/${experience?.companyLogo}`} alt="公司 Logo"
                  className="h-12 w-12 rounded-xl object-cover border border-stone-200 dark:border-stone-600" />
              )}
              <input type="file" accept="image/*" onChange={handleLogoChange}
                className="text-sm text-stone-600 file:mr-4 file:rounded-full file:border-0 file:bg-[#f5ece2] file:px-4 file:py-2 file:text-sm file:font-medium file:text-[#8b5a3d] hover:file:bg-[#e8d5c0] dark:text-stone-400 dark:file:bg-amber-500/10 dark:file:text-amber-400" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">公司名称 *</label>
              <input className={baseInputClass} value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="如：字节跳动" required />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">职位 *</label>
              <input className={baseInputClass} value={position} onChange={(e) => setPosition(e.target.value)} placeholder="如：高级前端工程师" required />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">开始年份</label>
              <input className={baseInputClass} type="number" value={startYear} onChange={(e) => setStartYear(e.target.value)} placeholder="2020" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">结束年份</label>
              <input className={baseInputClass} type="number" value={endYear} onChange={(e) => setEndYear(e.target.value)} placeholder="2024" />
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">工作内容（每行一条）</label>
            <textarea className={baseInputClass} rows={4} value={contentInput} onChange={(e) => setContentInput(e.target.value)}
              placeholder={"负责核心模块架构设计\n推动技术栈升级\n带领 5 人团队..."} />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-600 transition hover:bg-stone-50 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-400 dark:hover:bg-stone-700">
              取消
            </button>
            <button type="submit" disabled={submitting}
              className="flex-1 rounded-2xl bg-[#c46b38] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#b65f2d] disabled:opacity-50 dark:bg-amber-600 dark:hover:bg-amber-500">
              {submitting ? "保存中..." : experience ? "更新" : "添加"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
