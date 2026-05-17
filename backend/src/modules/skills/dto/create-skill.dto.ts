import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsInt, IsOptional } from "class-validator";

export class CreateSkillDto {
  @ApiProperty({ description: "技术名称" })
  @IsString()
  name: string;

  @ApiProperty({ description: "所属分类" })
  @IsString()
  category: string;

  @ApiProperty({ description: "技术描述" })
  @IsString()
  description: string;

  @ApiProperty({ description: "排序权重", required: false })
  @IsOptional()
  @IsInt()
  sortOrder?: number;
}
