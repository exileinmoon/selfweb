import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { UpdateSiteConfigDto } from "./dto/update-site-config.dto";

@Injectable()
export class SiteConfigService {
  constructor(private readonly prisma: PrismaService) {}

  async get() {
    let config = await this.prisma.siteConfig.findFirst();
    if (!config) {
      config = await this.prisma.siteConfig.create({ data: {} });
    }
    return {
      ...config,
      heroHighlights: JSON.parse(config.heroHighlights),
    };
  }

  async update(dto: UpdateSiteConfigDto) {
    let config = await this.prisma.siteConfig.findFirst();
    if (!config) {
      config = await this.prisma.siteConfig.create({ data: {} });
    }
    const data: any = { ...dto };
    if (dto.heroHighlights) {
      data.heroHighlights = JSON.stringify(dto.heroHighlights);
    }
    const updated = await this.prisma.siteConfig.update({
      where: { id: config.id },
      data,
    });
    return {
      ...updated,
      heroHighlights: JSON.parse(updated.heroHighlights),
    };
  }
}
