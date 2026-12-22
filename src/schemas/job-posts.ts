import { z } from "zod";
const id = z.number().int().positive();
export const searchJobPostsInput = z.object({ q: z.string().optional(), companyId: id.optional() });
export const createJobPostInput = z.object({
  title: z.string().min(2),
  companyId: id,
  roleId: id,
  jobDescription: z.string().describe("Job description text"),
  link: z.url().optional(),
  country: z.string().optional(),
  expiryAt: z.string().optional().describe("Date, e.g. 2026-12-31"),
});
export const jobPostIdInput = z.object({ id });
export const updateJobPostInput = createJobPostInput.partial().extend({ id });
