import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateProjectDto } from "./dto/create-project.dto";
import { UpdateProjectDto } from "./dto/update-project.dto";

function parseProject(project: any) {
  return {
    ...project,
    stack: typeof project.stack === "string" ? JSON.parse(project.stack) : project.stack,
  };
}

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const items = await this.prisma.project.findMany({ orderBy: { createdAt: "desc" } });
    return items.map(parseProject);
  }

  async findOne(id: number) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) {
      throw new NotFoundException(`项目 ID=${id} 不存在`);
    }
    return parseProject(project);
  }

  create(dto: CreateProjectDto) {
    const data = { ...dto, stack: JSON.stringify(dto.stack) };
    return this.prisma.project.create({ data }).then(parseProject);
  }

  async update(id: number, dto: UpdateProjectDto) {
    await this.findOne(id);
    const data: Record<string, unknown> = { ...dto };
    if (dto.stack) {
      data.stack = JSON.stringify(dto.stack);
    }
    return this.prisma.project.update({ where: { id }, data }).then(parseProject);
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.project.delete({ where: { id } });
  }
}
