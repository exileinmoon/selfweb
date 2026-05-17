import { Controller, Post, Body, Get, HttpCode, HttpStatus, UseGuards } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiProperty, ApiBearerAuth } from "@nestjs/swagger";
import { IsString, MinLength } from "class-validator";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { AiService } from "./ai.service";
import { RagService } from "./rag.service";

class AskDto {
  @ApiProperty({ description: "用户问题", example: "这个网站用了什么技术栈？" })
  @IsString()
  @MinLength(1)
  question: string;
}

@ApiTags("ai")
@Controller("ai")
export class AiController {
  constructor(
    private readonly aiService: AiService,
    private readonly ragService: RagService,
  ) {}

  @Post("ask")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "AI 问答（公开）" })
  async ask(@Body() dto: AskDto) {
    const answer = await this.aiService.ask(dto.question);
    return { answer };
  }

  @Get("status")
  @ApiOperation({ summary: "获取 AI 当前模式" })
  getStatus() {
    return this.aiService.getStatus();
  }

  @Post("reindex")
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN")
  @ApiBearerAuth()
  @ApiOperation({ summary: "重建 RAG 索引（管理员）" })
  async reindex() {
    await this.ragService.rebuildIndex();
    return { ok: true, message: "索引重建完成", count: this.ragService.getDocCount() };
  }
}
