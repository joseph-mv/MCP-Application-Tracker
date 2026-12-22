import { z } from "zod";
export const searchRolesInput = z.object({ q: z.string().optional() });
export const createRoleInput = z.object({ name: z.string().min(2) });
