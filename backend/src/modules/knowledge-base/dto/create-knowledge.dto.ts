import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsString, MinLength } from "class-validator";

export class CreateKnowledgeDto {
  @ApiProperty({ description: "关键词列表", example: ["你是谁", "介绍", "个人"] })
  @IsArray()
  @IsString({ each: true })
  keywords: string[];

  @ApiProperty({ description: "回答内容", example: "我是这座网站的站长..." })
  @IsString()
  @MinLength(1)
  answer: string;
}
