import { ApiProperty, PartialType } from "@nestjs/swagger";
import { IsArray, IsOptional, IsString } from "class-validator";
import { CreateKnowledgeDto } from "./create-knowledge.dto";

export class UpdateKnowledgeDto extends PartialType(CreateKnowledgeDto) {
  @ApiProperty({ description: "关键词列表", required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  override keywords?: string[];

  @ApiProperty({ description: "回答内容", required: false })
  @IsOptional()
  @IsString()
  override answer?: string;
}
