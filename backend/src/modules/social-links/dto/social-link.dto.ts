import { IsString, IsOptional, IsInt } from "class-validator";

export class CreateSocialLinkDto {
  @IsString()
  label: string;

  @IsString()
  url: string;

  @IsOptional()
  @IsInt()
  sortOrder?: number;
}

export class UpdateSocialLinkDto {
  @IsOptional()
  @IsString()
  label?: string;

  @IsOptional()
  @IsString()
  url?: string;

  @IsOptional()
  @IsInt()
  sortOrder?: number;
}
