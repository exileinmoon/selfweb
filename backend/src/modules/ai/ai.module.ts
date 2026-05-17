import { Module } from "@nestjs/common";
import { AiController } from "./ai.controller";
import { AiService } from "./ai.service";
import { RagService } from "./rag.service";
import { LlmService } from "./llm.service";

@Module({
  controllers: [AiController],
  providers: [AiService, RagService, LlmService],
})
export class AiModule {}
