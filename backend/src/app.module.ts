import { Module } from "@nestjs/common";
import { PrismaModule } from "./prisma/prisma.module";
import { ProjectsModule } from "./modules/projects/projects.module";
import { LogsModule } from "./modules/logs/logs.module";
import { MessagesModule } from "./modules/messages/messages.module";
import { KnowledgeBaseModule } from "./modules/knowledge-base/knowledge-base.module";
import { AiModule } from "./modules/ai/ai.module";
import { AuthModule } from "./modules/auth/auth.module";
import { ProfileModule } from "./modules/profile/profile.module";
import { EducationModule } from "./modules/education/education.module";
import { SkillsModule } from "./modules/skills/skills.module";
import { WorkExperienceModule } from "./modules/work-experience/work-experience.module";
import { SiteConfigModule } from "./modules/site-config/site-config.module";
import { SocialLinksModule } from "./modules/social-links/social-links.module";

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    ProjectsModule,
    LogsModule,
    MessagesModule,
    KnowledgeBaseModule,
    AiModule,
    ProfileModule,
    EducationModule,
    SkillsModule,
    WorkExperienceModule,
    SiteConfigModule,
    SocialLinksModule,
  ],
})
export class AppModule {}
