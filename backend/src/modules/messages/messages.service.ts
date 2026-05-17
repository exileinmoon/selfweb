import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateMessageDto } from "./dto/create-message.dto";

@Injectable()
export class MessagesService {
  constructor(private prisma: PrismaService) {}

  findAll(limit = 50) {
    return this.prisma.message.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
    });
  }

  async findOne(id: number) {
    const msg = await this.prisma.message.findUnique({ where: { id } });
    if (!msg) {
      throw new NotFoundException(`留言 ID=${id} 不存在`);
    }
    return msg;
  }

  create(dto: CreateMessageDto) {
    return this.prisma.message.create({
      data: { name: dto.name, content: dto.content, role: dto.role ?? "访客" },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.message.delete({ where: { id } });
  }
}
