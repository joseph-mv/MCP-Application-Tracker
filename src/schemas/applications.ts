import { z } from "zod";
const id = z.number().int().positive();
export const searchApplicationsInput = z.object({ jobPostId: id.optional(), stageId: id.optional() });
export const createApplicationInput = z.object({
  jobPostId: id,
  currentStageId: id,
  link: z.url().optional(),
});
