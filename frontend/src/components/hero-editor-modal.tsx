import { useState, type FormEvent, useEffect } from "react";
import { type SiteConfig } from "../api/site-config";

interface Props {
  config: SiteConfig | null;
  onClose: () => void;
  onSaved: (data: Partial<SiteConfig>) => void;
}

const baseInputClass =
  "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-[#d08a5a] dark:border-stone-600 dark:bg-stone-900/60 dark:text-stone-200 dark:placeholder:text-stone-500 dark:focus:border-amber-500";

export function HeroEditorModal({ config, onClose, onSaved }: Props) {
  const [heroBadge, setHeroBadge] = useState(config?.heroBadge ?? "");
  const [heroTitle, setHeroTitle] = useState(config?.heroTitle ?? "");
  const [heroDescription, setHeroDescription] = useState(config?.heroDescription ?? "");
  const [primaryActionLabel, setPrimaryActionLabel] = useState(config?.primaryActionLabel ?? "");
  const [primaryActionHref, setPrimaryActionHref] = useState(config?.primaryActionHref ?? "");
  const [secondaryActionLabel, setSecondaryActionLabel] = useState(config?.secondaryActionLabel ?? "");
  const [secondaryActionHref, setSecondaryActionHref] = useState(config?.secondaryActionHref ?? "");
  const [highlightsInput, setHighlightsInput] = useState(config?.heroHighlights?.join("\n") ?? "");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (config) {
      setHeroBadge(config.heroBadge);
      setHeroTitle(config.heroTitle);
      setHeroDescription(config.heroDescription);
      setPrimaryActionLabel(config.primaryActionLabel);
      setPrimaryActionHref(config.primaryActionHref);
      setSecondaryActionLabel(config.secondaryActionLabel);
      setSecondaryActionHref(config.secondaryActionHref);
      setHighlightsInput(config.heroHighlights.join("\n"));
    }
  }, [config]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!heroTitle.trim()) return;
    setSubmitting(true);
    const highlights = highlightsInput
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    onSaved({
      heroBadge: heroBadge.trim(),
      heroTitle: heroTitle.trim(),
      heroDescription: heroDescription.trim(),
      primaryActionLabel: primaryActionLabel.trim(),
      primaryActionHref: primaryActionHref.trim(),
      secondaryActionLabel: secondaryActionLabel.trim(),
      secondaryActionHref: secondaryActionHref.trim(),
      heroHighlights: highlights,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="mx-4 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-stone-200 bg-[#fbf8f3] p-6 shadow-[0_20px_60px_rgba(88,72,53,0.15)] dark:border-stone-700 dark:bg-stone-800/95"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="mb-6 text-xl font-semibold text-stone-900 dark:text-stone-100">编辑首页内容</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">顶部标签</label>
            <input className={baseInputClass} value={heroBadge} onChange={(e) => setHeroBadge(e.target.value)} placeholder="如：全栈开发工程师" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">主标题 *</label>
            <input className={baseInputClass} value={heroTitle} onChange={(e) => setHeroTitle(e.target.value)} required />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">描述文本</label>
            <textarea className={baseInputClass} rows={3} value={heroDescription} onChange={(e) => setHeroDescription(e.target.value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">按钮一文字</label>
              <input className={baseInputClass} value={primaryActionLabel} onChange={(e) => setPrimaryActionLabel(e.target.value)} />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">按钮一链接</label>
              <input className={baseInputClass} value={primaryActionHref} onChange={(e) => setPrimaryActionHref(e.target.value)} placeholder="#projects" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">按钮二文字</label>
              <input className={baseInputClass} value={secondaryActionLabel} onChange={(e) => setSecondaryActionLabel(e.target.value)} />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">按钮二链接</label>
              <input className={baseInputClass} value={secondaryActionHref} onChange={(e) => setSecondaryActionHref(e.target.value)} placeholder="#assistant" />
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">亮点列表（每行一条）</label>
            <textarea className={baseInputClass} rows={4} value={highlightsInput} onChange={(e) => setHighlightsInput(e.target.value)} />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-600 transition hover:bg-stone-50 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-400 dark:hover:bg-stone-700">
              取消
            </button>
            <button type="submit" disabled={submitting}
              className="flex-1 rounded-2xl bg-[#c46b38] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#b65f2d] disabled:opacity-50 dark:bg-amber-600 dark:hover:bg-amber-500">
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
