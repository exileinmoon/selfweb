import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsInt, IsArray, IsOptional } from "class-validator";
import { Type } from "class-transformer";

export class CreateEducationDto {
  @ApiProperty({ description: "学校/学院名称" })
  @IsString()
  schoolName: string;

  @ApiProperty({ description: "专业" })
  @IsString()
  major: string;

  @ApiProperty({ description: "学习内容", required: false, type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  content?: string[];

  @ApiProperty({ description: "开始年份" })
  @Type(() => Number)
  @IsInt()
  startYear: number;

  @ApiProperty({ description: "结束年份" })
  @Type(() => Number)
  @IsInt()
  endYear: number;

  @ApiProperty({ description: "学位", required: false })
  @IsOptional()
  @IsString()
  degree?: string;
}
