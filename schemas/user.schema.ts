import { z } from "zod";

export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string(),
  createdAt: z.string().refine((s) => !Number.isNaN(Date.parse(s)), {
    message: "createdAt must be an ISO timestamp",
  }),
});

export type User = z.infer<typeof UserSchema>;
