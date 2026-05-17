import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsOptional } from "class-validator";

export class CreateProfileDto {
  @ApiProperty({ description: "姓名" })
  @IsString()
  name: string;

  @ApiProperty({ description: "手机号", required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ description: "邮箱", required: false })
  @IsOptional()
  @IsString()
  email?: string;

  @ApiProperty({ description: "职位/头衔", required: false })
  @IsOptional()
  @IsString()
  title?: string;
}
