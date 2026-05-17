import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateWorkExperienceDto } from "./dto/create-work-experience.dto";
import { UpdateWorkExperienceDto } from "./dto/update-work-experience.dto";

function parseWorkExperience(entry: any) {
  return {
    ...entry,
    content: typeof entry.content === "string" ? JSON.parse(entry.content) : entry.content,
  };
}

@Injectable()
export class WorkExperienceService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const items = await this.prisma.workExperience.findMany({
      orderBy: { startYear: "desc" },
    });
    return items.map(parseWorkExperience);
  }

  async findOne(id: number) {
    const entry = await this.prisma.workExperience.findUnique({ where: { id } });
    if (!entry) {
      throw new NotFoundException(`工作经历 ID=${id} 不存在`);
    }
    return parseWorkExperience(entry);
  }

  create(dto: CreateWorkExperienceDto, logoPath?: string) {
    const data = {
      ...dto,
      content: JSON.stringify(dto.content ?? []),
      companyLogo: logoPath ?? "",
    };
    return this.prisma.workExperience.create({ data }).then(parseWorkExperience);
  }

  async update(id: number, dto: UpdateWorkExperienceDto, logoPath?: string) {
    await this.findOne(id);
    const data: Record<string, unknown> = { ...dto };
    if (dto.content) {
      data.content = JSON.stringify(dto.content);
    }
    if (logoPath !== undefined) {
      data.companyLogo = logoPath;
    }
    return this.prisma.workExperience.update({ where: { id }, data }).then(parseWorkExperience);
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.workExperience.delete({ where: { id } });
  }
}
