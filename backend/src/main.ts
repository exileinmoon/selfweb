import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { NestExpressApplication } from "@nestjs/platform-express";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { join } from "path";
import * as fs from "fs";
import { AppModule } from "./app.module";

async function bootstrap() {
  const uploadsDir = join(__dirname, "..", "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useStaticAssets(uploadsDir, { prefix: "/uploads" });

  app.enableCors({
    origin: ["http://localhost:5173", "http://localhost:4173"],
    credentials: true,
  });

  app.setGlobalPrefix("api");

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle("SelfWeb API")
    .setDescription("个人品牌网站后端 API — 项目管理、技术日志、留言板、知识库与 AI 咨询")
    .setVersion("1.0")
    .addTag("projects", "项目案例")
    .addTag("logs", "技术日志")
    .addTag("messages", "访客留言")
    .addTag("knowledge-base", "知识库")
    .addTag("ai", "AI 咨询")
    .addTag("profile", "个人资料")
    .addTag("education", "学历信息")
    .addTag("skills", "技术技能")
    .addTag("work-experience", "工作经历")
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api/docs", app, document);

  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
