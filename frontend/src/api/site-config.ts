import { api } from "./client";

export interface SiteConfig {
  id: number;
  heroBadge: string;
  heroTitle: string;
  heroDescription: string;
  primaryActionLabel: string;
  primaryActionHref: string;
  secondaryActionLabel: string;
  secondaryActionHref: string;
  heroHighlights: string[];
}

export const siteConfigApi = {
  get: () => api.get<SiteConfig>("/site-config"),
  update: (data: Partial<SiteConfig>) => api.put<SiteConfig>("/site-config", data),
};
