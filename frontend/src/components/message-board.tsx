import { FormEvent, useCallback, useEffect, useState } from "react";
import { messagesApi, type Message, type CreateMessage } from "../api/messages";
import { useAuth } from "../contexts/auth-context";

function formatTime(dateStr: string): string {
  const minutes = Math.floor((Date.now() - new Date(dateStr).getTime()) / 60000);
  if (minutes < 1) return "刚刚";
  if (minutes < 60) return `${minutes} 分钟前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} 小时前`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} 天前`;
  return `${Math.floor(days / 30)} 个月前`;
}

export function MessageBoard() {
  const { isAdmin } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [content, setContent] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleDelete(id: number) {
    if (!confirm("确认删除此留言？")) return;
    try {
      await messagesApi.delete(id);
      setMessages((current) => current.filter((m) => m.id !== id));
    } catch {
      alert("删除失败，需要管理员权限");
    }
  }

  const fetchMessages = useCallback(async () => {
    try {
      const data = await messagesApi.getAll(20);
      setMessages(data);
    } catch {
      // 后端未启动时使用空列表
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !content.trim()) return;

    setSubmitting(true);
    const dto: CreateMessage = {
      name: name.trim(),
      role: role.trim() || "访客",
      content: content.trim(),
    };

    try {
      const newMsg = await messagesApi.create(dto);
      setMessages((current) => [newMsg, ...current].slice(0, 20));
      setName("");
      setRole("");
      setContent("");
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 2000);
    } catch {
      alert("提交失败，请确保后端服务已启动。");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-4">
        {loading ? (
          <p className="py-12 text-center text-sm text-stone-500 dark:text-stone-400">
            加载留言中...
          </p>
        ) : messages.length === 0 ? (
          <p className="py-12 text-center text-sm text-stone-500 dark:text-stone-400">
            还没有留言，成为第一个留言的人吧。
          </p>
        ) : (
          messages.map((message, index) => (
            <article
              key={message.id || index}
              className="animate-fade-in rounded-3xl border border-stone-200 bg-white/85 p-5 shadow-[0_14px_36px_rgba(88,72,53,0.05)] transition hover:border-[#d8b295] dark:border-stone-700 dark:bg-stone-800/80 dark:hover:border-amber-500/40"
            >
              <div className="mb-3 flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-stone-900 dark:text-stone-100">
                    {message.name}
                  </p>
                  <p className="text-sm text-stone-500 dark:text-stone-400">{message.role}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-stone-400 dark:text-stone-500">
                    {formatTime(message.createdAt)}
                  </span>
                  {isAdmin ? (
                    <button
                      type="button"
                      onClick={() => handleDelete(message.id)}
                      className="shrink-0 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs text-red-600 transition hover:bg-red-100 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
                    >
                      删除
                    </button>
                  ) : (
                    <span className="shrink-0 rounded-full border border-[#e4c3a6] bg-[#f6e8d8] px-3 py-1 text-xs text-[#a45b2e] dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400">
                      已展示
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm leading-7 text-stone-600 dark:text-stone-400">
                {message.content}
              </p>
            </article>
          ))
        )}
        <button
          type="button"
          onClick={fetchMessages}
          className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-600 transition hover:border-[#d08a5a] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-400 dark:hover:border-amber-500"
        >
          刷新留言
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-3xl border border-stone-200 bg-[#fbf8f3] p-6 shadow-[0_14px_36px_rgba(88,72,53,0.05)] dark:border-stone-700 dark:bg-stone-800/80"
      >
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">昵称</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="怎么称呼你" maxLength={20}
            className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-[#d08a5a] dark:border-stone-600 dark:bg-stone-900/60 dark:text-stone-200 dark:placeholder:text-stone-500 dark:focus:border-amber-500" />
        </div>
        <div>
          <label htmlFor="role" className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">身份</label>
          <input id="role" value={role} onChange={(e) => setRole(e.target.value)} placeholder="例如前端开发 / 招聘方 / 访客" maxLength={20}
            className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-[#d08a5a] dark:border-stone-600 dark:bg-stone-900/60 dark:text-stone-200 dark:placeholder:text-stone-500 dark:focus:border-amber-500" />
        </div>
        <div>
          <label htmlFor="content" className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">留言内容</label>
          <textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} placeholder="写下你对这个网站的建议或合作意向" rows={5} maxLength={500}
            className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-[#d08a5a] dark:border-stone-600 dark:bg-stone-900/60 dark:text-stone-200 dark:placeholder:text-stone-500 dark:focus:border-amber-500" />
          <p className="mt-1 text-right text-xs text-stone-400 dark:text-stone-500">{content.length}/500</p>
        </div>
        <button type="submit" disabled={submitting}
          className="w-full rounded-2xl bg-[#c46b38] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#b65f2d] active:scale-[0.98] disabled:opacity-50 dark:bg-amber-600 dark:hover:bg-amber-500">
          {submitting ? "提交中..." : submitted ? "✓ 已提交" : "提交留言"}
        </button>
        <p className="text-xs leading-6 text-stone-500 dark:text-stone-400">
          留言通过后端 API 持久化到 PostgreSQL 数据库，刷新后仍然可见。
        </p>
      </form>
    </div>
  );
}
