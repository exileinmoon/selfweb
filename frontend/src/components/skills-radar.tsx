import { useCallback, useEffect, useState } from "react";
import { skillsApi, type Skill } from "../api/skills";
import { SkillEditorModal } from "./skill-editor-modal";

interface Props {
  isAdmin: boolean;
}

const categories = ["前端", "后端", "运维", "AI"];

const catColors: Record<string, { bg: string; ring: string; text: string; dot: string }> = {
  "前端": {
    bg: "from-amber-100/80 to-orange-100/80 dark:from-amber-500/15 dark:to-orange-500/15",
    ring: "ring-amber-300/60 dark:ring-amber-500/30",
    text: "text-amber-800 dark:text-amber-200",
    dot: "bg-amber-400 dark:bg-amber-500",
  },
  "后端": {
    bg: "from-emerald-100/80 to-teal-100/80 dark:from-emerald-500/15 dark:to-teal-500/15",
    ring: "ring-emerald-300/60 dark:ring-emerald-500/30",
    text: "text-emerald-800 dark:text-emerald-200",
    dot: "bg-emerald-400 dark:bg-emerald-500",
  },
  "运维": {
    bg: "from-sky-100/80 to-blue-100/80 dark:from-sky-500/15 dark:to-blue-500/15",
    ring: "ring-sky-300/60 dark:ring-sky-500/30",
    text: "text-sky-800 dark:text-sky-200",
    dot: "bg-sky-400 dark:bg-sky-500",
  },
  "AI": {
    bg: "from-violet-100/80 to-purple-100/80 dark:from-violet-500/15 dark:to-purple-500/15",
    ring: "ring-violet-300/60 dark:ring-violet-500/30",
    text: "text-violet-800 dark:text-violet-200",
    dot: "bg-violet-400 dark:bg-violet-500",
  },
};

