import { IsString, IsOptional, IsArray } from "class-validator";

export class UpdateSiteConfigDto {
  @IsOptional()
  @IsString()
  heroBadge?: string;

  @IsOptional()
  @IsString()
  heroTitle?: string;

  @IsOptional()
  @IsString()
  heroDescription?: string;

  @IsOptional()
  @IsString()
  primaryActionLabel?: string;

  @IsOptional()
  @IsString()
  primaryActionHref?: string;

  @IsOptional()
  @IsString()
  secondaryActionLabel?: string;

  @IsOptional()
  @IsString()
  secondaryActionHref?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  heroHighlights?: string[];
}
