import { useCallback, useEffect, useState } from "react";
import { siteConfigApi, type SiteConfig } from "../api/site-config";
import { HeroEditorModal } from "./hero-editor-modal";

interface Props {
  isAdmin: boolean;
}

const defaultHighlights = [
  "围绕个人品牌、作品沉淀和技术影响力设计",
  "支持展示、项目、日志、留言和站内 AI 咨询",
  "后端 NestJS + PostgreSQL，前端 React + Vite",
];

export function ShowcaseEditor({ isAdmin }: Props) {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);

  const fetchConfig = useCallback(async () => {
    try {
      const data = await siteConfigApi.get();
      setConfig(data);
    } catch {
      // use defaults
    }
  }, []);

  useEffect(() => {
    fetchConfig();
  }, [fetchConfig]);

  async function handleSave(data: Partial<SiteConfig>) {
    try {
      const updated = await siteConfigApi.update(data);
      setConfig(updated);
    } catch {
      alert("保存失败");
    } finally {
      setEditorOpen(false);
    }
  }

  const heroBadge = config?.heroBadge || "展示你是谁，也展示你如何思考与输出";
  const heroTitle = config?.heroTitle || "用作品和技术沉淀，建立你的个人品牌";
  const heroDescription = config?.heroDescription || "一个聚焦个人品牌、项目案例和技术沉淀的展示站点。";
  const primaryLabel = config?.primaryActionLabel || "查看项目";
  const primaryHref = config?.primaryActionHref || "#projects";
  const secondaryLabel = config?.secondaryActionLabel || "体验站内 AI";
  const secondaryHref = config?.secondaryActionHref || "#assistant";
  const highlights = config?.heroHighlights?.length ? config.heroHighlights : defaultHighlights;

  return (
    <section className="group relative pb-12 pt-16">
      {isAdmin && (
        <div className="absolute right-0 top-8 z-10 opacity-0 transition group-hover:opacity-100">
          <button onClick={() => setEditorOpen(true)}
            className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-medium text-amber-700 transition hover:bg-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:hover:bg-amber-500/20">
            编辑首页
          </button>
        </div>
      )}

      <div className="animate-fade-in max-w-4xl">
        <span className="inline-flex rounded-full border border-[#e4c3a6] bg-[#f6e8d8] px-4 py-2 text-sm text-[#a45b2e] dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400">
          {heroBadge}
        </span>
        <h2 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight text-stone-900 md:text-6xl text-balance dark:text-stone-100">
          {heroTitle}
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-8 text-stone-600 md:text-lg dark:text-stone-400">
          {heroDescription}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={primaryHref}
            className="rounded-full bg-[#c46b38] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#b65f2d] active:scale-95 dark:bg-amber-600 dark:hover:bg-amber-500">
            {primaryLabel}
          </a>
          <a href={secondaryHref}
            className="rounded-full border border-stone-200 bg-white/80 px-6 py-3 text-sm font-semibold text-stone-800 transition hover:border-[#d08a5a] hover:bg-[#f8ede0] dark:border-stone-600 dark:bg-stone-800/80 dark:text-stone-200 dark:hover:border-amber-500 dark:hover:bg-stone-700">
            {secondaryLabel}
          </a>
        </div>
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {highlights.map((item, index) => (
            <div key={index}
              className="rounded-2xl border border-stone-200 bg-white/75 px-4 py-4 text-sm text-stone-700 shadow-[0_12px_30px_rgba(88,72,53,0.06)] dark:border-stone-700 dark:bg-stone-800/60 dark:text-stone-300">
              {item}
            </div>
          ))}
        </div>
      </div>

      {editorOpen && (
        <HeroEditorModal config={config} onClose={() => setEditorOpen(false)} onSaved={handleSave} />
      )}
    </section>
  );
}
