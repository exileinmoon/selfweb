import { useCallback, useEffect, useState } from "react";
import { AIAssistant } from "../components/ai-assistant";
import { ActiveNav } from "../components/active-nav";
import { LoginModal } from "../components/login-modal";
import { MessageBoard } from "../components/message-board";
import { ScrollToTop } from "../components/scroll-to-top";
import { ShowcaseEditor } from "../components/showcase-editor";
import { AboutSection, SectionLabel, SectionHeading } from "../components/about-section";
import { ProjectEditorModal } from "../components/project-editor-modal";
import { ProjectDetailModal } from "../components/project-detail-modal";
import { LogEditorModal } from "../components/log-editor-modal";
import { LogDetailModal } from "../components/log-detail-modal";
import { SkillsRadar } from "../components/skills-radar";
import { SiteFooter } from "../components/site-footer";
import { ThemeToggle } from "../components/theme-toggle";
import { useAuth } from "../contexts/auth-context";
import { projectsApi, type Project } from "../api/projects";
import { logsApi, type LogEntry } from "../api/logs";

const navLinks = [
  { label: "个人展示", href: "#about" },
  { label: "项目案例", href: "#projects" },
  { label: "技能雷达", href: "#skills" },
  { label: "技术日志", href: "#logs" },
  { label: "访客留言", href: "#messages" },
  { label: "AI 咨询", href: "#assistant" },
];


