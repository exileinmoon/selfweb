import {
  Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe,
  UseGuards, HttpCode, HttpStatus, UseInterceptors, UploadedFile,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiTags, ApiBearerAuth, ApiConsumes } from "@nestjs/swagger";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import { EducationService } from "./education.service";
import { CreateEducationDto } from "./dto/create-education.dto";
import { UpdateEducationDto } from "./dto/update-education.dto";
import { diskStorage } from "multer";
import { extname } from "path";

const storage = diskStorage({
  destination: "./uploads",
  filename: (_req, file, cb) => {
    const name = Date.now() + "-" + Math.round(Math.random() * 1e9) + extname(file.originalname);
    cb(null, name);
  },
});

@ApiTags("education")
@Controller("education")
export class EducationController {
  constructor(private readonly service: EducationService) {}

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
  @UseInterceptors(FileInterceptor("schoolLogo", { storage }))
  create(@Body() dto: CreateEducationDto, @UploadedFile() file?: Express.Multer.File) {
    return this.service.create(dto, file?.filename);
  }

  @Put(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("ADMIN")
  @ApiBearerAuth()
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(FileInterceptor("schoolLogo", { storage }))
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateEducationDto,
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
