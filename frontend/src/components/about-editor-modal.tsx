import { useCallback, useEffect, useState, type FormEvent } from "react";
import { profileApi, type Profile } from "../api/profile";
import { educationApi, type Education } from "../api/education";
import { socialLinksApi, type SocialLink } from "../api/social-links";

interface ProfileForm {
  name: string;
  phone: string;
  email: string;
  title: string;
}

interface EducationForm {
  schoolName: string;
  major: string;
  contentInput: string;
  startYear: string;
  endYear: string;
  degree: string;
}

interface Props {
  mode: "profile";
  profile: Profile | null;
  onClose: () => void;
  onSaved: () => void;
}

interface EducationProps {
  mode: "education";
  education?: Education | null;
  onClose: () => void;
  onSaved: () => void;
}

const baseInputClass =
  "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-[#d08a5a] dark:border-stone-600 dark:bg-stone-900/60 dark:text-stone-200 dark:placeholder:text-stone-500 dark:focus:border-amber-500";

function ProfileEditor({ profile, onClose, onSaved }: Omit<Props, "mode">) {
  const [form, setForm] = useState<ProfileForm>({
    name: profile?.name ?? "",
    phone: profile?.phone ?? "",
    email: profile?.email ?? "",
    title: profile?.title ?? "",
  });
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [linkLabel, setLinkLabel] = useState("");
  const [linkUrl, setLinkUrl] = useState("");

  const fetchLinks = useCallback(async () => {
    try { setLinks(await socialLinksApi.getAll()); } catch {}
  }, []);

  useEffect(() => { fetchLinks(); }, [fetchLinks]);

  async function addLink() {
    if (!linkLabel.trim() || !linkUrl.trim()) return;
    try {
      await socialLinksApi.create({ label: linkLabel.trim(), url: linkUrl.trim() });
      setLinkLabel("");
      setLinkUrl("");
      fetchLinks();
    } catch { alert("添加链接失败"); }
  }

  async function removeLink(id: number) {
    try {
      await socialLinksApi.delete(id);
      setLinks((prev) => prev.filter((l) => l.id !== id));
    } catch { alert("删除链接失败"); }
  }

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("name", form.name.trim());
      fd.append("phone", form.phone.trim());
      fd.append("email", form.email.trim());
      fd.append("title", form.title.trim());
      if (avatarFile) fd.append("avatar", avatarFile);

      if (profile) {
        await profileApi.update(profile.id, fd);
      } else {
        await profileApi.create(fd);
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
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">头像</label>
        <div className="flex items-center gap-4">
          {(preview || profile?.avatar) && (
            <img
              src={preview ?? `/uploads/${profile?.avatar}`}
              alt="头像预览"
              className="h-16 w-16 rounded-full object-cover border border-stone-200 dark:border-stone-600"
            />
          )}
          <input type="file" accept="image/*" onChange={handleAvatarChange}
            className="text-sm text-stone-600 file:mr-4 file:rounded-full file:border-0 file:bg-[#f5ece2] file:px-4 file:py-2 file:text-sm file:font-medium file:text-[#8b5a3d] hover:file:bg-[#e8d5c0] dark:text-stone-400 dark:file:bg-amber-500/10 dark:file:text-amber-400" />
        </div>
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">姓名 *</label>
        <input className={baseInputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="你的姓名" required />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">头衔</label>
        <input className={baseInputClass} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="如：全栈开发工程师" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">手机</label>
        <input className={baseInputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="138-0000-0000" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">邮箱</label>
        <input className={baseInputClass} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" />
      </div>
      <div className="pt-2 border-t border-stone-200 dark:border-stone-700">
        <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">社交链接</label>
        {links.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {links.map((link) => (
              <span key={link.id} className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white px-2.5 py-1 text-xs text-stone-700 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-300">
                {link.label}
                <button type="button" onClick={() => removeLink(link.id)}
                  className="ml-1 text-stone-400 hover:text-red-500 dark:hover:text-red-400">×</button>
              </span>
            ))}
          </div>
        )}
        <div className="flex gap-2">
          <input className={baseInputClass} value={linkLabel} onChange={(e) => setLinkLabel(e.target.value)}
            placeholder="名称" style={{ flex: 1 }} />
          <input className={baseInputClass} value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://" style={{ flex: 2 }} />
          <button type="button" onClick={addLink}
            className="shrink-0 rounded-2xl border border-[#d08a5a] px-3 py-3 text-xs font-medium text-[#c46b38] transition hover:bg-[#f5ece2] dark:border-amber-600 dark:text-amber-400 dark:hover:bg-amber-500/10">
            + 添加
          </button>
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose}
          className="flex-1 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-600 transition hover:bg-stone-50 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-400 dark:hover:bg-stone-700">
          取消
        </button>
        <button type="submit" disabled={submitting}
          className="flex-1 rounded-2xl bg-[#c46b38] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#b65f2d] disabled:opacity-50 dark:bg-amber-600 dark:hover:bg-amber-500">
          {submitting ? "保存中..." : "保存"}
        </button>
      </div>
    </form>
  );
}

