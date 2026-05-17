import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateSocialLinkDto, UpdateSocialLinkDto } from "./dto/social-link.dto";

@Injectable()
export class SocialLinksService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.socialLink.findMany({ orderBy: { sortOrder: "asc" } });
  }

  async findOne(id: number) {
    const link = await this.prisma.socialLink.findUnique({ where: { id } });
    if (!link) throw new NotFoundException(`社交链接 ID=${id} 不存在`);
    return link;
  }

  create(dto: CreateSocialLinkDto) {
    return this.prisma.socialLink.create({ data: dto });
  }

  async update(id: number, dto: UpdateSocialLinkDto) {
    await this.findOne(id);
    return this.prisma.socialLink.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.socialLink.delete({ where: { id } });
  }
}
