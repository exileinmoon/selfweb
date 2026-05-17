import { Injectable, OnModuleInit } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

interface IndexDoc {
  id: number;
  sourceType: string;
  sourceId: number;
  content: string;
}

@Injectable()
export class RagService implements OnModuleInit {
  private docs: IndexDoc[] = [];

  constructor(private readonly prisma: PrismaService) {}

  async onModuleInit() {
    const count = await this.prisma.documentIndex.count();
    if (count === 0) {
      await this.buildIndex();
    } else {
      this.docs = await this.prisma.documentIndex.findMany();
    }
  }

  async buildIndex() {
    const indexData: { sourceType: string; sourceId: number; content: string }[] = [];

    // Knowledge entries
    const knowledgeEntries = await this.prisma.knowledgeEntry.findMany();
    for (const entry of knowledgeEntries) {
      const keywords: string[] = JSON.parse(entry.keywords);
      indexData.push({
        sourceType: "knowledge",
        sourceId: entry.id,
        content: `${keywords.join(" ")} ${entry.answer}`,
      });
    }

    // Projects
    const projects = await this.prisma.project.findMany();
    for (const p of projects) {
      const stack: string[] = JSON.parse(p.stack);
      indexData.push({
        sourceType: "project",
        sourceId: p.id,
        content: `${p.title} ${p.summary} ${stack.join(" ")} ${p.outcome}`,
      });
    }

    // Logs
    const logs = await this.prisma.logEntry.findMany();
    for (const log of logs) {
      const tags: string[] = JSON.parse(log.tags);
      indexData.push({
        sourceType: "log",
        sourceId: log.id,
        content: `${log.title} ${log.category} ${log.summary} ${tags.join(" ")}`,
      });
    }

    // Skills
    const skills = await this.prisma.skill.findMany();
    for (const skill of skills) {
      indexData.push({
        sourceType: "skill",
        sourceId: skill.id,
        content: `${skill.name} ${skill.category} ${skill.description}`,
      });
    }

    // Profile
    const profiles = await this.prisma.profile.findMany();
    for (const profile of profiles) {
      indexData.push({
        sourceType: "profile",
        sourceId: profile.id,
        content: `${profile.name} ${profile.title}`,
      });
    }

    // Education
    const educations = await this.prisma.education.findMany();
    for (const edu of educations) {
      const content: string[] = JSON.parse(edu.content);
      indexData.push({
        sourceType: "education",
        sourceId: edu.id,
        content: `${edu.schoolName} ${edu.major} ${edu.degree} ${content.join(" ")}`,
      });
    }

    // Work experience
    const works = await this.prisma.workExperience.findMany();
    for (const work of works) {
      const content: string[] = JSON.parse(work.content);
      indexData.push({
        sourceType: "work",
        sourceId: work.id,
        content: `${work.companyName} ${work.position} ${content.join(" ")}`,
      });
    }

    // Replace all
    await this.prisma.documentIndex.deleteMany();
    for (const item of indexData) {
      await this.prisma.documentIndex.create({ data: item });
    }

    this.docs = await this.prisma.documentIndex.findMany();
    console.log(`RAG index built: ${this.docs.length} documents`);
  }

  async rebuildIndex() {
    await this.buildIndex();
  }

  getDocCount(): number {
    return this.docs.length;
  }

  search(query: string, topK = 3): { content: string; sourceType: string; score: number }[] {
    const queryBigrams = toBigrams(query);
    if (queryBigrams.size === 0) return [];

    const scored = this.docs.map((doc) => {
      const docBigrams = toBigrams(doc.content);
      const score = diceCoefficient(queryBigrams, docBigrams);
      return { content: doc.content, sourceType: doc.sourceType, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, topK).filter((s) => s.score > 0);
  }
}

function toBigrams(text: string): Set<string> {
  const cleaned = text
    .toLowerCase()
    .replace(/[^一-龥a-z0-9]/g, "")
    .replace(/\s+/g, "");
  const bigrams = new Set<string>();
  for (let i = 0; i < cleaned.length - 1; i++) {
    bigrams.add(cleaned.slice(i, i + 2));
  }
  // Also add single characters for short matches
  for (const ch of cleaned) {
    bigrams.add(ch);
  }
  return bigrams;
}

function diceCoefficient(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const item of a) {
    if (b.has(item)) intersection++;
  }
  return (2 * intersection) / (a.size + b.size);
}
