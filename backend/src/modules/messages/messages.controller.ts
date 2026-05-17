import {
  Controller, Get, Post, Delete,
  Param, Body, ParseIntPipe, Query,
  HttpCode, HttpStatus, DefaultValuePipe, UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiOperation, ApiParam, ApiQuery, ApiBearerAuth } from "@nestjs/swagger";
import { MessagesService } from "./messages.service";
import { CreateMessageDto } from "./dto/create-message.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";

@ApiTags("messages")
@Controller("messages")
export class MessagesController {
  constructor(private readonly service: MessagesService) {}

  @Get()
  @ApiOperation({ summary: "获取留言列表（公开）" })
  @ApiQuery({ name: "limit", required: false, type: Number })
  findAll(@Query("limit", new DefaultValuePipe(50), ParseIntPipe) limit: number) {
    return this.service.findAll(limit);
  }

  @Get(":id")
  @ApiOperation({ summary: "获取单条留言（公开）" })
  @ApiParam({ name: "id", type: Number })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: "提交留言（公开）" })
  create(@Body() dto: CreateMessageDto) {
    return this.service.create(dto);
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiBearerAuth()
  @ApiOperation({ summary: "删除留言（管理员）" })
  @ApiParam({ name: "id", type: Number })
  async remove(@Param("id", ParseIntPipe) id: number) {
    await this.service.remove(id);
  }
}
