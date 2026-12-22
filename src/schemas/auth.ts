import { z } from "zod";
export const loginInput = z.object({ email: z.email(), password: z.string().min(1) });
export const emptyInput = z.object({});
