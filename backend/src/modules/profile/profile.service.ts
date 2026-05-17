import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateProfileDto } from "./dto/create-profile.dto";
import { UpdateProfileDto } from "./dto/update-profile.dto";

@Injectable()
export class ProfileService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.profile.findMany({ orderBy: { createdAt: "desc" } });
  }

  async findOne(id: number) {
    const profile = await this.prisma.profile.findUnique({ where: { id } });
    if (!profile) {
      throw new NotFoundException(`个人资料 ID=${id} 不存在`);
    }
    return profile;
  }

  create(dto: CreateProfileDto, avatarPath?: string) {
    return this.prisma.profile.create({
      data: { ...dto, avatar: avatarPath ?? "" },
    });
  }

  async update(id: number, dto: UpdateProfileDto, avatarPath?: string) {
    await this.findOne(id);
    const data: Record<string, unknown> = { ...dto };
    if (avatarPath !== undefined) {
      data.avatar = avatarPath;
    }
    return this.prisma.profile.update({ where: { id }, data });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.profile.delete({ where: { id } });
  }
}
