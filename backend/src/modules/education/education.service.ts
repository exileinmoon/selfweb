import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateEducationDto } from "./dto/create-education.dto";
import { UpdateEducationDto } from "./dto/update-education.dto";

function parseEducation(entry: any) {
  return {
    ...entry,
    content: typeof entry.content === "string" ? JSON.parse(entry.content) : entry.content,
  };
}

@Injectable()
export class EducationService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const items = await this.prisma.education.findMany({
      orderBy: { startYear: "desc" },
    });
    return items.map(parseEducation);
  }

  async findOne(id: number) {
    const entry = await this.prisma.education.findUnique({ where: { id } });
    if (!entry) {
      throw new NotFoundException(`学历 ID=${id} 不存在`);
    }
    return parseEducation(entry);
  }

  create(dto: CreateEducationDto, logoPath?: string) {
    const data = {
      ...dto,
      content: JSON.stringify(dto.content ?? []),
      schoolLogo: logoPath ?? "",
    };
    return this.prisma.education.create({ data }).then(parseEducation);
  }

  async update(id: number, dto: UpdateEducationDto, logoPath?: string) {
    await this.findOne(id);
    const data: Record<string, unknown> = { ...dto };
    if (dto.content) {
      data.content = JSON.stringify(dto.content);
    }
    if (logoPath !== undefined) {
      data.schoolLogo = logoPath;
    }
    return this.prisma.education.update({ where: { id }, data }).then(parseEducation);
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.education.delete({ where: { id } });
  }
}
