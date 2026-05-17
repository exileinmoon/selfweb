import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateKnowledgeDto } from "./dto/create-knowledge.dto";
import { UpdateKnowledgeDto } from "./dto/update-knowledge.dto";

function parseEntry(entry: any) {
  return {
    ...entry,
    keywords: typeof entry.keywords === "string" ? JSON.parse(entry.keywords) : entry.keywords,
  };
}

@Injectable()
export class KnowledgeBaseService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const items = await this.prisma.knowledgeEntry.findMany({ orderBy: { createdAt: "desc" } });
    return items.map(parseEntry);
  }

  async findOne(id: number) {
    const entry = await this.prisma.knowledgeEntry.findUnique({ where: { id } });
    if (!entry) {
      throw new NotFoundException(`知识条目 ID=${id} 不存在`);
    }
    return parseEntry(entry);
  }

  create(dto: CreateKnowledgeDto) {
    const data = { ...dto, keywords: JSON.stringify(dto.keywords) };
    return this.prisma.knowledgeEntry.create({ data }).then(parseEntry);
  }

  async update(id: number, dto: UpdateKnowledgeDto) {
    await this.findOne(id);
    const data: Record<string, unknown> = { ...dto };
    if (dto.keywords) {
      data.keywords = JSON.stringify(dto.keywords);
    }
    return this.prisma.knowledgeEntry.update({ where: { id }, data }).then(parseEntry);
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.knowledgeEntry.delete({ where: { id } });
  }
}
