import { Controller, Post, Body, Get, UseGuards, Req } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiProperty, ApiBearerAuth } from "@nestjs/swagger";
import { IsString } from "class-validator";
import { AuthService } from "./auth.service";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";

class LoginDto {
  @ApiProperty({ description: "用户名", example: "admin" })
  @IsString()
  username: string;

  @ApiProperty({ description: "密码", example: "admin123" })
  @IsString()
  password: string;
}

@ApiTags("auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  @ApiOperation({ summary: "用户登录" })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto.username, dto.password);
  }

  @Get("me")
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "获取当前用户信息" })
  getMe(@Req() req: any) {
    return req.user;
  }
}
