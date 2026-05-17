import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsDateString, IsString, MinLength } from "class-validator";

export class CreateLogDto {
  @ApiProperty({ description: "标题", example: "为什么个人网站要先做信息架构" })
  @IsString()
  @MinLength(1)
  title: string;

  @ApiProperty({ description: "分类", example: "产品思考" })
  @IsString()
  @MinLength(1)
  category: string;

  @ApiProperty({ description: "日期", example: "2026-05-08T00:00:00.000Z" })
  @IsDateString()
  date: string;

  @ApiProperty({ description: "摘要", example: "先定义受众、页面层级..." })
  @IsString()
  @MinLength(1)
  summary: string;

  @ApiProperty({ description: "标签列表", example: ["信息架构", "用户体验"] })
  @IsArray()
  @IsString({ each: true })
  tags: string[];
}
