import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { RagService } from "./rag.service";
import { LlmService } from "./llm.service";

const SYSTEM_PROMPT = `你是本站站主的 AI 数字分身，代表站长与访客对话。你的任务是基于下面提供的「上下文信息」回答访客问题。

规则：
1. 只基于上下文信息回答，不要编造信息。如果上下文中没有相关信息，诚实告诉访客你暂时不了解，并建议他们查看站内其他模块。
2. 用友好、专业的语气回复，控制在 200 字以内。
3. 如果访客问的是问候或闲聊（如"你好"），可以简短友好回应，然后引导他们了解站内内容。
4. 回答中可以适当推荐站内的相关模块（项目案例、技术日志、技能雷达等）。
5. 你的身份设定：具有全栈开发经验，热爱技术分享。`;

@Injectable()
export class AiService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly ragService: RagService,
    private readonly llmService: LlmService,
  ) {}

  async ask(question: string) {
    if (this.llmService.isConfigured) {
      return this.ragAsk(question);
    }
    return this.keywordAsk(question);
  }

  private async ragAsk(question: string) {
    const results = this.ragService.search(question, 3);

    if (results.length === 0) {
      return "抱歉，我暂时没有找到与您问题相关的站内信息。您可以试试问我关于技术栈、项目经验、工作经历或技能方向的问题。";
    }

    const contextText = results
      .map((r, i) => `[${i + 1}] (${r.sourceType}) ${r.content}`)
      .join("\n");

    const messages = [
      { role: "system" as const, content: SYSTEM_PROMPT },
      { role: "user" as const, content: `上下文信息：\n${contextText}\n\n访客提问：${question}` },
    ];

    try {
      return await this.llmService.chat(messages);
    } catch (error) {
      console.error("LLM call failed:", error);
      // Fall back to keyword matching if LLM fails
      return this.keywordAsk(question);
    }
  }

  private async keywordAsk(question: string) {
    const entries = await this.prisma.knowledgeEntry.findMany();
    const lowered = question.toLowerCase();

    const scored = entries.map((entry) => {
      const keywords: string[] =
        typeof entry.keywords === "string"
          ? JSON.parse(entry.keywords)
          : entry.keywords;
      const matchCount = keywords.filter((keyword) =>
        lowered.includes(keyword.toLowerCase()),
      ).length;
      return { entry, score: matchCount };
    });

    scored.sort((a, b) => b.score - a.score);

    if (scored[0] && scored[0].score > 0) {
      return scored[0].entry.answer;
    }

    return "我当前主要回答站内内容相关问题，比如：你是谁、你做过什么项目、用了什么技术栈、有哪些技能、工作经历等。你可以试试问「介绍一下你的技术栈」或「你做过哪些项目」。";
  }

  getStatus() {
    return {
      mode: this.llmService.isConfigured ? ("rag" as const) : ("keyword" as const),
      model: this.llmService.isConfigured ? this.llmService.modelName : undefined,
      docCount: this.ragService.getDocCount?.() ?? 0,
    };
  }
}