function EducationEditor({ education, onClose, onSaved }: Omit<EducationProps, "mode">) {
  const [form, setForm] = useState<EducationForm>({
    schoolName: education?.schoolName ?? "",
    major: education?.major ?? "",
    contentInput: education?.content?.join("，") ?? "",
    startYear: education?.startYear?.toString() ?? "",
    endYear: education?.endYear?.toString() ?? "",
    degree: education?.degree ?? "",
  });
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
    if (!form.schoolName.trim() || !form.major.trim()) return;
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("schoolName", form.schoolName.trim());
      fd.append("major", form.major.trim());
      fd.append("startYear", form.startYear);
      fd.append("endYear", form.endYear);
      fd.append("degree", form.degree.trim());
      const contentArr = form.contentInput
        .split(/[,，、]/)
        .map((s) => s.trim())
        .filter(Boolean);
      contentArr.forEach((c) => fd.append("content[]", c));
      if (logoFile) fd.append("schoolLogo", logoFile);

      if (education) {
        await educationApi.update(education.id, fd);
      } else {
        await educationApi.create(fd);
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
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">校徽</label>
        <div className="flex items-center gap-4">
          {(preview || education?.schoolLogo) && (
            <img
              src={preview ?? `/uploads/${education?.schoolLogo}`}
              alt="校徽预览"
              className="h-12 w-12 rounded-xl object-cover border border-stone-200 dark:border-stone-600"
            />
          )}
          <input type="file" accept="image/*" onChange={handleLogoChange}
            className="text-sm text-stone-600 file:mr-4 file:rounded-full file:border-0 file:bg-[#f5ece2] file:px-4 file:py-2 file:text-sm file:font-medium file:text-[#8b5a3d] hover:file:bg-[#e8d5c0] dark:text-stone-400 dark:file:bg-amber-500/10 dark:file:text-amber-400" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">学校/学院 *</label>
          <input className={baseInputClass} value={form.schoolName} onChange={(e) => setForm({ ...form, schoolName: e.target.value })} placeholder="如：浙江大学" required />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">专业 *</label>
          <input className={baseInputClass} value={form.major} onChange={(e) => setForm({ ...form, major: e.target.value })} placeholder="如：计算机科学与技术" required />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">开始年份</label>
          <input className={baseInputClass} type="number" value={form.startYear} onChange={(e) => setForm({ ...form, startYear: e.target.value })} placeholder="2020" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">结束年份</label>
          <input className={baseInputClass} type="number" value={form.endYear} onChange={(e) => setForm({ ...form, endYear: e.target.value })} placeholder="2024" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">学位</label>
          <input className={baseInputClass} value={form.degree} onChange={(e) => setForm({ ...form, degree: e.target.value })} placeholder="如：学士" />
        </div>
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">学习内容（逗号分隔）</label>
        <input className={baseInputClass} value={form.contentInput} onChange={(e) => setForm({ ...form, contentInput: e.target.value })} placeholder="数据结构，操作系统，计算机网络..." />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose}
          className="flex-1 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-600 transition hover:bg-stone-50 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-400 dark:hover:bg-stone-700">
          取消
        </button>
        <button type="submit" disabled={submitting}
          className="flex-1 rounded-2xl bg-[#c46b38] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#b65f2d] disabled:opacity-50 dark:bg-amber-600 dark:hover:bg-amber-500">
          {submitting ? "保存中..." : education ? "更新" : "添加"}
        </button>
      </div>
    </form>
  );
}

export function AboutEditorModal({ mode, ...rest }: Props | EducationProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={rest.onClose}>
      <div
        className="mx-4 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-stone-200 bg-[#fbf8f3] p-6 shadow-[0_20px_60px_rgba(88,72,53,0.15)] dark:border-stone-700 dark:bg-stone-800/95"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="mb-6 text-xl font-semibold text-stone-900 dark:text-stone-100">
          {mode === "profile" ? ((rest as Props).profile ? "编辑个人资料" : "添加个人资料") : ((rest as EducationProps).education ? "编辑学历" : "添加学历")}
        </h3>
        {mode === "profile" ? (
          <ProfileEditor profile={(rest as Props).profile} onClose={rest.onClose} onSaved={rest.onSaved} />
        ) : (
          <EducationEditor education={(rest as EducationProps).education} onClose={rest.onClose} onSaved={rest.onSaved} />
        )}
      </div>
    </div>
  );
}
