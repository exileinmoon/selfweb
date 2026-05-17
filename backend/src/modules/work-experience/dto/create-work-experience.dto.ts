import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsInt, IsArray, IsOptional } from "class-validator";
import { Type } from "class-transformer";

export class CreateWorkExperienceDto {
  @ApiProperty({ description: "公司名称" })
  @IsString()
  companyName: string;

  @ApiProperty({ description: "职位" })
  @IsString()
  position: string;

  @ApiProperty({ description: "工作内容", required: false, type: [String] })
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
}