export function Home() {
  const { user, isAdmin, logout, loading: authLoading } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loginOpen, setLoginOpen] = useState(false);
  const [projectEditor, setProjectEditor] = useState<Project | null | undefined>(undefined);
  const [detailProject, setDetailProject] = useState<Project | null>(null);
  const [logEditor, setLogEditor] = useState<LogEntry | null | undefined>(undefined);
  const [detailLog, setDetailLog] = useState<LogEntry | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const [p, l] = await Promise.all([
        projectsApi.getAll(),
        logsApi.getAll(),
      ]);
      setProjects(p);
      setLogs(l);
    } catch {
      // 后端未启动时保持空数组
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  async function handleDeleteProject(id: number) {
    if (!confirm("确认删除此项目？")) return;
    try {
      await projectsApi.delete(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("删除失败");
    }
  }

  function handleSaveProject() {
    fetchData();
    setProjectEditor(undefined);
  }

  function handleSaveLog() {
    fetchData();
    setLogEditor(undefined);
  }

  async function handleDeleteLog(id: number) {
    if (!confirm("确认删除此日志？")) return;
    try {
      await logsApi.delete(id);
      setLogs((prev) => prev.filter((l) => l.id !== id));
    } catch {
      alert("删除失败");
    }
  }

  return (
    <>
      <main className="min-h-screen bg-gradient-page">
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-10">
          {/* Header */}
          <header className="sticky top-4 z-20 rounded-full border border-stone-200/80 bg-[#fbf8f3]/90 px-5 py-4 shadow-[0_10px_35px_rgba(88,72,53,0.08)] backdrop-blur dark:border-stone-700/80 dark:bg-[#1c1917]/90">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-[#c46b38] dark:text-amber-400">Self Web</p>
                  <h1 className="text-lg font-semibold text-stone-900 dark:text-stone-100">个人品牌网站</h1>
                </div>
                <ThemeToggle />
                {!authLoading && (
                  user ? (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-stone-500 dark:text-stone-400">
                        <span className={`inline-block h-2 w-2 rounded-full mr-1 ${isAdmin ? "bg-amber-500" : "bg-stone-400"}`} />
                        {user.username}
                        {isAdmin ? <span className="ml-1 text-amber-600 dark:text-amber-400 text-xs font-semibold">管理员</span> : <span className="ml-1 text-stone-400 text-xs">访客</span>}
                      </span>
                      <button
                        type="button"
                        onClick={logout}
                        className="rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs text-stone-600 transition hover:border-red-300 hover:text-red-600 dark:border-stone-700 dark:bg-stone-800/70 dark:text-stone-400 dark:hover:border-red-500 dark:hover:text-red-400"
                      >
                        退出
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLoginOpen(true)}
                      className="rounded-full border border-stone-200 bg-white/70 px-4 py-2 text-sm text-stone-600 transition hover:border-[#d08a5a] hover:bg-[#f5ece2] dark:border-stone-700 dark:bg-stone-800/70 dark:text-stone-300 dark:hover:border-amber-600 dark:hover:bg-stone-700"
                    >
                      登录
                    </button>
                  )
                )}
              </div>
              <ActiveNav links={navLinks} />
            </div>
          </header>

          {/* Hero */}
          <ShowcaseEditor isAdmin={isAdmin} />

          {/* About / Profile + Education + Work Experience */}
          <AboutSection isAdmin={isAdmin} />

          {/* Projects */}
          <section id="projects" className="scroll-mt-28 py-10">
            <div className="mb-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <SectionLabel>项目案例</SectionLabel>
                  <SectionHeading>用案例说明你真正解决过什么问题</SectionHeading>
                </div>
                {isAdmin && (
                  <button onClick={() => setProjectEditor(null)}
                    className="shrink-0 rounded-full border border-[#d08a5a] px-4 py-2 text-sm font-medium text-[#c46b38] transition hover:bg-[#f5ece2] dark:border-amber-600 dark:text-amber-400 dark:hover:bg-amber-500/10">
                    + 添加项目
                  </button>
                )}
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-500 dark:text-stone-400">
                每个项目不仅是技术栈的罗列，更强调「背景 → 职责 → 决策 → 结果」的完整叙事，
                让访客理解你的思考深度和交付能力。
              </p>
            </div>

            {projects.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm text-stone-500 dark:text-stone-400">
                  项目数据从后端 API 加载。启动后端并执行 <code className="rounded bg-stone-200 px-1 py-0.5 dark:bg-stone-700">npm run seed</code> 填充数据。
                </p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project, index) => (
                  <article key={project.id || project.title}
                    className="group relative flex h-full flex-col rounded-3xl border border-stone-200 bg-white/82 p-6 shadow-[0_14px_36px_rgba(88,72,53,0.05)] transition hover:-translate-y-1 hover:border-[#d8b295] hover:shadow-[0_20px_50px_rgba(88,72,53,0.1)] dark:border-stone-700 dark:bg-stone-800/80 dark:hover:border-amber-500/40 dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                    style={{ animationDelay: `${index * 80}ms` }}>
                    {isAdmin && (
                      <div className="absolute right-3 top-3 flex gap-1 opacity-0 transition group-hover:opacity-100 z-10">
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setProjectEditor(project); }}
                          className="rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-700 transition hover:bg-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:hover:bg-amber-500/20"
                        >
                          编辑
                        </button>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); handleDeleteProject(project.id); }}
                          className="rounded-full bg-red-100 px-2 py-1 text-xs text-red-600 transition hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50"
                        >
                          删除
                        </button>
                      </div>
                    )}
                    <div className="cursor-pointer" onClick={() => setDetailProject(project)}>
                      <h3 className="text-xl font-semibold text-stone-900 dark:text-stone-100 pr-16 group-hover:text-[#b55f2f] dark:group-hover:text-amber-400 transition-colors">{project.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-stone-600 dark:text-stone-400 line-clamp-3">{project.summary}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                          <span key={item}
                            className="rounded-full border border-[#ead7c5] bg-[#f7efe5] px-3 py-1 text-xs text-[#8b5a3d] dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400">
                            {item}
                          </span>
                        ))}
                      </div>
                      <p className="mt-4 text-sm leading-7 text-stone-500 dark:text-stone-400 line-clamp-2">{project.outcome}</p>
                      <span
                        className="mt-auto inline-flex pt-6 text-sm font-semibold text-[#b55f2f] transition hover:text-[#8f4d27] dark:text-amber-400 dark:hover:text-amber-300 cursor-pointer"
                        onClick={(e) => { e.stopPropagation(); setDetailProject(project); }}
                      >
                        {project.linkLabel} →
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Skills */}
          <SkillsRadar isAdmin={isAdmin} />

          {/* Tech Logs */}
          <section id="logs" className="scroll-mt-28 py-10">
            <div className="mb-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <SectionLabel>技术日志</SectionLabel>
                  <SectionHeading>沉淀你的方法论，而不是只留一份作品清单</SectionHeading>
                </div>
                {isAdmin && (
                  <button onClick={() => setLogEditor(null)}
                    className="shrink-0 rounded-full border border-[#d08a5a] px-4 py-2 text-sm font-medium text-[#c46b38] transition hover:bg-[#f5ece2] dark:border-amber-600 dark:text-amber-400 dark:hover:bg-amber-500/10">
                    + 添加日志
                  </button>
                )}
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-500 dark:text-stone-400">
                持续输出踩坑记录、项目复盘、工程实践和技术思考。每篇文章都关注「可迁移的经验」而非简单笔记。
              </p>
            </div>

            {logs.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm text-stone-500 dark:text-stone-400">
                  日志数据从后端 API 加载。启动后端并执行 <code className="rounded bg-stone-200 px-1 py-0.5 dark:bg-stone-700">npm run seed</code> 填充数据。
                </p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {logs.map((log, index) => (
                  <article key={log.id || log.title}
                    className="group relative rounded-3xl border border-stone-200 bg-white/82 p-6 shadow-[0_14px_36px_rgba(88,72,53,0.05)] transition hover:-translate-y-1 hover:border-[#d8b295] hover:shadow-[0_20px_50px_rgba(88,72,53,0.1)] dark:border-stone-700 dark:bg-stone-800/80 dark:hover:border-amber-500/40 dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                    style={{ animationDelay: `${index * 80}ms` }}>
                    {isAdmin && (
                      <div className="absolute right-3 top-3 flex gap-1 opacity-0 transition group-hover:opacity-100 z-10">
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setLogEditor(log); }}
                          className="rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-700 transition hover:bg-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:hover:bg-amber-500/20"
                        >
                          编辑
                        </button>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); handleDeleteLog(log.id); }}
                          className="rounded-full bg-red-100 px-2 py-1 text-xs text-red-600 transition hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50"
                        >
                          删除
                        </button>
                      </div>
                    )}
                    <div className="cursor-pointer" onClick={() => setDetailLog(log)}>
                      <div className="flex items-center justify-between gap-4 text-sm text-stone-500 dark:text-stone-400">
                        <span className="rounded-full border border-stone-200 bg-[#f8f3eb] px-3 py-1 text-xs dark:border-stone-600 dark:bg-stone-700/50 dark:text-stone-300">
                          {log.category}
                        </span>
                        <time>{new Date(log.date).toLocaleDateString("zh-CN")}</time>
                      </div>
                      <h3 className="mt-4 text-xl font-semibold text-stone-900 dark:text-stone-100 pr-16 group-hover:text-[#b55f2f] dark:group-hover:text-amber-400 transition-colors">{log.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-stone-600 dark:text-stone-400 line-clamp-3">{log.summary}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {log.tags.map((tag) => (
                          <span key={tag}
                            className="text-xs text-stone-400 transition group-hover:text-stone-600 dark:text-stone-500 dark:group-hover:text-stone-300">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Messages */}
          <section id="messages" className="scroll-mt-28 py-10">
            <div className="mb-8">
              <SectionLabel>访客留言</SectionLabel>
              <SectionHeading>用互动感提升网站生命力</SectionHeading>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-500 dark:text-stone-400">
                留言通过后端 API 持久化到 PostgreSQL 数据库。访客可提交新留言，管理员可删除不当内容。
              </p>
            </div>
            <MessageBoard />
          </section>

          {/* AI Assistant */}
          <section id="assistant" className="scroll-mt-28 py-10">
            <div className="mb-8">
              <SectionLabel>AI 咨询</SectionLabel>
              <SectionHeading>把你的内容变成一个可咨询的入口</SectionHeading>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-500 dark:text-stone-400">
                让访客直接询问你的技术方向、项目经验、内容输出和网站规划。
                当前基于 PostgreSQL 知识库 + 关键词评分算法回答，后续可扩展为大模型 + RAG。
              </p>
            </div>
            <AIAssistant />
          </section>
        </div>
      </main>
      <SiteFooter />
      <ScrollToTop />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      {projectEditor !== undefined && (
        <ProjectEditorModal project={projectEditor} onClose={() => setProjectEditor(undefined)} onSaved={handleSaveProject} />
      )}
      {detailProject && (
        <ProjectDetailModal project={detailProject} onClose={() => setDetailProject(null)} />
      )}
      {logEditor !== undefined && (
        <LogEditorModal log={logEditor} onClose={() => setLogEditor(undefined)} onSaved={handleSaveLog} />
      )}
      {detailLog && (
        <LogDetailModal log={detailLog} onClose={() => setDetailLog(null)} />
      )}
    </>
  );
}
