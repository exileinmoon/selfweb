import { useCallback, useEffect, useState } from "react";
import { profileApi, type Profile } from "../api/profile";
import { educationApi, type Education } from "../api/education";
import { workExperienceApi, type WorkExperience } from "../api/work-experience";
import { socialLinksApi, type SocialLink } from "../api/social-links";
import { AboutEditorModal } from "./about-editor-modal";
import { WorkExperienceEditorModal } from "./work-experience-editor-modal";

interface Props {
  isAdmin: boolean;
}

export function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-sm font-medium uppercase tracking-[0.26em] text-[#c46b38] dark:text-amber-400">
      {children}
    </p>
  );
}

export function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="mt-3 text-3xl font-semibold text-stone-900 dark:text-stone-100 text-balance">
      {children}
    </h2>
  );
}

export function AboutSection({ isAdmin }: Props) {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [educations, setEducations] = useState<Education[]>([]);
  const [workExperiences, setWorkExperiences] = useState<WorkExperience[]>([]);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(true);

  const [editorMode, setEditorMode] = useState<"profile" | "education" | "workExperience" | null>(null);
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);
  const [editingEducation, setEditingEducation] = useState<Education | null>(null);
  const [editingWorkExperience, setEditingWorkExperience] = useState<WorkExperience | null>(null);

  const profile = profiles[0] ?? null;

  const fetchData = useCallback(async () => {
    try {
      const [p, e, w, s] = await Promise.all([
        profileApi.getAll(),
        educationApi.getAll(),
        workExperienceApi.getAll(),
        socialLinksApi.getAll(),
      ]);
      setProfiles(p);
      setEducations(e);
      setWorkExperiences(w);
      setSocialLinks(s);
    } catch {
      // 后端未启动时保持空
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  async function handleDeleteProfile(id: number) {
    if (!confirm("确认删除此个人资料？")) return;
    try {
      await profileApi.delete(id);
      setProfiles((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("删除失败");
    }
  }

  async function handleDeleteEducation(id: number) {
    if (!confirm("确认删除此学历记录？")) return;
    try {
      await educationApi.delete(id);
      setEducations((prev) => prev.filter((e) => e.id !== id));
    } catch {
      alert("删除失败");
    }
  }

  async function handleDeleteWorkExperience(id: number) {
    if (!confirm("确认删除此工作经历？")) return;
    try {
      await workExperienceApi.delete(id);
      setWorkExperiences((prev) => prev.filter((w) => w.id !== id));
    } catch {
      alert("删除失败");
    }
  }

  async function handleDeleteSocialLink(id: number) {
    if (!confirm("确认删除此社交链接？")) return;
    try {
      await socialLinksApi.delete(id);
      setSocialLinks((prev) => prev.filter((s) => s.id !== id));
    } catch {
      alert("删除失败");
    }
  }

  function openProfileEditor(p: Profile | null) {
    setEditingProfile(p);
    setEditorMode("profile");
  }

  function openEducationEditor(e: Education | null) {
    setEditingEducation(e);
    setEditorMode("education");
  }

  function openWorkExperienceEditor(w: WorkExperience | null) {
    setEditingWorkExperience(w);
    setEditorMode("workExperience");
  }

  function closeEditor() {
    setEditorMode(null);
    setEditingProfile(null);
    setEditingEducation(null);
    setEditingWorkExperience(null);
  }

  if (loading) {
    return (
      <section id="about" className="scroll-mt-28 py-10">
        <div className="py-12 text-center">
          <p className="text-sm text-stone-500 dark:text-stone-400">加载中...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="scroll-mt-28 py-10">
      <div className="mb-8">
        <SectionLabel>个人展示</SectionLabel>
        <SectionHeading>基本信息、教育背景与工作经历</SectionHeading>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-500 dark:text-stone-400">
          了解我的专业背景、学历经历和职业发展轨迹。
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Profile Card */}
        <div className="lg:col-span-2">
          <div className="group relative rounded-3xl border border-stone-200 bg-white/82 p-8 shadow-[0_14px_36px_rgba(88,72,53,0.05)] dark:border-stone-700 dark:bg-stone-800/80">
            {!profile ? (
              <div className="py-8 text-center">
                <p className="text-sm text-stone-500 dark:text-stone-400">暂无个人资料</p>
                {isAdmin && (
                  <button onClick={() => openProfileEditor(null)}
                    className="mt-4 rounded-2xl bg-[#c46b38] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#b65f2d] dark:bg-amber-600 dark:hover:bg-amber-500">
                    添加资料
                  </button>
                )}
              </div>
            ) : (
              <>
                {isAdmin && (
                  <div className="absolute right-3 top-3 flex gap-1 opacity-0 transition group-hover:opacity-100">
                    <button onClick={() => openProfileEditor(profile)}
                      className="rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-700 transition hover:bg-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:hover:bg-amber-500/20">
                      编辑
                    </button>
                    <button onClick={() => handleDeleteProfile(profile.id)}
                      className="rounded-full bg-red-100 px-2 py-1 text-xs text-red-600 transition hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50">
                      删除
                    </button>
                  </div>
                )}
                <div className="flex flex-col items-center text-center">
                  {profile.avatar ? (
                    <img src={`/uploads/${profile.avatar}`} alt={profile.name}
                      className="h-28 w-28 rounded-full object-cover border-4 border-[#ead7c5] shadow-lg dark:border-amber-500/20" />
                  ) : (
                    <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#f5ece2] text-4xl text-[#c46b38] dark:bg-amber-500/10 dark:text-amber-400">
                      {profile.name.charAt(0)}
                    </div>
                  )}
                  <h3 className="mt-5 text-2xl font-semibold text-stone-900 dark:text-stone-100">{profile.name}</h3>
                  {profile.title && (
                    <p className="mt-1 inline-block rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400">
                      {profile.title}
                    </p>
                  )}
                  <div className="mt-6 w-full space-y-3 rounded-2xl bg-[#f8f4ee] p-5 dark:bg-stone-900/50">
                    {profile.phone && (
                      <div className="flex items-center gap-3 text-sm text-stone-600 dark:text-stone-300">
                        <svg className="h-4 w-4 shrink-0 text-[#c46b38] dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        {profile.phone}
                      </div>
                    )}
                    {profile.email && (
                      <div className="flex items-center gap-3 text-sm text-stone-600 dark:text-stone-300">
                        <svg className="h-4 w-4 shrink-0 text-[#c46b38] dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        {profile.email}
                      </div>
                    )}
                  </div>
                  {socialLinks.length > 0 && (
                    <div className="mt-5 flex flex-wrap justify-center gap-2">
                      {socialLinks.map((link) => (
                        <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#ead7c5] bg-[#f7efe5] px-3 py-1.5 text-xs font-medium text-[#8b5a3d] transition hover:bg-[#eedcc8] hover:border-[#d08a5a] dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400 dark:hover:bg-amber-500/20">
                          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Education Timeline */}
        <div className="lg:col-span-3">
          <div className="rounded-3xl border border-stone-200 bg-white/82 p-8 shadow-[0_14px_36px_rgba(88,72,53,0.05)] dark:border-stone-700 dark:bg-stone-800/80">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-stone-900 dark:text-stone-100">教育背景</h3>
              {isAdmin && (
                <button onClick={() => openEducationEditor(null)}
                  className="rounded-full border border-[#d08a5a] px-3 py-1 text-xs font-medium text-[#c46b38] transition hover:bg-[#f5ece2] dark:border-amber-600 dark:text-amber-400 dark:hover:bg-amber-500/10">
                  + 添加学历
                </button>
              )}
            </div>

            {educations.length === 0 ? (
              <p className="py-8 text-center text-sm text-stone-500 dark:text-stone-400">暂无学历记录</p>
            ) : (
              <div className="relative space-y-8">
                {/* Timeline line */}
                <div className="absolute left-[19px] top-2 bottom-2 w-px bg-[#ead7c5] dark:bg-stone-600" />

                {educations.map((edu) => (
                  <div key={edu.id} className="group relative flex gap-5">
                    {/* Timeline dot + logo */}
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5ece2] ring-4 ring-white dark:bg-amber-500/10 dark:ring-stone-800">
                      {edu.schoolLogo ? (
                        <img src={`/uploads/${edu.schoolLogo}`} alt={edu.schoolName}
                          className="h-8 w-8 rounded-full object-cover" />
                      ) : (
                        <span className="text-sm font-bold text-[#c46b38] dark:text-amber-400">
                          {edu.schoolName.charAt(0)}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 rounded-2xl border border-stone-100 bg-[#faf7f2] p-5 transition group-hover:border-[#d8b295] dark:border-stone-700/50 dark:bg-stone-800/60 dark:group-hover:border-amber-500/30">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="font-semibold text-stone-900 dark:text-stone-100">{edu.schoolName}</h4>
                          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{edu.major}{edu.degree ? ` · ${edu.degree}` : ""}</p>
                          <p className="mt-1 text-xs text-stone-500 dark:text-stone-500">
                            {edu.startYear} — {edu.endYear}
                          </p>
                        </div>
                        {isAdmin && (
                          <div className="flex gap-1 opacity-0 transition group-hover:opacity-100">
                            <button onClick={() => openEducationEditor(edu)}
                              className="rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-700 transition hover:bg-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:hover:bg-amber-500/20">
                              编辑
                            </button>
                            <button onClick={() => handleDeleteEducation(edu.id)}
                              className="rounded-full bg-red-100 px-2 py-1 text-xs text-red-600 transition hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50">
                              删除
                            </button>
                          </div>
                        )}
                      </div>
                      {edu.content.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {edu.content.map((item) => (
                            <span key={item}
                              className="rounded-full border border-[#ead7c5] bg-[#f7efe5] px-3 py-1 text-xs text-[#8b5a3d] dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400">
                              {item}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Work Experience Timeline */}
      <div className="mt-8 rounded-3xl border border-stone-200 bg-white/82 p-8 shadow-[0_14px_36px_rgba(88,72,53,0.05)] dark:border-stone-700 dark:bg-stone-800/80">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-stone-900 dark:text-stone-100">工作经历</h3>
          {isAdmin && (
            <button onClick={() => openWorkExperienceEditor(null)}
              className="rounded-full border border-[#d08a5a] px-3 py-1 text-xs font-medium text-[#c46b38] transition hover:bg-[#f5ece2] dark:border-amber-600 dark:text-amber-400 dark:hover:bg-amber-500/10">
              + 添加工作经历
            </button>
          )}
        </div>

        {workExperiences.length === 0 ? (
          <p className="py-8 text-center text-sm text-stone-500 dark:text-stone-400">暂无工作经历</p>
        ) : (
          <div className="relative space-y-8">
            {/* Timeline line */}
            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-[#ead7c5] dark:bg-stone-600" />

            {[...workExperiences]
              .sort((a, b) => b.startYear - a.startYear)
              .map((work) => (
                <div key={work.id} className="group relative flex gap-5">
                  {/* Timeline dot + logo */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5ece2] ring-4 ring-white dark:bg-amber-500/10 dark:ring-stone-800">
                    {work.companyLogo ? (
                      <img src={`/uploads/${work.companyLogo}`} alt={work.companyName}
                        className="h-8 w-8 rounded-full object-cover" />
                    ) : (
                      <span className="text-sm font-bold text-[#c46b38] dark:text-amber-400">
                        {work.companyName.charAt(0)}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 rounded-2xl border border-stone-100 bg-[#faf7f2] p-5 transition group-hover:border-[#d8b295] dark:border-stone-700/50 dark:bg-stone-800/60 dark:group-hover:border-amber-500/30">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-semibold text-stone-900 dark:text-stone-100">{work.companyName}</h4>
                        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{work.position}</p>
                        <p className="mt-1 text-xs text-stone-500 dark:text-stone-500">
                          {work.startYear} — {work.endYear}
                        </p>
                      </div>
                      {isAdmin && (
                        <div className="flex gap-1 opacity-0 transition group-hover:opacity-100">
                          <button onClick={() => openWorkExperienceEditor(work)}
                            className="rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-700 transition hover:bg-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:hover:bg-amber-500/20">
                            编辑
                          </button>
                          <button onClick={() => handleDeleteWorkExperience(work.id)}
                            className="rounded-full bg-red-100 px-2 py-1 text-xs text-red-600 transition hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50">
                            删除
                          </button>
                        </div>
                      )}
                    </div>
                    {work.content.length > 0 && (
                      <div className="mt-3 space-y-1">
                        {work.content.map((item) => (
                          <div key={item} className="flex items-start gap-2 text-sm text-stone-600 dark:text-stone-400">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c46b38] dark:bg-amber-400" />
                            {item}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Editor Modal */}
      {editorMode === "profile" && (
        <AboutEditorModal mode="profile" profile={editingProfile} onClose={closeEditor} onSaved={fetchData} />
      )}
      {editorMode === "education" && (
        <AboutEditorModal mode="education" education={editingEducation} onClose={closeEditor} onSaved={fetchData} />
      )}
      {editorMode === "workExperience" && (
        <WorkExperienceEditorModal experience={editingWorkExperience} onClose={closeEditor} onSaved={fetchData} />
      )}
    </section>
  );
}
