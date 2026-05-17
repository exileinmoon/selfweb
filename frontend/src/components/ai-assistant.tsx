import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { aiApi, type AiStatus } from "../api/ai";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const presets = [
  "你用过哪些技术栈？",
  "介绍一下你做过的项目",
  "你有什么工作经历？",
  "你的技能方向有哪些？",
];

export function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "你好，我是站内 AI 助手。你可以问我关于站长的技术栈、项目经验、工作经历和技能方向等问题。",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<AiStatus | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    aiApi.getStatus().then(setStatus).catch(() => {});
  }, []);

  const ask = useCallback(async (nextQuestion: string) => {
    if (!nextQuestion.trim()) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: nextQuestion.trim(),
    };

    setMessages((current) => [...current, userMessage]);
    setQuestion("");
    setLoading(true);

    try {
      const data = await aiApi.ask(userMessage.content);
      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.answer },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "assistant", content: "网络连接出现问题，暂时无法完成咨询。" },
      ]);
    } finally {
      setLoading(false);
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await ask(question);
  }

  const modeLabel = status?.mode === "rag"
    ? `智能模式 · ${status.model || "LLM"}`
    : "基础模式";

  return (
    <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
      <aside className="rounded-3xl border border-[#ead7c5] bg-[#fbf5ee] p-6 shadow-[0_14px_36px_rgba(88,72,53,0.05)] dark:border-amber-500/20 dark:bg-stone-800/80">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#b86432] dark:text-amber-400">
            站内 AI 咨询
          </p>
          {status && (
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
              status.mode === "rag"
                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                : "bg-stone-200 text-stone-600 dark:bg-stone-700 dark:text-stone-400"
            }`}>
              {modeLabel}
            </span>
          )}
        </div>
        <h3 className="mt-3 text-2xl font-semibold text-stone-900 dark:text-stone-100">
          让访客直接问你的内容
        </h3>
        <p className="mt-4 text-sm leading-7 text-stone-600 dark:text-stone-400">
          {status?.mode === "rag"
            ? "基于站内全部内容做智能检索，由 DeepSeek 大模型组织回答，能更准确理解你的问题。"
            : "基于知识库关键词匹配回答。配置 LLM API Key 后可升级为智能模式。"}
        </p>
        {status?.mode === "rag" && (
          <p className="mt-2 text-xs text-stone-500 dark:text-stone-500">
            已索引 {status.docCount} 条站内内容
          </p>
        )}
        <div className="mt-6 space-y-3">
          <p className="text-xs font-medium text-stone-500 dark:text-stone-500">试试这些问题</p>
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              disabled={loading}
              onClick={() => { void ask(preset); }}
              className="block w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-left text-sm text-stone-700 transition hover:border-[#d59b70] hover:bg-[#f7ede4] disabled:opacity-50 dark:border-stone-700 dark:bg-stone-900/60 dark:text-stone-300 dark:hover:border-amber-500/40 dark:hover:bg-stone-700/60"
            >
              {preset}
            </button>
          ))}
        </div>
      </aside>

      <div className="rounded-3xl border border-stone-200 bg-white/85 p-6 shadow-[0_14px_36px_rgba(88,72,53,0.05)] dark:border-stone-700 dark:bg-stone-800/80">
        <div className="max-h-[420px] space-y-4 overflow-y-auto">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`max-w-[88%] animate-fade-in rounded-3xl px-4 py-3 text-sm leading-7 ${
                message.role === "assistant"
                  ? "bg-[#f6eee5] text-stone-700 dark:bg-stone-700/60 dark:text-stone-300"
                  : "ml-auto bg-[#c46b38] text-white dark:bg-amber-600 dark:text-white"
              }`}
            >
              {message.content}
            </div>
          ))}
          {loading ? (
            <div className="flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400">
              <span className="inline-flex gap-1">
                <span className="h-2 w-2 animate-bounce rounded-full bg-stone-400 [animation-delay:0ms] dark:bg-stone-500" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-stone-400 [animation-delay:150ms] dark:bg-stone-500" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-stone-400 [animation-delay:300ms] dark:bg-stone-500" />
              </span>
              <span>整理回答中</span>
            </div>
          ) : null}
          <div ref={chatEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="例如：你用过哪些技术栈？"
            className="min-w-0 flex-1 rounded-2xl border border-stone-200 bg-[#fcfaf7] px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-[#d08a5a] dark:border-stone-600 dark:bg-stone-900/60 dark:text-stone-200 dark:placeholder:text-stone-500 dark:focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-[#c46b38] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b65f2d] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-amber-600 dark:hover:bg-amber-500"
          >
            发送
          </button>
        </form>
      </div>
    </div>
  );
}
