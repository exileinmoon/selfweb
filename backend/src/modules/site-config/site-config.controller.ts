import { Controller, Get, Put, Body, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { SiteConfigService } from "./site-config.service";
import { UpdateSiteConfigDto } from "./dto/update-site-config.dto";

@ApiTags("site-config")
@Controller("site-config")
export class SiteConfigController {
  constructor(private readonly service: SiteConfigService) {}

  @Get()
  get() {
    return this.service.get();
  }

  @Put()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN")
  @ApiBearerAuth()
  update(@Body() dto: UpdateSiteConfigDto) {
    return this.service.update(dto);
  }
}
