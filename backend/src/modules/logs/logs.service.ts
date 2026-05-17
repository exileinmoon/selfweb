import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateLogDto } from "./dto/create-log.dto";
import { UpdateLogDto } from "./dto/update-log.dto";

function parseLog(log: any) {
  return {
    ...log,
    tags: typeof log.tags === "string" ? JSON.parse(log.tags) : log.tags,
  };
}

@Injectable()
export class LogsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const items = await this.prisma.logEntry.findMany({ orderBy: { date: "desc" } });
    return items.map(parseLog);
  }

  async findOne(id: number) {
    const log = await this.prisma.logEntry.findUnique({ where: { id } });
    if (!log) {
      throw new NotFoundException(`日志 ID=${id} 不存在`);
    }
    return parseLog(log);
  }

  create(dto: CreateLogDto) {
    const data = {
      ...dto,
      date: new Date(dto.date),
      tags: JSON.stringify(dto.tags),
    };
    return this.prisma.logEntry.create({ data }).then(parseLog);
  }

  async update(id: number, dto: UpdateLogDto) {
    await this.findOne(id);
    const data: Record<string, unknown> = { ...dto };
    if (dto.date) {
      data.date = new Date(dto.date);
    }
    if (dto.tags) {
      data.tags = JSON.stringify(dto.tags);
    }
    return this.prisma.logEntry.update({ where: { id }, data }).then(parseLog);
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.logEntry.delete({ where: { id } });
  }
}
