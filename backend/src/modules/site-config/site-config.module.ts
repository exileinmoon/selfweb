import { Module } from "@nestjs/common";
import { PrismaModule } from "../../prisma/prisma.module";
import { SiteConfigController } from "./site-config.controller";
import { SiteConfigService } from "./site-config.service";

@Module({
  imports: [PrismaModule],
  controllers: [SiteConfigController],
  providers: [SiteConfigService],
})
export class SiteConfigModule {}
