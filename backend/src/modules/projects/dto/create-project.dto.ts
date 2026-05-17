import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsOptional, IsString, MinLength } from "class-validator";

export class CreateProjectDto {
  @ApiProperty({ description: "项目名称", example: "个人品牌官网" })
  @IsString()
  @MinLength(1)
  title: string;

  @ApiProperty({ description: "项目概述", example: "聚合个人介绍与代表作展示..." })
  @IsString()
  @MinLength(1)
  summary: string;

  @ApiProperty({ description: "技术栈列表", example: ["Next.js", "TypeScript"] })
  @IsArray()
  @IsString({ each: true })
  stack: string[];

  @ApiProperty({ description: "项目成果", example: "访客转化率提升 40%" })
  @IsString()
  @MinLength(1)
  outcome: string;

  @ApiProperty({ description: "链接文案", required: false, example: "查看项目" })
  @IsOptional()
  @IsString()
  linkLabel?: string;

  @ApiProperty({ description: "链接地址", required: false, example: "#projects" })
  @IsOptional()
  @IsString()
  linkHref?: string;
}
