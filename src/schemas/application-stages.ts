import { z } from "zod";
export const searchApplicationStagesInput = z.object({ q: z.string().optional() });
export const createApplicationStageInput = z.object({ name: z.string().min(2).max(100) });