export function SkillsRadar({ isAdmin }: Props) {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [expandedCat, setExpandedCat] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [editorSkill, setEditorSkill] = useState<Skill | null | undefined>(undefined);

  const fetchSkills = useCallback(async () => {
    try {
      setSkills(await skillsApi.getAll());
    } catch {
      // 后端未启动
    }
  }, []);

  useEffect(() => { fetchSkills(); }, [fetchSkills]);

  function toggleCategory(cat: string) {
    setExpandedCat((prev) => (prev === cat ? null : cat));
    setSelectedSkill(null);
  }

  async function handleDelete(id: number) {
    if (!confirm("确认删除此技能？")) return;
    try {
      await skillsApi.delete(id);
      setSkills((prev) => prev.filter((s) => s.id !== id));
      setSelectedSkill(null);
    } catch {
      alert("删除失败");
    }
  }

  function handleSaved() {
    fetchSkills();
    setEditorSkill(undefined);
  }

  const expandedSkills = expandedCat ? skills.filter((s) => s.category === expandedCat) : [];

  return (
    <section id="skills" className="scroll-mt-28 py-10">
      <div className="mb-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.26em] text-[#c46b38] dark:text-amber-400">
              技能雷达
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-stone-900 dark:text-stone-100 text-balance">
              技术能力分布
            </h2>
          </div>
          {isAdmin && (
            <button onClick={() => setEditorSkill(null)}
              className="shrink-0 rounded-full border border-[#d08a5a] px-4 py-2 text-sm font-medium text-[#c46b38] transition hover:bg-[#f5ece2] dark:border-amber-600 dark:text-amber-400 dark:hover:bg-amber-500/10">
              + 添加技能
            </button>
          )}
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-500 dark:text-stone-400">
          点击分类圆圈展开具体技术栈，再点击技术查看深入理解。每一项都通过实际项目验证。
        </p>
      </div>

      {/* Category bubbles */}
      <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
        {categories.map((cat) => {
          const c = catColors[cat];
          const isExpanded = expandedCat === cat;
          const count = skills.filter((s) => s.category === cat).length;

          return (
            <div key={cat} className="flex flex-col items-center">
              <button
                onClick={() => toggleCategory(cat)}
                className={`group relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br ${c.bg} ring-2 ${c.ring} shadow-lg transition-all duration-500 hover:scale-110 hover:shadow-xl ${isExpanded ? "scale-110 ring-4" : "animate-float"}`}
                style={{ animationDelay: `${categories.indexOf(cat) * 0.3}s` }}
              >
                <div className="text-center">
                  <div className={`mx-auto mb-1 h-2.5 w-2.5 rounded-full ${c.dot}`} />
                  <span className={`text-lg font-semibold ${c.text}`}>{cat}</span>
                  <p className="mt-0.5 text-xs text-stone-400 dark:text-stone-500">{count} 项</p>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Expanded skills */}
      {expandedCat && (
        <div className="mt-8 animate-fade-in">
          <div className="mb-4 flex items-center gap-3">
            <span className={`inline-block h-2.5 w-2.5 rounded-full ${catColors[expandedCat].dot}`} />
            <span className="text-sm font-medium text-stone-500 dark:text-stone-400">{expandedCat}</span>
            <span className="text-xs text-stone-400">— 点击技术查看详情</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {expandedSkills.map((skill) => {
              const isSelected = selectedSkill?.id === skill.id;
              const hasDescription = skill.description.length > 0;
              return (
                <div key={skill.id} className="group relative">
                  <button
                    onClick={() => setSelectedSkill(isSelected ? null : hasDescription ? skill : null)}
                    className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
                      isSelected
                        ? "border-[#c46b38] bg-[#c46b38] text-white shadow-lg scale-105 dark:border-amber-500 dark:bg-amber-500 dark:text-stone-900"
                        : "border-stone-200 bg-white/80 text-stone-700 hover:border-[#d8b295] hover:bg-[#faf5ee] hover:shadow-md dark:border-stone-600 dark:bg-stone-800/60 dark:text-stone-300 dark:hover:border-amber-500/40 dark:hover:bg-stone-700/60"
                    }`}
                  >
                    {skill.name}
                  </button>
                  {isAdmin && (
                    <div className="absolute -top-2 -right-2 flex gap-0.5 opacity-0 transition group-hover:opacity-100 z-10">
                      <button onClick={(e) => { e.stopPropagation(); setEditorSkill(skill); }}
                        className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] text-amber-700 hover:bg-amber-200 dark:bg-amber-500/10 dark:text-amber-400">
                        编
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); handleDelete(skill.id); }}
                        className="rounded-full bg-red-100 px-1.5 py-0.5 text-[10px] text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400">
                        删
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Skill detail card */}
      {selectedSkill && (
        <div className="mt-6 animate-slide-up rounded-3xl border border-[#ead7c5] bg-[#fdf9f4] p-6 shadow-[0_10px_30px_rgba(88,72,53,0.08)] dark:border-amber-500/20 dark:bg-stone-800/80">
          <div className="flex items-center gap-3 mb-3">
            <span className={`inline-block h-3 w-3 rounded-full ${catColors[selectedSkill.category].dot}`} />
            <h4 className="text-lg font-semibold text-stone-900 dark:text-stone-100">{selectedSkill.name}</h4>
            <span className="rounded-full border border-stone-200 bg-white px-2 py-0.5 text-xs text-stone-500 dark:border-stone-600 dark:bg-stone-700 dark:text-stone-400">
              {selectedSkill.category}
            </span>
          </div>
          <p className="text-sm leading-7 text-stone-600 dark:text-stone-400">{selectedSkill.description}</p>
        </div>
      )}

      {/* Editor modal */}
      {editorSkill !== undefined && (
        <SkillEditorModal skill={editorSkill} onClose={() => setEditorSkill(undefined)} onSaved={handleSaved} />
      )}
    </section>
  );
}
