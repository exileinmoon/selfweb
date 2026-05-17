import {
  Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe,
  UseGuards, HttpCode, HttpStatus, UseInterceptors, UploadedFile,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiTags, ApiBearerAuth, ApiConsumes } from "@nestjs/swagger";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { WorkExperienceService } from "./work-experience.service";
import { CreateWorkExperienceDto } from "./dto/create-work-experience.dto";
import { UpdateWorkExperienceDto } from "./dto/update-work-experience.dto";
import { diskStorage } from "multer";
import { extname } from "path";

const storage = diskStorage({
  destination: "./uploads",
  filename: (_req, file, cb) => {
    const name = Date.now() + "-" + Math.round(Math.random() * 1e9) + extname(file.originalname);
    cb(null, name);
  },
});

@ApiTags("work-experience")
@Controller("work-experience")
export class WorkExperienceController {
  constructor(private readonly service: WorkExperienceService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN")
  @ApiBearerAuth()
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(FileInterceptor("companyLogo", { storage }))
  create(@Body() dto: CreateWorkExperienceDto, @UploadedFile() file?: Express.Multer.File) {
    return this.service.create(dto, file?.filename);
  }

  @Put(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN")
  @ApiBearerAuth()
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(FileInterceptor("companyLogo", { storage }))
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateWorkExperienceDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.service.update(id, dto, file?.filename);
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN")
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param("id", ParseIntPipe) id: number) {
    await this.service.remove(id);
  }
}
