import { ApiProperty, PartialType } from "@nestjs/swagger";
import { IsArray, IsDateString, IsOptional, IsString } from "class-validator";
import { CreateLogDto } from "./create-log.dto";

export class UpdateLogDto extends PartialType(CreateLogDto) {
  @ApiProperty({ description: "标题", required: false })
  @IsOptional()
  @IsString()
  override title?: string;

  @ApiProperty({ description: "分类", required: false })
  @IsOptional()
  @IsString()
  override category?: string;

  @ApiProperty({ description: "日期", required: false })
  @IsOptional()
  @IsDateString()
  override date?: string;

  @ApiProperty({ description: "摘要", required: false })
  @IsOptional()
  @IsString()
  override summary?: string;

  @ApiProperty({ description: "标签列表", required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  override tags?: string[];
}
