import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards } from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { SocialLinksService } from "./social-links.service";
import { CreateSocialLinkDto, UpdateSocialLinkDto } from "./dto/social-link.dto";

@ApiTags("social-links")
@Controller("social-links")
export class SocialLinksController {
  constructor(private readonly service: SocialLinksService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN")
  @ApiBearerAuth()
  create(@Body() dto: CreateSocialLinkDto) {
    return this.service.create(dto);
  }

  @Put(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN")
  @ApiBearerAuth()
  update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateSocialLinkDto) {
    return this.service.update(id, dto);
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN")
  @ApiBearerAuth()
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
