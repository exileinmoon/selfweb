import { ApiProperty, PartialType } from "@nestjs/swagger";
import { IsArray, IsOptional, IsString } from "class-validator";
import { CreateProjectDto } from "./create-project.dto";

export class UpdateProjectDto extends PartialType(CreateProjectDto) {
  @ApiProperty({ description: "项目名称", required: false })
  @IsOptional()
  @IsString()
  override title?: string;

  @ApiProperty({ description: "项目概述", required: false })
  @IsOptional()
  @IsString()
  override summary?: string;

  @ApiProperty({ description: "技术栈列表", required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  override stack?: string[];

  @ApiProperty({ description: "项目成果", required: false })
  @IsOptional()
  @IsString()
  override outcome?: string;
}
