import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, MinLength, MaxLength } from "class-validator";

export class CreateMessageDto {
  @ApiProperty({ description: "昵称", example: "访客 A" })
  @IsString()
  @MinLength(1)
  @MaxLength(20)
  name: string;

  @ApiProperty({ description: "留言内容", example: "网站结构很清晰" })
  @IsString()
  @MinLength(1)
  @MaxLength(500)
  content: string;

  @ApiProperty({ description: "身份", required: false, example: "产品经理" })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  role?: string;
}
