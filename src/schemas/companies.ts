import { z } from "zod";
export const searchCompaniesInput = z.object({ q: z.string().min(1).describe("Search term") });
export const createCompanyInput = z.object({
  name: z.string().min(2),
  domain: z.string().optional().describe("e.g. acme.com"),
  linkedinUrl: z.url().optional(),
});
